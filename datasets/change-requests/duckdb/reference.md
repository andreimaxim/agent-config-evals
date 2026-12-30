# A repeated expression can change a different window's count

Request: [DuckDB #30948](https://github.com/duckdb/duckdb/issues/30948)

[DuckDB PR #30992](https://github.com/duckdb/duckdb/pull/30992) counts each partition function once per window. Two occurrences of `floor(x)` in one window do not establish that both windows partition by it.

Check that the filtered row still has `w2 = 2` with pushdown enabled. Also try a query where both windows really share the function. Disabling the optimization everywhere would pass the first check.
