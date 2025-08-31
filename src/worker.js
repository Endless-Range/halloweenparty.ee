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

    if (isLanguageRoute) {
      // Serve index.html for language routes
      const indexRequest = new Request(url.origin + '/index.html', request);
      return env.ASSETS.fetch(indexRequest);
    }

    // For all other requests (assets, root, etc.), serve normally
    return env.ASSETS.fetch(request);
  }
};