# Deploying AHF Films to Digital Ocean

This guide will help you deploy your AHF Films website to Digital Ocean.

## Deployment Options

Digital Ocean offers several ways to deploy static sites like this Astro project:

### Option 1: Digital Ocean App Platform (Recommended - Easiest)

The App Platform is the simplest way to deploy with automatic builds from Git.

#### Steps:

1. **Prepare Your Repository**
   ```bash
   git add .
   git commit -m "Prepare for deployment"
   git push origin main
   ```

2. **Create App on Digital Ocean**
   - Go to [Digital Ocean App Platform](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect your GitHub/GitLab repository
   - Select the `ahf-film` repository and `main` branch

3. **Configure Build Settings**
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: None needed for static site (unless you add CMS)

4. **Review and Deploy**
   - Choose your plan (Static Site is free for basic usage)
   - Click "Create Resources"
   - Digital Ocean will automatically build and deploy

5. **Custom Domain** (Optional)
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

#### Auto-Deployment
Every time you push to your `main` branch, Digital Ocean will automatically rebuild and redeploy your site!

---

### Option 2: Digital Ocean Spaces + CDN

For more control and lower costs for high-traffic sites.

#### Steps:

1. **Build Locally**
   ```bash
   npm run build
   ```

2. **Create a Space**
   - Go to Spaces in Digital Ocean dashboard
   - Create a new Space (e.g., `ahf-films`)
   - Choose a region close to your audience
   - Enable CDN

3. **Upload Files**

   **Using s3cmd (recommended):**
   ```bash
   # Install s3cmd
   pip install s3cmd

   # Configure
   s3cmd --configure
   # Enter your Space credentials from Digital Ocean

   # Upload dist folder
   s3cmd sync dist/ s3://ahf-films/ --acl-public --delete-removed
   ```

   **Or use the Web UI:**
   - Upload all files from the `dist` folder
   - Make files public
   - Set index.html as the index document

4. **Configure CDN**
   - Enable CDN in Space settings
   - Note your CDN endpoint URL

5. **Custom Domain**
   - Add CNAME record pointing to your Space's CDN endpoint
   - Enable custom domain in Space settings

---

### Option 3: Digital Ocean Droplet (Most Control)

For full server control and custom configurations.

#### Steps:

1. **Create Droplet**
   - Ubuntu 22.04 LTS recommended
   - Choose size based on traffic (Basic plan is usually sufficient)
   - Add SSH key for secure access

2. **SSH into Droplet**
   ```bash
   ssh root@your-droplet-ip
   ```

3. **Install Node.js and Nginx**
   ```bash
   # Update system
   apt update && apt upgrade -y

   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install -y nodejs

   # Install Nginx
   apt install -y nginx

   # Install Git
   apt install -y git
   ```

4. **Clone and Build**
   ```bash
   # Clone your repository
   cd /var/www
   git clone https://github.com/your-username/ahf-film.git
   cd ahf-film

   # Install dependencies and build
   npm install
   npm run build
   ```

5. **Configure Nginx**
   ```bash
   # Create Nginx config
   nano /etc/nginx/sites-available/ahf-films
   ```

   Add this configuration:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com www.your-domain.com;

       root /var/www/ahf-film/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache static assets
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

   Enable the site:
   ```bash
   ln -s /etc/nginx/sites-available/ahf-films /etc/nginx/sites-enabled/
   nginx -t
   systemctl reload nginx
   ```

6. **Setup SSL with Let's Encrypt**
   ```bash
   # Install Certbot
   apt install -y certbot python3-certbot-nginx

   # Get SSL certificate
   certbot --nginx -d your-domain.com -d www.your-domain.com
   ```

7. **Setup Auto-Deploy** (Optional)
   Create a deploy script:
   ```bash
   nano /var/www/ahf-film/deploy.sh
   ```

   Add:
   ```bash
   #!/bin/bash
   cd /var/www/ahf-film
   git pull origin main
   npm install
   npm run build
   systemctl reload nginx
   ```

   Make executable:
   ```bash
   chmod +x /var/www/ahf-film/deploy.sh
   ```

---

## Cost Comparison

| Option | Monthly Cost | Best For |
|--------|--------------|----------|
| App Platform (Static) | Free - $5 | Small to medium sites, easy deployment |
| Spaces + CDN | $5 + bandwidth | High traffic, many assets |
| Basic Droplet | $6 | Full control, multiple sites |

## Build Optimization

Before deploying, ensure your build is optimized:

```bash
# Test production build locally
npm run build
npm run preview

# Check build size
du -sh dist
```

## Environment Variables (For Future CMS Integration)

If you add Sanity CMS later:

**App Platform:**
- Add in Settings → Environment Variables

**Spaces:**
- Build locally with env vars, then upload

**Droplet:**
- Create `.env` file in `/var/www/ahf-film/`
- Never commit `.env` to Git!

## Monitoring

### App Platform
- Built-in monitoring and logs
- View in Digital Ocean dashboard

### Spaces
- Monitor bandwidth in Spaces dashboard
- Set up alerts for usage limits

### Droplet
- Install monitoring agent (optional)
- Use `htop` and `nginx` logs for monitoring

## Troubleshooting

### Build Fails
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 Errors on Refresh
- Ensure your server is configured to serve `index.html` for all routes
- Check Nginx `try_files` directive

### Slow Load Times
- Enable CDN (Spaces or App Platform CDN)
- Optimize images
- Enable Gzip compression in Nginx

## Continuous Deployment

### With GitHub Actions (All Options)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Digital Ocean

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install and Build
        run: |
          npm install
          npm run build

      - name: Deploy to Spaces
        uses: BetaHuhn/do-spaces-action@v2
        with:
          access_key: ${{ secrets.DO_SPACES_KEY }}
          secret_key: ${{ secrets.DO_SPACES_SECRET }}
          space_name: ahf-films
          space_region: nyc3
          source: dist
```

## Support

For Digital Ocean specific issues:
- [Digital Ocean Documentation](https://docs.digitalocean.com/)
- [Community Tutorials](https://www.digitalocean.com/community/tutorials)
- Digital Ocean Support (if you have a paid plan)

For Astro specific issues:
- [Astro Documentation](https://docs.astro.build/)
- [Astro Discord](https://astro.build/chat)

---

**Recommendation:** Start with **App Platform** for the easiest deployment. You can always migrate to Spaces or a Droplet later if needed.
