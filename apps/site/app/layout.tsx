import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito-sans';
import '@fontsource/roboto-mono/400.css';
import '@fontsource/roboto-mono/500.css';
import '@acviss/react/styles.css';
import '@acviss/tokens/utilities.css';
import './site.css';
import './pinned-states.css';
import { Providers } from '@/components/Providers';
import { SITE_URL } from '@/lib/base';

const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Acviss Design System',
  authors: [{ name: 'Roghith JM' }],
  creator: 'Roghith JM',
  description:
    'A design system that is the same in Figma and in code. Tokens, icons, React components and web components, free to use and modify.',
  openGraph: {
    type: 'website',
    siteName: 'Acviss Design System',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Acviss Design System' }],
    title: 'Acviss Design System',
    description:
      'A design system that is the same in Figma and in code. Tokens, icons, React components and web components, free to use and modify.',
  },
  alternates: { canonical: './' },
  twitter: {
    card: 'summary_large_image',
    title: 'Acviss Design System',
    images: [OG_IMAGE],
  },
};
export const viewport: Viewport = { themeColor: '#00438c' };


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
