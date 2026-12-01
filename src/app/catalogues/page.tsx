import React from 'react';
import CatalogueGalleryView from '@/components/catalogue/CatalogueGalleryView';
import { serverGetCatalogues } from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function CataloguesPage() {
  const { data: catalogues } = await serverGetCatalogues(false);
  return <CatalogueGalleryView catalogues={catalogues} />;
}
