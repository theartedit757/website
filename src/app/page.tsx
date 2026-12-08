import React from 'react';
import PreHomeView from '@/components/home/PreHomeView';
import HomeView from '@/components/home/HomeView';
import {
  serverGetPreHomeConfig,
  serverGetHomePageConfig,
  serverGetArtworks,
  serverGetArtists,
  serverGetExhibitions,
  serverGetCatalogues,
  serverGetSiteSettings,
} from '@/lib/data/server-store';

export const dynamic = 'force-dynamic';

export default async function RootEntryPage() {
  const preHomeConfig = await serverGetPreHomeConfig();

  if (preHomeConfig.enabled) {
    return <PreHomeView config={preHomeConfig} />;
  }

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
