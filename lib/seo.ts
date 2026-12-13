import type { Metadata } from 'next';

import { getPathname } from '@/i18n/navigation';
import { routing, type AppPathname, type Locale } from '@/i18n/routing';

/**
 * URL canonique + versions linguistiques (hreflang) d'une page.
 * Chaque page déclare sa propre URL : sans cela, Google considère
 * toutes les pages internes comme des copies de la page d'accueil.
 */
export function pageAlternates(
  locale: string,
  href: AppPathname
): Metadata['alternates'] {
  const path = (l: Locale) => getPathname({ locale: l, href });

  return {
    canonical: path(locale as Locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, path(l)])),
      'x-default': path(routing.defaultLocale),
    },
  };
}
