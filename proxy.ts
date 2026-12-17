import { NextResponse, type NextRequest } from "next/server";
import { getFullRequestUrl, logApiEvent } from "@/lib/logger";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api")) {
    logApiEvent({
      action: `proxy:${request.method} ${request.nextUrl.pathname}`,
      url: getFullRequestUrl(request),
      status: 200,
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
