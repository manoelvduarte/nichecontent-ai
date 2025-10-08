import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const debug = requestUrl.searchParams.get('debug') === '1';

  if (code) {
    const supabase = createRouteHandlerClient({ cookies });
    try {
      const result = await supabase.auth.exchangeCodeForSession(code);
      // If debug flag is present, return the full result as JSON (safe for local debug only)
      if (debug) {
        return NextResponse.json(result, { status: 200 });
      }

      // if there's an error, include it in the redirect for debugging
      if (result.error) {
        const errMsg = encodeURIComponent(result.error.message ?? 'unknown_error');
        return NextResponse.redirect(requestUrl.origin + `/login?error=${errMsg}`, {
          status: 302,
        });
      }
      // success -> continue to dashboard
    } catch (err) {
      // On exception, return JSON if debug, otherwise redirect back to login with message
      if (debug) {
        return NextResponse.json({ error: String(err) }, { status: 500 });
      }

      const errMsg = encodeURIComponent(String(err));
      return NextResponse.redirect(requestUrl.origin + `/login?error=${errMsg}`, {
        status: 302,
      });
    }
  }

  return NextResponse.redirect(requestUrl.origin + '/dashboard');
}