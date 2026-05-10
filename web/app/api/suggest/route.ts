import { NextRequest, NextResponse } from "next/server";

const baseUrl = process.env.SOLR_BASE_URL || "http://localhost:8983/solr";
const collection = process.env.SOLR_COLLECTION || "research_articles";

export async function GET(req: NextRequest) {
  const term = req.nextUrl.searchParams.get("term") || "";
  if (!term.trim()) {
    return NextResponse.json({ suggestions: [] });
  }

  const params = new URLSearchParams({
    q: `title:${term}*`,
    fl: "title",
    rows: "5",
    wt: "json"
  });

  const url = `${baseUrl}/${collection}/select?${params.toString()}`;
  const response = await fetch(url);
  const data = await response.json();
  const titles = (data.response?.docs || []).map((d: { title?: string }) => d.title).filter(Boolean);

  return NextResponse.json({ suggestions: Array.from(new Set(titles)) });
}
