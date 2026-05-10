"use client";

import { useEffect, useMemo, useState } from "react";

type SolrDoc = {
  id: string;
  title: string;
  abstract: string;
  authors: string[];
  category: string;
  journal: string;
  year: number;
  citations: number;
  open_access: boolean;
};

export default function HomePage() {
  const [q, setQ] = useState("transformer");
  const [debouncedQ, setDebouncedQ] = useState("transformer");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("score desc");
  const [category, setCategory] = useState("ALL");
  const [openAccess, setOpenAccess] = useState("ALL");
  const [docs, setDocs] = useState<SolrDoc[]>([]);
  const [numFound, setNumFound] = useState(0);
  const [facets, setFacets] = useState<string[]>([]);
  const [highlighting, setHighlighting] = useState<Record<string, { title?: string[]; abstract?: string[] }>>({});
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(q || "*:*"), 350);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const params = new URLSearchParams({
      q: debouncedQ || "*:*",
      page: String(page),
      rows: "5",
      sort,
      category,
      open_access: openAccess
    });

    fetch(`/api/search?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setDocs(data.response?.docs || []);
        setNumFound(data.response?.numFound || 0);
        setHighlighting(data.highlighting || {});
        const arr = data.facet_counts?.facet_fields?.category || [];
        const labels: string[] = [];
        for (let i = 0; i < arr.length; i += 2) {
          labels.push(String(arr[i]));
        }
        setFacets(labels);
      })
      .catch(() => {
        setDocs([]);
        setNumFound(0);
      });
  }, [debouncedQ, page, sort, category, openAccess]);

  useEffect(() => {
    if (!q.trim() || q === "*:*") {
      setSuggestions([]);
      return;
    }
    fetch(`/api/suggest?term=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((data) => setSuggestions(data.suggestions || []))
      .catch(() => setSuggestions([]));
  }, [q]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(numFound / 5)), [numFound]);

  return (
    <main className="container">
      <h1>Research Article Search (Solr + Next.js)</h1>
      <p className="muted">Real-time query, filters, facets, pagination, sorting, highlighting, and autocomplete.</p>
      <div className="grid">
        <aside className="panel">
          <label>Search</label>
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Try: healthcare, transformer, privacy..." />
          {suggestions.length > 0 && (
            <div className="panel" style={{ marginTop: 8 }}>
              <div className="muted">Suggestions</div>
              {suggestions.map((s) => (
                <button key={s} onClick={() => { setQ(s); setPage(1); }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <label>Sort</label>
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
            <option value="score desc">Relevance</option>
            <option value="year desc">Newest</option>
            <option value="citations desc">Most Cited</option>
          </select>

          <label>Category Filter</label>
          <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
            <option value="ALL">All Categories</option>
            {facets.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>

          <label>Open Access</label>
          <select value={openAccess} onChange={(e) => { setOpenAccess(e.target.value); setPage(1); }}>
            <option value="ALL">All</option>
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        </aside>

        <section className="panel">
          <div className="muted">
            Results: {numFound} | Page {page} / {totalPages}
          </div>
          <div style={{ marginTop: 10 }}>
            {docs.map((d) => {
              const hl = highlighting[d.id] || {};
              return (
                <article className="result" key={d.id}>
                  <h3 dangerouslySetInnerHTML={{ __html: hl.title?.[0] || d.title }} />
                  <p
                    className="muted"
                    dangerouslySetInnerHTML={{
                      __html: hl.abstract?.[0] || d.abstract
                    }}
                  />
                  <div className="chips">
                    <span className="chip">{d.category}</span>
                    <span className="chip">{d.journal}</span>
                    <span className="chip">Year: {d.year}</span>
                    <span className="chip">Citations: {d.citations}</span>
                    <span className="chip">Open Access: {String(d.open_access)}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
              Previous
            </button>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages}>
              Next
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
