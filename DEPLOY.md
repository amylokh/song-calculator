# Quick Deploy Reference

## One-Line Deployment

```bash
npm run deploy
```

That's it! Your app will be deployed to GitHub Pages.

## What Happens When You Run `npm run deploy`

1. ✅ Builds the app in production mode (`npm run build:ghpages`)
2. ✅ Creates/updates the `gh-pages` branch
3. ✅ Pushes the built files to GitHub Pages
4. ✅ Your app is live at: `https://amylokh.github.io/song-calculator/`

## After First Deploy

Your app is live! Every time you make changes:

```bash
# 1. Commit and push changes
git add .
git commit -m "Your changes"
git push origin master

# 2. Deploy
npm run deploy
```

## Verify Deployment

Check these URLs:
- **Live App**: https://amylokh.github.io/song-calculator/
- **GitHub Pages Settings**: https://github.com/amylokh/song-calculator/settings/pages

## If Deployment Fails

Try force deploy:
```bash
npm run deploy:force
```

For detailed troubleshooting, see `GITHUB_PAGES_DEPLOYMENT.md`
