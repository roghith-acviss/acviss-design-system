import { asset } from '@/lib/base';

/** There is no landing page: the site opens on the docs. */
export default function Home() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${asset('/docs/')}`} />
      <p>
        <a href={asset('/docs/')}>Open the documentation</a>
      </p>
    </>
  );
}
