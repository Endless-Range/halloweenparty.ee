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
    
    // For language routes or any route that doesn't match static assets, serve index.html
    if (isLanguageRoute || (!pathname.includes('.') && pathname !== '/')) {
      const response = await env.ASSETS.fetch(new URL('/index.html', url.origin));
      return new Response(response.body, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=0, must-revalidate'
        }
      });
    }
    
    // For all other requests (static assets), serve from ASSETS
    return env.ASSETS.fetch(request);
  }
};