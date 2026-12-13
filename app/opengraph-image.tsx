import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt =
  'AM Atelier — Finitions haut de gamme pour villas & espaces d’exception';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

/**
 * Image d'aperçu des liens (WhatsApp, Facebook, LinkedIn…).
 * WhatsApp n'affiche qu'un carré découpé au centre de l'image :
 * tout le contenu tient donc dans le carré central de 630 × 630 px,
 * pour que le logo reste entier partout.
 */
export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public', 'og-logo.png'));
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f7f3ec',
          color: '#0c0b0a',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <img src={logoSrc} width={272} height={280} />
        <div
          style={{
            marginTop: 34,
            fontSize: 46,
            fontWeight: 700,
            letterSpacing: 12,
            paddingLeft: 12, // compense l'espacement après la dernière lettre
            textTransform: 'uppercase',
          }}
        >
          AM Atelier
        </div>
        <div
          style={{
            width: 64,
            height: 3,
            marginTop: 18,
            background: '#c05f3a',
          }}
        />
        <div
          style={{
            marginTop: 18,
            color: '#9c4a28',
            fontSize: 22,
            letterSpacing: 5,
            paddingLeft: 5,
            textTransform: 'uppercase',
          }}
        >
          Microciment &amp; Béton Ciré
        </div>
      </div>
    ),
    size
  );
}
