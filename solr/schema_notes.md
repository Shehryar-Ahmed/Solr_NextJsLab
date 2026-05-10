# Schema and Indexing Strategy

## Field Type Decisions

- `id` as `string`: exact unique identifier.
- `title`, `abstract`, `keywords`, `authors` as `text_general`: tokenized full-text analysis.
- `category`, `journal` as `string`: exact filter/facet values.
- `year`, `citations` as `pint`: numeric filtering and sorting.
- `open_access` as `boolean`: fast true/false filtering.

## Indexing Strategy

- A copy-field to `text` combines `title`, `abstract`, and `keywords`.
- This supports a single broad query field for relevance ranking.
- Exact filters are done through `fq` to use Solr filter cache.

## Sharding Notes

- `-shards 1 -replicationFactor 2` gives high availability in a 2-node local cluster.
- `-shards 2 -replicationFactor 1` can be used to demonstrate shard distribution behavior.

## Query Tuning Ideas

- Boost title matches: `q=transformer^3 abstract:transformer`.
- Use `defType=edismax` with `qf=title^4 abstract^2 keywords^3`.
- Add spellcheck and suggest components for better UX.
