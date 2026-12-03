import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = "/sessao-de-foco";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/"],
};
