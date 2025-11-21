# GitHub Pages Deployment Guide

## Prerequisites
- GitHub repository initialized and pushed
- `angular-cli-ghpages` package installed (already done ✅)
- Git configured with your GitHub credentials

## Setup Instructions

### Step 1: Configure Your GitHub Repository

1. Go to your GitHub repository: `https://github.com/amylokh/song-calculator`
2. Navigate to **Settings** → **Pages**
3. Under "Build and deployment":
   - Select **Source**: `Deploy from a branch`
   - Select **Branch**: `gh-pages` (will be created automatically on first deploy)
   - Select **Folder**: `/ (root)`
4. Click **Save**

### Step 2: Deploy to GitHub Pages

#### Option A: Simple Deploy (Recommended First Time)
```bash
npm run deploy
```

This command will:
1. Build the application in production mode
2. Create a `gh-pages` branch if it doesn't exist
3. Push the `dist` folder to GitHub Pages
4. Your app will be available at: `https://amylokh.github.io/song-calculator/`

#### Option B: Force Deploy (If Previous Deploy Has Issues)
```bash
npm run deploy:force
```

This forces the deployment even if there are conflicts.

### Step 3: Verify Deployment

1. Wait 1-2 minutes for GitHub Pages to rebuild
2. Visit `https://amylokh.github.io/song-calculator/`
3. Your app should be live! 🎉

## Available npm Scripts

| Command | Purpose |
|---------|---------|
| `npm run build:ghpages` | Build optimized production bundle |
| `npm run deploy` | Build and deploy to GitHub Pages |
| `npm run deploy:force` | Force deploy (overwrites previous deploy) |
| `npm run build` | Build for local testing |
| `npm start` | Start dev server locally |

## How It Works

1. **Base Href Configuration**: The `angular.json` is configured with `"baseHref": "/song-calculator/"` for production builds
2. **angular-cli-ghpages**: The `ngh` command automatically:
   - Clones the repository
   - Builds the Angular app
   - Pushes to the `gh-pages` branch
   - Triggers GitHub Pages rebuild

## Troubleshooting

### Deploy Command Not Working
```bash
# Clear node_modules cache
npm cache clean --force

# Reinstall packages
npm install

# Try deploying again
npm run deploy
```

### GitHub Pages Not Updating
1. Check Settings → Pages to ensure `gh-pages` branch is selected
2. Wait 2-3 minutes for GitHub Pages to rebuild
3. Hard refresh your browser (Ctrl+Shift+R)

### 404 Errors After Deployment
- Make sure `baseHref` is set correctly in `angular.json`
- The base href should be `/song-calculator/` (with trailing slash)
- Redeploy if you changed this value

### Permission Denied Errors
```bash
# Ensure you're logged into git
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"

# Try deploying again
npm run deploy
```

## After Deployment

### Update Deployment Workflow
Every time you update your code:

1. Commit and push changes to master:
```bash
git add .
git commit -m "Your commit message"
git push origin master
```

2. Deploy to GitHub Pages:
```bash
npm run deploy
```

### Automated Deployment (Optional)
You can set up GitHub Actions to automatically deploy on every push to master. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [master]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Install Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build:ghpages
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist/song-calculator
          cname: (optional - only if using custom domain)
```

## Important Notes

- **Branch Structure**: Keep `master` for development, `gh-pages` is auto-generated for deployment
- **Base Href**: The app is served from `/song-calculator/` subdirectory
- **Routing**: Angular routing should work correctly with the configured base href
- **Build Size**: Monitor your build size - GitHub Pages has no hard limit but keep it reasonable

## Support

For more information:
- [angular-cli-ghpages](https://github.com/angular-schule/angular-cli-ghpages)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Angular Deployment Guide](https://angular.io/guide/deployment)

---

**Your app will be live at**: `https://amylokh.github.io/song-calculator/` 🚀
