# Deploy HypeDeck Web to Vercel

Your web app is ready to deploy to Vercel. Follow one of these methods.

## ✅ Prerequisites

- [ ] GitHub account (https://github.com)
- [ ] Vercel account (https://vercel.com) - free
- [ ] Git installed on your computer
- [ ] This project folder ready

## 🚀 Method 1: GitHub + Vercel (Recommended)

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `hypedeck-web`
3. Description: "Discord HypeSquad Manager - Web Version"
4. Choose Public or Private
5. Click "Create repository"

### Step 2: Push Code to GitHub

```bash
# Navigate to project
cd HypeDeck-Web

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: HypeDeck Web"

# Add remote (replace USERNAME)
git remote add origin https://github.com/USERNAME/hypedeck-web.git

# Push
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Click "Import Git Repository"
4. Paste your GitHub URL: `https://github.com/USERNAME/hypedeck-web`
5. Click "Import"
6. Leave settings as default
7. Click "Deploy"
8. Wait for deployment (2-3 minutes)
9. Get your URL: `https://hypedeck-web.vercel.app`

### Step 4: Updates

Just push to GitHub - Vercel auto-deploys!

```bash
# Make changes
# ... edit files ...

# Commit and push
git add .
git commit -m "Update: description of changes"
git push
```

---

## 🚀 Method 2: Direct Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
# Navigate to project
cd HypeDeck-Web

# Deploy
vercel

# Follow prompts:
# - Set project name
# - Choose scope (your account)
# - Confirm settings
# - Wait for deployment
```

### Step 3: Get URL

Vercel shows your deployment URL. Copy and share!

---

## 🚀 Method 3: Vercel Dashboard (Manual)

1. Go to https://vercel.com
2. Click "New Project"
3. Click "Create Git Monorepo" or upload folder
4. Configure settings
5. Deploy
6. Get URL

---

## ✅ Post-Deployment Checklist

- [ ] Project deployed to Vercel
- [ ] URL is accessible
- [ ] Can load login page
- [ ] Can enter Discord token
- [ ] Can authenticate with Discord API
- [ ] Can select houses
- [ ] Can apply house changes
- [ ] Session clears on refresh

---

## 📋 Test Your Deployment

1. Visit your Vercel URL
2. Enter Discord token
3. Test all features:
   - Login works
   - Profile displays
   - House selection works
   - Apply works
   - Remove works
   - Logout works

---

## 🔐 Security

Your app:
- ✅ Uses HTTPS (Vercel provides)
- ✅ Never stores tokens (memory only)
- ✅ Clears session on refresh
- ✅ Proxies Discord API calls
- ✅ No database needed

---

## 📊 Vercel Features

Your free deployment includes:

- 🌍 Global CDN
- 🔄 Auto-scaling
- 📈 Real-time analytics
- 🔄 Auto-redeployment on git push
- 🌐 Custom domain (optional)
- 📧 Deployment notifications
- 🔐 HTTPS by default

---

## 💰 Pricing

- **Free tier**: Enough for most users
- **Pro tier**: Enhanced analytics, priority support
- **Enterprise**: Custom features

---

## 🆘 Troubleshooting

### "Command not found: vercel"
```bash
npm install -g vercel
```

### "Authentication fails on deployed site"
- Check CORS settings in `server.js`
- Verify Discord API availability
- Check browser console for errors

### "Site is slow"
- Check Vercel analytics
- May be Discord API slowness
- Try again in few seconds

### "Can't deploy to GitHub"
- Check GitHub credentials
- Verify repository permissions
- Try re-connecting on Vercel dashboard

---

## 📝 Configuration

### Custom Domain

1. Go to Vercel Project Settings
2. Click "Domains"
3. Add your domain
4. Follow DNS setup
5. Done!

### Environment Variables

If needed:
1. Go to Project Settings
2. Click "Environment Variables"
3. Add variables
4. Redeploy

---

## 🚀 Your Deployment URL

After deployment:
```
https://your-project.vercel.app
```

Share this with friends!

---

## 📞 Support

- **Vercel Docs**: https://vercel.com/docs
- **Discord API**: https://discord.com/developers/docs
- **GitHub Help**: https://docs.github.com

---

## ✨ Next Steps

1. ✅ Deploy to Vercel
2. ✅ Test all features
3. ✅ Share URL with friends
4. ✅ Update DNS if using custom domain
5. ✅ Monitor Vercel analytics

---

**You're all set!** Your HypeDeck Web app is live! 🎉
