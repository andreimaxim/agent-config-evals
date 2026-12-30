# Repeated forwarding must preserve the caller's arguments

The request condenses [Ruby bug #22816](https://bugs.ruby-lang.org/issues/22816). [Ruby PR #21240](https://github.com/ruby/ruby/pull/21240) protects shared splat arguments from mutation by a forwarded call.

Check both calls, including positional splats such as `bar(*a, 1)` as well as the reported keyword case. The PR describes an extra allocation for some caller-built arrays and hashes that the callee retains. Look for a distinction between the correctness requirement and that cost.
