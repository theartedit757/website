import { NextResponse } from 'next/server';

export async function POST() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete('tae_access_token');
  res.cookies.delete('tae_admin_session');
  return res;
}
