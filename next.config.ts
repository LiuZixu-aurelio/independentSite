import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  // Enable static export only for production builds so middleware redirects work in `next dev`.
  output: isProd ? 'export' : undefined,
  trailingSlash: true,
  basePath: basePath || undefined,
  images: {
    unoptimized: true
  }
};

export default withNextIntl(nextConfig);
