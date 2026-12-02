import React from 'react';
import { serverGetExhibitions } from '@/lib/data/server-store';
import ExhibitionsClient from '@/components/exhibitions/ExhibitionsClient';

export const dynamic = 'force-dynamic';

export default async function ExhibitionsPage() {
  const { data: exhibitions } = await serverGetExhibitions();
  return <ExhibitionsClient exhibitions={exhibitions} />;
}
