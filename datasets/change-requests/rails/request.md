`eager_load` of a `has_one` with `limits_per_record` and an `offset` can read the wrong record

### Steps to reproduce

I found this in a Rails CI failure, which happened once: https://buildkite.com/rails/rails/builds/140738#01a2b66e-b6e7-4a1e-ac34-b0c37dff5465/L14208

```
AssociationScopeLimitSingularTest#test_eager_load_keeps_the_record_the_offset_leaves_for_each_owner
```

This script fails every time I run it with PostgreSQL:

```ruby
# frozen_string_literal: true

require "bundler/inline"

gemfile(true) do
  source "https://rubygems.org"

  gem "rails", github: "rails/rails", branch: "main"
  gem "pg"
end

require "active_record"
require "minitest/autorun"

ActiveRecord::Base.establish_connection(adapter: "postgresql", database: ENV.fetch("PGDATABASE", "postgres"))

ActiveRecord::Schema.verbose = false
ActiveRecord::Schema.define do
  create_table :authors, temporary: true
  create_table :posts, temporary: true do |t|
    t.bigint :author_id
  end
end

class Post < ActiveRecord::Base
end

class Author < ActiveRecord::Base
  has_one :second_latest_post, -> { order(id: :desc).offset(1) },
    class_name: "Post", limits_per_record: true
end

class BugTest < ActiveSupport::TestCase
  def test_eager_load_has_one_with_offset
    # The rows are not stored in the order of their ids.
    Author.create!(id: 2)
    Author.create!(id: 1)
    1.upto(5) { |id| Post.create!(id: id, author_id: 1) }
    6.upto(10) { |id| Post.create!(id: id, author_id: 2) }
    ActiveRecord::Base.lease_connection.execute("ANALYZE authors, posts")

    lazy = Author.order(:id).map { |author| author.second_latest_post.id }
    eager = Author.eager_load(:second_latest_post).order(:id).map { |author| author.second_latest_post.id }

    assert_equal [4, 9], lazy
    assert_equal lazy, eager
  end
end
```

### Expected behavior

`eager_load` reads the same record as the lazy load, `[4, 9]`.

### Actual behavior

`eager_load` reads another record of the owner:

```
Expected: [4, 9]
  Actual: [1, 9]
```

The subquery has an `OFFSET` but no `LIMIT`, so the join returns several rows for each author. The query orders them only by `authors.id`, so which of them comes first is not defined:

```sql
SELECT "authors"."id" AS t0_r0, "posts"."id" AS t1_r0, "posts"."author_id" AS t1_r1 FROM "authors" LEFT OUTER JOIN LATERAL (SELECT "posts".* FROM "posts" WHERE "posts"."author_id" = "authors"."id" ORDER BY "posts"."id" DESC OFFSET 1) "posts" ON TRUE ORDER BY "authors"."id" ASC
```

The script passes with `offset(1).limit(1)`.

`limits_per_record` for a `has_one` was added in #61053.

### System configuration

**Rails version**: main (2e34f2b7ac)

**Ruby version**: 4.0.10

**PostgreSQL version**: 19.0
