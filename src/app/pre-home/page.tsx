import React from 'react';
import PreHomeView from '@/components/home/PreHomeView';
import { serverGetPreHomeConfig } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function PreHomePage() {
  const preHomeConfig = await serverGetPreHomeConfig();
  return <PreHomeView config={preHomeConfig} />;
}
