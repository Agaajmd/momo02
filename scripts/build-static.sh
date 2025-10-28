#!/bin/bash

echo "========================================"
echo "Build Script for Static Export Production"
echo "========================================"

# Ensure script stops on first error
set -e

# Clear previous build artifacts
echo "🧹 Cleaning previous build..."
rm -rf .next out

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Build the project
echo "🛠️ Building project..."
# Use npm to ensure local Next binary is found and export is produced
NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 npm run build

echo "📝 Post-processing output..."
# Create a simple server.js file in the out directory to handle middleware-like functionality
if [ ! -f "out/server.js" ]; then
  echo "📄 Creating server.js file for local testing..."
  cat > out/server.js << 'SERVERJS'
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3001;
const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
};

// Simulating middleware behavior
const addSecurityHeaders = (res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' *.googleapis.com *.google.com; " +
    "style-src 'self' 'unsafe-inline' fonts.googleapis.com *.googleapis.com; " +
    "img-src 'self' data: blob: images.unsplash.com *.googleapis.com *.gstatic.com *.google.com; " +
    "font-src 'self' fonts.gstatic.com *.googleapis.com; " +
    "connect-src 'self' api.whatsapp.com *.googleapis.com *.google.com; " +
    "frame-src 'self' *.google.com *.googleapis.com *.gstatic.com; " +
    "object-src 'none'; " +
    "base-uri 'self'; " +
    "form-action 'self';"
  );
};

const server = http.createServer((req, res) => {
  // Add security headers to simulate middleware behavior
  addSecurityHeaders(res);
  
  // Handle caching for assets
  if (req.url.includes('/logo') || 
      req.url.includes('.jpg') ||
      req.url.includes('.jpeg') ||
      req.url.includes('.png') ||
      req.url.includes('.webp') ||
      req.url.includes('.svg') ||
      req.url.includes('.ico')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.setHeader('Vary', 'Accept-Encoding');
  }

  // Decode percent-encoded URLs so filesystem lookups match real names
  const decodedUrl = decodeURIComponent(req.url);
  let filePath = path.join(__dirname, decodedUrl);
  
  // If path ends with /, add index.html
  if (filePath.endsWith('/')) {
    filePath = path.join(filePath, 'index.html');
  }
  
  // Handle dynamic routes by checking for the directory
  if (!fs.existsSync(filePath)) {
    // Try .html variant for no-trailing-slash exports
    if (!path.extname(filePath)) {
      const htmlPath = `${filePath}.html`;
      if (fs.existsSync(htmlPath)) {
        filePath = htmlPath;
      }
    }

    // Remove query parameters for path checking
    const urlWithoutQuery = req.url.split('?')[0];
    const segments = urlWithoutQuery.split('/').filter(Boolean);
    
    if (segments.length > 0) {
      // Check if there's a directory for this route
      const potentialDir = path.join(__dirname, ...segments);
      if (fs.existsSync(potentialDir) && fs.statSync(potentialDir).isDirectory()) {
        filePath = path.join(potentialDir, 'index.html');
      } else {
        // Try 404 page as fallback
        filePath = path.join(__dirname, '404.html');
        // If no 404 page, use index
        if (!fs.existsSync(filePath)) {
          filePath = path.join(__dirname, 'index.html');
        }
      }
    }
  }

  // Handle file serving
  fs.readFile(filePath, (err, content) => {
    if (err) {
      // If file doesn't exist, try to serve index.html from the directory
      if (err.code === 'ENOENT') {
        const dirPath = path.dirname(filePath);
        const indexPath = path.join(dirPath, 'index.html');
        
        fs.readFile(indexPath, (indexErr, indexContent) => {
          if (indexErr) {
            res.writeHead(404);
            res.end('404 Not Found');
            return;
          }
          
          const ext = path.extname(indexPath);
          res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'text/plain' });
          res.end(indexContent, 'utf-8');
        });
        return;
      }
      
      res.writeHead(500);
      res.end(`Server Error: ${err.code}`);
      return;
    }

    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'text/plain' });
    res.end(content, 'utf-8');
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Note: This is a simple static server to simulate Next.js behavior`);
});
SERVERJS

  echo "📄 Creating .htaccess file..."
  cat > out/.htaccess << 'HTACCESS'
# Enable URL rewriting
RewriteEngine On

# Set the base for relative URLs
RewriteBase /

############################################
# Canonicalization: HTTPS + non-www
############################################

# Force HTTPS
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Force non-www
RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]

############################################
# Trailing slash normalization (remove, except root)
############################################
RewriteCond %{REQUEST_URI} .+/$
RewriteCond %{REQUEST_URI} !^/$
RewriteRule ^(.+?)/$ https://momoflorist.com/$1 [L,R=301]

############################################
# Serve files for static export
############################################

# Allow Next static assets path (if any are exported)
RewriteCond %{REQUEST_URI} ^/_next/(.*)$
RewriteRule ^_next/(.*)$ _next/$1 [L]

# If a direct file exists, serve it
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule .* - [L]

# Try to serve .html for extensionless URLs (no-trailing-slash export)
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]

# Fallback to directory index.html (trailing-slash export)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/_next/(.*)$
RewriteRule ^(.+)$ $1/index.html [L]

# Handle root path
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} ^/$
RewriteRule ^$ index.html [L]

############################################
# Legacy 301 redirects (update/extend as needed)
############################################
Redirect 301 /bunga-papan-mini&sterofoam /bunga-papan-mini
Redirect 301 /handbouquet /hand-bouquet
Redirect 301 /standing-flower /bunga-standing
Redirect 301 /meja-bunga /bunga-meja

# Fix MIME types for JavaScript files
<IfModule mod_mime.c>
  AddType text/javascript js
  AddType application/javascript mjs
</IfModule>

# Set correct MIME type for images
<IfModule mod_mime.c>
  AddType image/svg+xml svg svgz
  AddType image/webp webp
</IfModule>

# Enable CORS for font files
<IfModule mod_headers.c>
  <FilesMatch "\.(woff|woff2|ttf|otf|eot)$">
    Header set Access-Control-Allow-Origin "*"
  </FilesMatch>
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType application/font-woff "access plus 1 year"
  ExpiresByType application/font-woff2 "access plus 1 year"
  ExpiresByType font/woff "access plus 1 year"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
HTACCESS
fi

# Copy or create robots.txt if it doesn't exist
if [ ! -f "out/robots.txt" ] && [ -f "public/robots.txt" ]; then
  echo "🤖 Copying robots.txt..."
  cp public/robots.txt out/
elif [ ! -f "out/robots.txt" ]; then
  echo "🤖 Creating robots.txt..."
  cat > out/robots.txt << 'ROBOTS'
User-agent: *
Allow: /

Sitemap: https://momoflorist.com/sitemap.xml
ROBOTS
fi

# Create a ZIP archive of the build
echo "📦 Creating ZIP archive of build..."
cd out
zip -r ../momo-florist-build.zip .
cd ..

echo "✅ Build completed successfully!"
echo "📂 Output directory: $(pwd)/out"
echo "📦 ZIP archive: $(pwd)/momo-florist-build.zip"
echo "========================================"

# Make the script executable
chmod +x scripts/build-static.sh

echo "Script build-static.sh berhasil dibuat dan diatur sebagai executable!"
