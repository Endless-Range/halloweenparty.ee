// Cloudflare Worker to handle SPA routing for Monster Ball site
// This ensures /en, /et, and subpages serve the React app properly

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    try {
      // Check if this is a language route that should serve the React app
      const isLanguageRoute = pathname.startsWith('/en/') || 
                             pathname.startsWith('/et/') ||
                             pathname === '/en' || 
                             pathname === '/et';
      
      // For language routes, serve index.html
      if (isLanguageRoute) {
        const indexUrl = new URL('/index.html', url.origin);
        const indexResponse = await fetch(indexUrl.toString(), {
          method: 'GET',
          headers: request.headers
        });
        
        if (indexResponse.ok) {
          return indexResponse;
        }
      }
      
      // For all other requests, serve the original request
      return fetch(request);
      
    } catch (error) {
      // Fallback to serving the original request if anything fails
      return fetch(request);
    }
  }
};