import { withFaust } from '@faustwp/core';

const basePath = '';

const imgRemotePatterns = [];

if (process.env.WORDPRESS_IMAGE_HOSTNAME) {
  imgRemotePatterns.push({
    hostname: process.env.WORDPRESS_IMAGE_HOSTNAME,
  });
}

if (process.env.WORDPRESS_INTERNAL_IMAGE_HOSTNAME) {
	imgRemotePatterns.push({
		hostname: process.env.WORDPRESS_INTERNAL_IMAGE_HOSTNAME,
	});
}

/** @type {import('next').NextConfig} */
export default withFaust({
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: 'http://web/wp-content/uploads/:path*',
      }
    ];
  },
  reactStrictMode: true,
  basePath,
  eslint: {
    dirs: ['app', 'source'],
  },
  images: {
    remotePatterns: imgRemotePatterns,
  },
  env: { NEXT_BASEPATH: basePath || '' },
});
