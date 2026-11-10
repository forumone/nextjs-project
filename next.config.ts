import type { NextConfig } from 'next';

const basePath: NextConfig['basePath'] = '';
const ddevHostname = process.env.DDEV_HOSTNAME || process.env.VIRTUAL_HOST;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath,
  allowedDevOrigins: ddevHostname ? [ddevHostname] : ['.ddev.site'],
  env: { NEXT_BASEPATH: basePath || '' },
};

export default nextConfig;
