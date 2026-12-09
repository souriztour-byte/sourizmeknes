import { NextResponse, type NextRequest } from "next/server";

const locales = ["fr", "en", "ar"];

/* Sends "/" to the visitor's preferred language: /fr, /en or /ar. */
export function proxy(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q)
    .find((p) => locales.includes(p.lang));
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred?.lang ?? "fr"}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };
