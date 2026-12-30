Incorrect output when combining filter_pushdown with multiple window functions

### What happens?

Filter pushdown checks whether every window shares a partition function by counting all occurrences instead of deduplicating it per window function.

When you have two windows and the first repeats one of these functions twice while the second partitions only by a different thing, the count hits two and it tricks the optimizer into thinking both use that original function.

It then pushes a derived filter on that function below both windows, which can then drop tuples earlier on.

So the other window function loses tuples and returns a wrong value.

### To Reproduce

```sql
CREATE TABLE t(x DOUBLE, y INT);
INSERT INTO t VALUES (1.5, 1), (6.0, 1);
SELECT x, w1, w2
FROM (
  SELECT x,
         count(*) OVER (PARTITION BY floor(x), floor(x)) AS w1,
         count(*) OVER (PARTITION BY y) AS w2
  FROM t
) s
WHERE x < 5.0;
```

```text
x,w1,w2
1.5,1,1
```

```sql
SET disabled_optimizers = 'filter_pushdown';
SELECT x, w1, w2
FROM (
  SELECT x,
         count(*) OVER (PARTITION BY floor(x), floor(x)) AS w1,
         count(*) OVER (PARTITION BY y) AS w2
  FROM t
) s
WHERE x < 5.0;
```

```text
x,w1,w2
1.5,1,2
```

Linux x86_64, DuckDB CLI v2.1.0-dev14883 (0a7e8df597)
