import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['ar', 'ko', 'en'],
  defaultLocale: 'ar',
  localePrefix: 'always'
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};