import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/',
        destination: '/fr',
        permanent: false,
      },
      // Une seule URL par page et par langue : les variantes croisées
      // (ex. /fr/about, /en/projets) redirigent vers l'URL officielle.
      ...[
        ['/fr/about', '/fr/a-propos'],
        ['/fr/projects', '/fr/projets'],
        ['/fr/process', '/fr/processus'],
        ['/en/a-propos', '/en/about'],
        ['/en/projets', '/en/projects'],
        ['/en/processus', '/en/process'],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

export default withNextIntl(nextConfig);
