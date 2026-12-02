# HypeDeck Web - Deploy to Vercel

A web-hosted version of Discord HypeSquad House Manager, ready to deploy on Vercel.

## Features

✅ Secure Discord authentication (token in memory only)
✅ Switch between HypeSquad houses (Bravery, Brilliance, Balance)
✅ Remove house affiliation
✅ Beautiful dark UI
✅ No database required
✅ Ready to deploy

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open http://localhost:3000
```

### Deploy to Vercel

#### Method 1: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts
```

#### Method 2: GitHub Integration
1. Push project to GitHub
2. Connect GitHub to Vercel
3. Vercel auto-deploys on push

#### Method 3: Vercel Dashboard
1. Visit https://vercel.com
2. Click "Add New" > "Project"
3. Import from Git
4. Deploy

## Project Structure

```
HypeDeck-Web/
├── server.js           # Express server
├── vercel.json         # Vercel configuration
├── package.json        # Dependencies
├── public/
│   ├── index.html      # Main HTML
│   ├── app.js          # Frontend logic
│   └── style.css       # Styles
└── README.md           # This file
```

## Configuration

### Environment Variables (Optional)
```
NODE_ENV=production
PORT=3000
```

### CORS
Already configured to work with Discord API.

## Security Notes

- Token is stored in browser memory only
- Never persists to disk
- Cleared on page refresh/close
- Uses HTTPS for all API calls
- No backend token storage

## Usage

1. **Get Discord Token**
   - Visit https://discord.com/developers
   - Create app, go to Bot section
   - Copy token (keep secret!)

2. **Enter Token in App**
   - Paste token in login field
   - App validates with Discord API
   - Shows profile and avatar

3. **Select House**
   - Choose Bravery, Brilliance, or Balance
   - Click "Apply selected house"
   - Done!

## API Endpoints

### POST /api/discord
Proxy for Discord API calls
```json
{
  "endpoint": "/users/@me",
  "method": "GET",
  "token": "your-token",
  "body": {}
}
```

### GET /api/health
Health check endpoint

## Troubleshooting

### "Invalid token"
- Get fresh token from Discord Developer Portal
- Tokens expire

### "API error"
- Check internet connection
- Verify Discord API availability
- Try again in a few seconds

### "CORS error"
- Already handled by proxy
- If persists, check server logs

## Deployment Checklist

- [ ] Project pushed to GitHub
- [ ] Vercel connected to repo
- [ ] Environment variables set (if needed)
- [ ] Deploy triggered
- [ ] Site live on `your-domain.vercel.app`

## Support

For issues:
1. Check Discord API status
2. Verify token validity
3. Clear browser cache
4. Try incognito mode
5. Check server logs

## License

ISC - Same as desktop version

## Related Projects

- **Desktop**: Electron version in `discord-badge-manager/`
- **Mobile**: React Native version in `HypeDeck-Mobile/`

---

**Ready to deploy?** Push to GitHub and connect to Vercel! 🚀
