/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Lets Google Identity Services talk back to our pages from its
        // popup/iframe. Without this, Chrome logs harmless
        // "Cross-Origin-Opener-Policy ... would block postMessage" errors.
        source: '/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
