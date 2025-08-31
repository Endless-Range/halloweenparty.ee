// Cloudflare Worker to handle SPA routing for Monster Ball site
// This ensures /en, /et, and subpages serve the React app properly

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    // Check if this is a language route that should serve the React app
    const isLanguageRoute = pathname.startsWith('/en/') || 
                           pathname.startsWith('/et/') ||
                           pathname === '/en' || 
                           pathname === '/et';
    
    // For language routes, serve index.html
    if (isLanguageRoute) {
      const indexRequest = new Request(new URL('/index.html', url.origin), {
        method: request.method,
        headers: request.headers
      });
      return env.ASSETS.fetch(indexRequest);
    }
    
    // For all other requests, serve from ASSETS
    return env.ASSETS.fetch(request);
  }
};