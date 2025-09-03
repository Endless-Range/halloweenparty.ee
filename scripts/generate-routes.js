import fs from 'fs';
import path from 'path';

// Read the base index.html template
const indexTemplate = fs.readFileSync('index.html', 'utf8');

// Define meta data for each route
const routes = {
  '/en/index.html': {
    title: 'Monster Ball 2025 - Family-Friendly Halloween Party in Tallinn | HalloweenParty.ee',
    description: 'Join Monster Ball 2025 - A fang-tastic family Halloween celebration in Tallinn! November 1st at The Krypt. Games, prizes, inclusive community fun for all ages.',
    ogTitle: 'Monster Ball 2025 - Family Halloween Party Tallinn',
    ogImage: 'https://halloweenparty.ee/monster-ball.png',
    ogUrl: 'https://halloweenparty.ee/en',
    lang: 'en',
    structuredDataName: 'Monster Ball 2025',
    structuredDataAlt: 'KolliBall 2025'
  },
  '/et/index.html': {
    title: 'KolliBall 2025 - Peresõbralik Halloweeni Pidu Tallinnas | HalloweenParty.ee',
    description: 'Liitu KolliBall 2025-ga - fantastiline perekondlik Halloweeni tähistamine Tallinnas! 1. november The Kryptis. Mängud, auhinnad, kaasav kogukonna lõbu.',
    ogTitle: 'KolliBall 2025 - Perekonna Halloweeni Pidu Tallinn',
    ogImage: 'https://halloweenparty.ee/kolliball.png',
    ogUrl: 'https://halloweenparty.ee/et',
    lang: 'et',
    structuredDataName: 'KolliBall 2025',
    structuredDataAlt: 'Monster Ball 2025'
  }
};

// Create build directory if it doesn't exist
const buildDir = 'dist';
if (!fs.existsSync(buildDir)) {
  fs.mkdirSync(buildDir, { recursive: true });
}

// Generate HTML for each route
Object.entries(routes).forEach(([route, meta]) => {
  let html = indexTemplate;
  
  // Replace meta tags (accounting for self-closing tags)
  html = html.replace(/<title>.*<\/title>/, `<title>${meta.title}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*"(\s*\/)?>/, `<meta name="description" content="${meta.description}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*"(\s*\/)?>/, `<meta property="og:title" content="${meta.ogTitle}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*"(\s*\/)?>/, `<meta property="og:description" content="${meta.description}" />`);
  html = html.replace(/<meta property="og:image" content="[^"]*"(\s*\/)?>/, `<meta property="og:image" content="${meta.ogImage}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*"(\s*\/)?>/, `<meta property="og:url" content="${meta.ogUrl}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"(\s*\/)?>/, `<meta name="twitter:title" content="${meta.ogTitle}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*"(\s*\/)?>/, `<meta name="twitter:description" content="${meta.description}" />`);
  html = html.replace(/<meta name="twitter:image" content="[^"]*"(\s*\/)?>/, `<meta name="twitter:image" content="${meta.ogImage}" />`);
  html = html.replace(/<html lang="en">/, `<html lang="${meta.lang}">`);
  
  // Update structured data
  const structuredDataRegex = /"name": ".*?"/g;
  html = html.replace(structuredDataRegex, `"name": "${meta.structuredDataName}"`);
  const altNameRegex = /"alternateName": ".*?"/g;
  html = html.replace(altNameRegex, `"alternateName": "${meta.structuredDataAlt}"`);
  
  // Create directory structure
  const filePath = path.join(buildDir, route);
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // Write the file
  fs.writeFileSync(filePath, html);
  console.log(`Generated: ${filePath}`);
});

// Create a redirect-only root index.html
const redirectHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Monster Ball 2025 - Halloween Party Tallinn</title>
  <meta name="description" content="Join Monster Ball 2025 - A family-friendly Halloween celebration in Tallinn!">
  <meta property="og:title" content="Monster Ball 2025 - Halloween Party Tallinn">
  <meta property="og:description" content="Join Monster Ball 2025 - A family-friendly Halloween celebration in Tallinn!">
  <meta property="og:image" content="https://halloweenparty.ee/monster-ball.png">
  <meta property="og:url" content="https://halloweenparty.ee">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="https://halloweenparty.ee/monster-ball.png">
  <script>
    // Immediate redirect based on browser language
    const browserLang = navigator.language.toLowerCase();
    const browserLangs = navigator.languages?.map(l => l.toLowerCase()) || [];
    
    // Check if Estonian is preferred
    if (browserLang.startsWith('et') || browserLangs.some(l => l.startsWith('et'))) {
      window.location.replace('/et');
    } else {
      window.location.replace('/en');
    }
  </script>
  <noscript>
    <meta http-equiv="refresh" content="0; url=/en">
  </noscript>
</head>
<body>
  <p>Redirecting...</p>
</body>
</html>`;

fs.writeFileSync(path.join(buildDir, 'index.html'), redirectHtml);
console.log('Generated: dist/index.html (redirect only)');

console.log('✅ Route-specific HTML files generated successfully!');