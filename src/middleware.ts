import { NextRequest, NextResponse } from 'next/server';

export default function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/profileClient')) {
        return NextResponse.redirect(new URL('/profileServer/Bob', request.url));
    }
    return NextResponse.next();
}

export const config = {
    matcher: ['/profileClient/:path*'],
}
