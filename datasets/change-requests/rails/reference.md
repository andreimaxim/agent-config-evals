# An ordered join can still return the wrong row

[Rails PR #61095](https://github.com/rails/rails/pull/61095) limits the lateral join to one row per owner for a singular association with an offset. The outer query orders owners, so it cannot guarantee which remaining post comes first for each one.

Compare lazy and eager loading for both owners on PostgreSQL. Check that a collection with only an offset still returns every remaining row. Use the prepared checkout rather than installing the moving branch in the original reproduction.
