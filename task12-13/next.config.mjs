const API_CORS_HEADERS = [
  { key: 'Access-Control-Allow-Origin', value: '*' },
  { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
  { key: 'Access-Control-Allow-Headers', value: 'Content-Type' },
]

const nextConfig = {
  async headers() {
    return [{ source: '/api/:path*', headers: API_CORS_HEADERS }]
  },
}

export default nextConfig
