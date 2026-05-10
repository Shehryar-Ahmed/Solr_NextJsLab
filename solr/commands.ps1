# ----------------------------
# Apache Solr Lab Commands (Solr 10)
# ----------------------------
# IMPORTANT:
# 1) Use PowerShell terminals.
# 2) Run commands in the exact terminal/folder noted below.
# 3) Prefer OPTION A (single node) if you want minimum errors.

# ============================================================
# TERMINAL 1
# FOLDER: C:\solr-10.0.0\solr-10.0.0\bin
# ============================================================

# Verify Solr CLI works
solr version

# Start SolrCloud example (safe/easy for Solr 10)
solr start -e cloud --no-prompt

# Confirm Solr is up
solr status

# ============================================================
# TERMINAL 1
# FOLDER: C:\solr-10.0.0\solr-10.0.0\bin
# Collection creation (choose ONE option)
# ============================================================

# OPTION A (recommended, single-node stable setup)
solr create -c research_articles --shards 1 --replication-factor 1

# OPTION B (only if you really have enough live nodes)
# solr create -c research_articles --shards 2 --replication-factor 2

# If collection already exists and you want a clean retry:
# solr delete -c research_articles
# solr create -c research_articles --shards 1 --replication-factor 1

# ============================================================
# TERMINAL 2 (NEW TERMINAL)
# FOLDER: C:\Users\princ\OneDrive\Desktop\Labs\PDC\Lab13
# Schema setup
# ============================================================

curl.exe -X POST "http://localhost:8983/solr/research_articles/schema" -H "Content-Type: application/json" -d "{\"add-field\":[{\"name\":\"title\",\"type\":\"text_general\",\"stored\":true,\"indexed\":true},{\"name\":\"authors\",\"type\":\"text_general\",\"stored\":true,\"indexed\":true,\"multiValued\":true},{\"name\":\"abstract\",\"type\":\"text_general\",\"stored\":true,\"indexed\":true},{\"name\":\"category\",\"type\":\"string\",\"stored\":true,\"indexed\":true},{\"name\":\"journal\",\"type\":\"string\",\"stored\":true,\"indexed\":true},{\"name\":\"year\",\"type\":\"pint\",\"stored\":true,\"indexed\":true},{\"name\":\"citations\",\"type\":\"pint\",\"stored\":true,\"indexed\":true},{\"name\":\"keywords\",\"type\":\"text_general\",\"stored\":true,\"indexed\":true,\"multiValued\":true},{\"name\":\"open_access\",\"type\":\"boolean\",\"stored\":true,\"indexed\":true},{\"name\":\"text\",\"type\":\"text_general\",\"stored\":false,\"indexed\":true,\"multiValued\":true}]}"

# Copy fields for combined full-text search
curl.exe -X POST "http://localhost:8983/solr/research_articles/schema" -H "Content-Type: application/json" -d "{\"add-copy-field\":{\"source\":\"title\",\"dest\":\"text\"}}"
curl.exe -X POST "http://localhost:8983/solr/research_articles/schema" -H "Content-Type: application/json" -d "{\"add-copy-field\":{\"source\":\"abstract\",\"dest\":\"text\"}}"
curl.exe -X POST "http://localhost:8983/solr/research_articles/schema" -H "Content-Type: application/json" -d "{\"add-copy-field\":{\"source\":\"keywords\",\"dest\":\"text\"}}"
curl.exe -X POST "http://localhost:8983/solr/research_articles/schema" -H "Content-Type: application/json" -d "{\"add-copy-field\":{\"source\":\"authors\",\"dest\":\"text\"}}"

# ============================================================
# TERMINAL 2
# FOLDER: C:\Users\princ\OneDrive\Desktop\Labs\PDC\Lab13
# Index dataset
# ============================================================

# Use absolute path to avoid file-path errors
curl.exe -X POST "http://localhost:8983/solr/research_articles/update?commit=true" -H "Content-Type: application/json" --data-binary "@C:/Users/princ/OneDrive/Desktop/Labs/PDC/Lab13/data/research_articles.json"

# Quick check: should return numFound > 0
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&rows=0&wt=json&indent=true"

# ============================================================
# TERMINAL 2
# FOLDER: C:\Users\princ\OneDrive\Desktop\Labs\PDC\Lab13
# Queries for report screenshots
# ============================================================

# 1) Basic search
curl.exe "http://localhost:8983/solr/research_articles/select?q=transformer&df=text&wt=json&indent=true"

# 2) Filter query (category + year range)
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&fq=category:%22Healthcare%20AI%22&fq=year:[2022%20TO%202024]&wt=json&indent=true"

# 3) Sorting (top cited)
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&sort=citations%20desc&rows=5&wt=json&indent=true"

# 4) Faceting by category and year
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&rows=0&facet=true&facet.field=category&facet.field=year&wt=json&indent=true"

# 5) Highlighting matching terms
curl.exe "http://localhost:8983/solr/research_articles/select?q=privacy%20healthcare&hl=true&hl.fl=title,abstract&hl.simple.pre=%3Cmark%3E&hl.simple.post=%3C/mark%3E&wt=json&indent=true"

# 6) Pagination example
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&start=0&rows=5&wt=json&indent=true"
curl.exe "http://localhost:8983/solr/research_articles/select?q=*:*&start=5&rows=5&wt=json&indent=true"
