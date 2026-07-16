import { NextResponse } from "next/server";
import { getArticles } from "@/lib/db";

export async function GET() {
  const articles = (await getArticles()).filter((a) => a.published);
  return NextResponse.json({ articles });
}
