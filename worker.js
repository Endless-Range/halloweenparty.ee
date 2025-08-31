// Cloudflare Worker to handle SPA routing for Monster Ball site
// This ensures /en, /et, and subpages serve the React app properly

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    // Check if this is a language route that should serve the React app
    const isLanguageRoute = pathname.startsWith('/en/') || 
                           pathname.startsWith('/et/') ||
                           pathname === '/en' || 
                           pathname === '/et';
    
    // For language routes, serve index.html
    if (isLanguageRoute) {
      // Create a new request for index.html
      const indexRequest = new Request(new URL('/index.html', url.origin), {
        method: 'GET',
        headers: request.headers
      });
      
      // Use ASSETS if available, otherwise fallback
      if (env.ASSETS) {
        return env.ASSETS.fetch(indexRequest);
      } else {
        // For Cloudflare Pages without ASSETS, rewrite the URL
        const rewrittenUrl = new URL('/index.html', url.origin);
        return Response.redirect(rewrittenUrl.toString(), 200);
      }
    }
    
    // For all other requests, use ASSETS if available
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    
    // Fallback for other environments
    return new Response('Not found', { status: 404 });
  }
};