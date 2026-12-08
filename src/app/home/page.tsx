import React from 'react';
import HomeView from '@/components/home/HomeView';
import {
  serverGetArtworks,
  serverGetArtists,
  serverGetExhibitions,
  serverGetCatalogues,
  serverGetHomePageConfig,
  serverGetSiteSettings,
} from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function HomeRoutePage() {
  const [
    homeConfig,
    { data: artworks },
    { data: artists },
    { data: exhibitions },
    { data: catalogues },
    settings,
  ] = await Promise.all([
    serverGetHomePageConfig(),
    serverGetArtworks(),
    serverGetArtists(),
    serverGetExhibitions(),
    serverGetCatalogues(false),
    serverGetSiteSettings(),
  ]);

  return (
    <HomeView
      config={homeConfig}
      artworks={artworks}
      artists={artists}
      exhibitions={exhibitions}
      catalogues={catalogues}
      settings={settings}
    />
  );
}
