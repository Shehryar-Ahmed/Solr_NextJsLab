# Lab Report: Apache Solr + Next.js Search

## 1) Problem Statement

In this lab, I had to do two main tasks:

1. Index a dataset in Apache Solr and test different search features.
2. Build a web-based search interface using Next.js connected to Solr.

The goal was to understand both backend search operations and frontend integration.

## 2) Dataset Description

I used a JSON dataset of research articles (`data/research_articles.json`).

It includes fields like `title`, `abstract`, `authors`, `category`, `year`, `citations`, and `open_access`.

I selected this dataset because it supports:

- full-text search
- filters and facets
- sorting and pagination

## 3) Configuration Details

- SolrCloud setup: local 2-node cluster (`8983`, `7574`)
- Collection: `research_articles`
- Shards/replicas used: `1` shard, replication factor `2`

Schema approach:

- Text fields (`title`, `abstract`, `keywords`) used for search.
- Exact fields (`category`, `journal`) used for filters/facets.
- Numeric fields (`year`, `citations`) used for sorting/range queries.
- `copyField` was used to combine searchable text.

All commands are in `solr/commands.ps1`.

## 4) Implementation Steps

### Task 1: Solr Indexing and Search

1. Started SolrCloud.
2. Created collection.
3. Added schema fields.
4. Indexed JSON data.
5. Ran:
   - basic query
   - filter query
   - sorted query
   - faceting
   - highlighting
   - pagination

### Task 2: Next.js Web Integration

I built the UI in `web/` with:

- search bar
- real-time results
- autocomplete
- filters/facets
- sorting
- pagination
- highlighted terms
- responsive design

## 5) Screenshot Placeholders

1. SolrCloud running dashboard  
   [Insert Screenshot Here]

2. Collection creation output  
   [Insert Screenshot Here]

3. Schema setup output  
   [Insert Screenshot Here]

4. Data indexing output  
   [Insert Screenshot Here]

5. Basic query result  
   [Insert Screenshot Here]

6. Filter + sort + facet result  
   [Insert Screenshot Here]

7. Highlighting output  
   [Insert Screenshot Here]

8. Next.js search page  
   [Insert Screenshot Here]

9. Autocomplete in UI  
   [Insert Screenshot Here]

10. Pagination and filters in UI  
    [Insert Screenshot Here]

## 6) Observations and Analysis

- Search relevance improved when using combined text fields.
- Facets made navigation easier for users.
- `fq` filters gave cleaner and faster narrowed results.
- Highlighting made matches easier to understand.
- Sorting by citations/year was useful for different result views.

## 7) Challenges Faced and Solutions

- Schema field setup had minor issues at first, fixed by explicit field definitions.
- URL query formatting needed care, solved with proper encoding.
- UI integration was simplified by using Next.js API routes as a bridge to Solr.

## 8) Conclusion

This lab helped me understand complete Solr workflow: setup, schema, indexing, advanced queries, and web integration. The final system works as a practical mini search engine and can be extended with spellcheck/suggestions and improved ranking in future work.

## 9) Appendix

- Solr commands: `solr/commands.ps1`
- Dataset: `data/research_articles.json`
- UI: `web/app/page.tsx`
