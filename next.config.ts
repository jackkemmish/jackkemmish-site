import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    redirects: async () => [
        {
            source: '/:path*',
            has: [{ type: 'host', value: 'www.jackkemmish.co.uk' }],
            destination: 'https://jackkemmish.co.uk/:path*',
            permanent: true,
        },
    ],
}

export default nextConfig
