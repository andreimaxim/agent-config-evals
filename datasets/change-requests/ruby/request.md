Forwarding the same arguments twice gives different keyword values.

```ruby
def bar(...) = 2.times { baz(...) }
def baz(value: 0, **opts) = puts value
bar(**nil, value: 1)
```

I expect `1` both times. Ruby prints `1` and then `0` on 4.0.10 and 4.1.0-preview2.
