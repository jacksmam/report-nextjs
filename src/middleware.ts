import { MiddlewareConfig, NextRequest } from "next/server";

export const middleware = (request: NextRequest) => {
  throw new Error('middleware error');
};

export const config: MiddlewareConfig = {
  runtime: 'nodejs',
  matcher: [
    '/((?!healthz|_next/static|_next/image|favicon.ico).*)',
  ],
};