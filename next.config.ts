import type { NextConfig } from 'next';
import { foolsSpringPath } from './lib/mix-paths';

const nextConfig: NextConfig = {
  assetPrefix: foolsSpringPath,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: `${foolsSpringPath}/_next/static/:path+`,
          destination: '/_next/static/:path+',
        },
        {
          source: `${foolsSpringPath}/assets/:directory(artwork|social)/:file`,
          destination: '/:directory/:file',
        },
        {
          source: `${foolsSpringPath}/assets/:file(favicon-32x32.png|apple-touch-icon.png)`,
          destination: '/:file',
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
