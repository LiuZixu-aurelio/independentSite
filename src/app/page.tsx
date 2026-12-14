'use client';

import {useEffect} from 'react';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function RootRedirectPage() {
  const target = `${basePath}/ru/`;

  useEffect(() => {
    window.location.replace(target);
  }, [target]);

  return (
    <main style={{fontFamily: 'system-ui, sans-serif', padding: '2rem', color: '#1D1D1F'}}>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <p>
        Redirecting to <a href={target}>{target}</a>…
      </p>
    </main>
  );
}
