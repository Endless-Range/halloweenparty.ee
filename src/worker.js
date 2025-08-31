import { getAssetFromKV } from '@cloudflare/kv-asset-handler'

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
        // Create a new request for index.html to serve SPA routes
        const indexUrl = new URL('/index.html', url.origin);
        const indexRequest = new Request(indexUrl, request);
        return await getAssetFromKV({ request: indexRequest, waitUntil: ctx.waitUntil });
      }

      // For all other requests (assets, root, etc.), serve normally
      return await getAssetFromKV({ request, waitUntil: ctx.waitUntil });
    } catch (error) {
      // If asset not found or other error, try serving index.html as fallback
      try {
        const indexUrl = new URL('/index.html', request.url);
        const indexRequest = new Request(indexUrl, request);
        return await getAssetFromKV({ request: indexRequest, waitUntil: ctx.waitUntil });
      } catch (fallbackError) {
        return new Response('Not Found', { status: 404 });
      }
    }
  }
};