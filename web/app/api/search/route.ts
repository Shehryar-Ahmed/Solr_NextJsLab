import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.SOLR_BASE_URL || "http://localhost:8983/solr";
const collection = process.env.SOLR_COLLECTION || "research_articles";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") || "*:*";
  const page = Number(req.nextUrl.searchParams.get("page") || "1");
  const rows = Number(req.nextUrl.searchParams.get("rows") || "5");
  const sort = req.nextUrl.searchParams.get("sort") || "score desc";
  const category = req.nextUrl.searchParams.get("category");
  const openAccess = req.nextUrl.searchParams.get("open_access");

  const params = new URLSearchParams({
    q,
    wt: "json",
    indent: "true",
    start: String((page - 1) * rows),
    rows: String(rows),
    sort,
    hl: "true",
    "hl.fl": "title,abstract",
    "hl.simple.pre": "<mark>",
    "hl.simple.post": "</mark>",
    facet: "true",
    "facet.field": "category"
  });

  if (category && category !== "ALL") {
    params.append("fq", `category:"${category}"`);
  }
  if (openAccess && openAccess !== "ALL") {
    params.append("fq", `open_access:${openAccess}`);
  }

  const url = `${baseUrl}/${collection}/select?${params.toString()}`;
  const response = await fetch(url);
  const data = await response.json();

  return NextResponse.json(data);
}
