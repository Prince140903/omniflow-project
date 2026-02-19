# cPanel Deployment Guide

## Build & Deploy Instructions

### 1. Build the Static Site

Run the following command to build your Next.js site as static HTML:

```bash
npm run build
```

This will create an `out` folder with all static files.

### 2. Files to Upload

Upload everything inside the `out` folder to your cPanel public_html directory:

```
out/
├── 404.html
├── about.html
├── contact.html
├── index.html
├── _next/
├── images/
└── videos/
```

### 3. cPanel Upload Steps

1. Log into your cPanel
2. Open **File Manager**
3. Navigate to `public_html` (or your domain's root directory)
4. Upload all contents from the `out` folder
5. Ensure the `.htaccess` file is configured (see below)

### 4. Required .htaccess Configuration

Create or update `.htaccess` in your `public_html` directory:

```apache
# Enable browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType video/mp4 "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Enable Gzip compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Redirect trailing slashes
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_URI} !(.*)/$
RewriteRule ^(.*)$ $1/ [L,R=301]

# Handle Next.js routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]

# Security headers
<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-XSS-Protection "1; mode=block"
</IfModule>
```

### 5. Verify Deployment

After uploading, visit your domain and check:

- ✅ Homepage loads correctly
- ✅ Navigation works between pages
- ✅ Images display properly
- ✅ Video plays on desktop
- ✅ Slideshow shows on mobile
- ✅ Contact forms work (if using FormSubmit)

### 6. Performance Tips

Your site is already optimized with:

- ✅ Static export configured
- ✅ Images unoptimized (required for static hosting)
- ✅ Lazy loading for images
- ✅ Optimized animations with will-change
- ✅ Shared IntersectionObserver
- ✅ CSS containment for better rendering

### Troubleshooting

**Issue: Pages return 404**

- Solution: Check .htaccess configuration above

**Issue: Images not loading**

- Solution: Verify folder structure matches. Images should be in `images/` folder

**Issue: Trailing slashes missing**

- Solution: Next.js config has `trailingSlash: true`, ensure .htaccess redirects are working

**Issue: Slow loading**

- Solution: Enable Gzip compression via .htaccess (see above)

### Re-deployment

Whenever you make changes:

1. Run `npm run build`
2. Delete old files from cPanel (except .htaccess)
3. Upload new files from `out` folder
4. Clear browser cache and test
