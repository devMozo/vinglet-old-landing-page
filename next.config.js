/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['en', 'ca', 'pt', 'es'],
    defaultLocale: 'en'
  }
}

module.exports = nextConfig
