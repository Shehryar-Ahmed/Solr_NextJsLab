# Apache Solr + Next.js Lab

This repository contains:

- Solr dataset and ingestion scripts
- Query and feature demonstration commands
- Next.js web search UI integrated with Solr
- A report template you can paste into Word

## Project Structure

- `data/research_articles.json` - sample dataset (research articles)
- `solr/commands.ps1` - Solr setup, indexing, and query commands
- `solr/schema_notes.md` - schema and indexing strategy notes
- `web/` - Next.js application (search UI)
- `report/Lab_Report_Template.md` - full report with screenshot placeholders

## Quick Run

1. Start Solr Cloud (example 2-node local cluster):
   - `solr start -c -p 8983`
   - `solr start -c -p 7574 -z localhost:9983`
2. Run commands in `solr/commands.ps1`.
3. Start web app:
   - `cd web`
   - `npm install`
   - `npm run dev`
4. Open `http://localhost:3000`.
