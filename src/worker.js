// Cloudflare Worker to handle SPA routing for Monster Ball site
// This ensures /en, /et, and subpages serve the React app properly

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname;

      // Check if this is a language route that should serve the React app
      const isLanguageRoute = pathname.startsWith('/en/') || 
                             pathname.startsWith('/et/') ||
                             pathname === '/en' || 
                             pathname === '/et';

      if (isLanguageRoute) {
        // Create a new request for index.html
        const indexUrl = new URL('/index.html', url.origin);
        const indexRequest = new Request(indexUrl, {
          method: request.method,
          headers: request.headers
        });
        return await env.ASSETS.fetch(indexRequest);
      }

      // For all other requests (assets, root, etc.), serve normally
      return await env.ASSETS.fetch(request);
    } catch (error) {
      // Fallback error response
      return new Response('Internal Server Error: ' + error.message, { 
        status: 500,
        headers: { 'Content-Type': 'text/plain' }
      });
    }
  }
};