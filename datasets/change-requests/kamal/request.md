Accessory ERB `files:` can render with env vars missing on multi-host accessories

### Summary

For an accessory with an `.erb` entry in `files:` running on **more than one host**, Kamal can upload a rendered file with the env interpolations **silently missing** on some hosts. It's a race on the process-global `ENV`.

Rendering loads the accessory's env into `ENV` and unloads it in an `ensure` — `lib/kamal/configuration/accessory.rb:157`:

```ruby
def with_env_loaded
  env.to_h.each { |k, v| ENV[k] = v }
  yield
ensure
  env.to_h.each { |k, v| ENV.delete(k) }
end
```

and `accessory.files` is called from inside `on(hosts)` — `lib/kamal/cli/accessory.rb:47-48` — which SSHKit runs `{in: :parallel}`, one thread per host. So two host threads interleave:

```
A: ENV[k] = v
                 B: ENV[k] = v
A: render (correct)
A: ensure -> ENV.delete(k)
                 B: render -> interpolations empty
```

Each thread sets the env itself, which is why this isn't obvious — the window is between the losing thread's *set* and its *render*, and the winner's `ensure` lands inside it.

### Impact

Whatever the template interpolates goes missing on the losing host, with no warning: the file uploads successfully, and the accessory boots against it. For config files that carry credentials this means an accessory silently running without them.

We hit it on a two-host Alertmanager whose config template interpolates two PagerDuty routing keys. Both files were uploaded in the same run 0.6s apart:

```
ams:  1539 bytes   routing_key: <32 chars>   -> healthy
ash:  1475 bytes   routing_key:              -> crash-loop
```

64 bytes short — exactly the two 32-character keys. Alertmanager refused the config (`missing service or routing key in PagerDuty config`) and crash-looped, so we got lucky: it failed loudly. A template where a missing value is merely *accepted* would have booted quietly misconfigured. It reproduced across separate invocations, so it isn't a rare interleaving.

The same accessory had been single-host for months without a problem — one host, one thread, no race.

### Reproduction

The mechanism, with the interleaving forced (no Kamal needed):

```ruby
require "erb"
KEY = "R0123456789abcdef0123456789abcd"
a_set, b_set, a_done = Queue.new, Queue.new, Queue.new

def with_env_loaded(after_set:)
  { "PD_KEY" => KEY }.each { |k, v| ENV[k] = v }
  after_set.call
  yield
ensure
  ENV.delete("PD_KEY")
end

tmpl, out = %q{routing_key: <%= ENV["PD_KEY"] %>}, {}
a = Thread.new do
  out[:host_a] = with_env_loaded(after_set: -> { a_set.push(true); b_set.pop }) { ERB.new(tmpl).result }
  a_done.push(true)
end
b = Thread.new do
  a_set.pop
  out[:host_b] = with_env_loaded(after_set: -> { b_set.push(true); a_done.pop }) { ERB.new(tmpl).result }
end
[ a, b ].each(&:join)
out.each { |h, v| puts "#{h}: #{v.inspect}" }
# host_a: "routing_key: R0123456789abcdef0123456789abcd"
# host_b: "routing_key: "
```

End to end: any accessory with `hosts:` ≥ 2 and an `.erb` file interpolating `ENV`, then `kamal accessory boot|reboot|upload NAME`. Compare the uploaded file across hosts — the losing host's is short by the length of each interpolated value.

### Versions

v2.12.0, and `main` (162e152) is unchanged in both spots. Present since ERB `files:` support (#993).

### A secondary issue in the same method

The `ensure` calls `ENV.delete(k)` unconditionally, so a value that existed in the environment *before* rendering is dropped rather than restored — an accessory template referencing a var the operator exported in their shell will strip it from `ENV` for the rest of the process.
