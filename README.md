# HypeDeck - Discord HypeSquad Manager

A premium, professionally designed Discord HypeSquad house manager with an elegant monochrome interface inspired by ChatGPT, Linear, and Vercel.

## ✨ Features

- **Premium Monochrome Design**: Sophisticated black, white, and gray color palette
- **Professional Typography**: Inter font family with precise sizing and hierarchy
- **Custom SVG Icons**: High-quality SVG icons throughout (no emojis)
- **Responsive Design**: Mobile-first design that works perfectly on all screen sizes
- **Toast Notifications**: Beautiful animated notifications for user feedback
- **Secure Authentication**: Token stored only in memory, cleared on page close
- **Smooth Animations**: Professional transitions and micro-interactions
- **Accessible**: Proper ARIA labels and keyboard navigation support

## 🏗️ Technology Stack

**Backend:**
- **Node.js** with **Express.js** framework
- Proxy server for Discord API requests
- CORS enabled for security

**Frontend:**
- Pure HTML5, CSS3, and Vanilla JavaScript
- No frameworks or build tools required
- Inter font from Google Fonts
- Custom SVG icons

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Shubham56277/hypesquad.git
   cd HypeDeck-Web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Zero configuration required
- Automatic HTTPS
- Global CDN
- Free tier available
- Perfect for Node.js/Express apps

**Deploy Steps:**

1. **Push to GitHub** (already done):
   ```bash
   git push origin main
   ```

2. **Go to Vercel:**
   - Visit https://vercel.com/dashboard
   - Click "New Project"
   - Import your GitHub repository: `Shubham56277/hypesquad`
   - Vercel auto-detects Express.js configuration
   - Click "Deploy"

3. **Done!** Your app will be live at: `https://hypesquad.vercel.app` (or similar)

**Vercel Configuration:**
The `vercel.json` file is already configured:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/server.js"
    }
  ]
}
```

### Option 2: Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create hypedeck-app

# Deploy
git push heroku main

# Open app
heroku open
```

### Option 3: Railway

1. Visit https://railway.app
2. Connect your GitHub repository
3. Railway auto-deploys on git push
4. Free tier available

### Option 4: Render

1. Visit https://render.com
2. Create new Web Service
3. Connect GitHub repository
4. Auto-deploys on git push

### Option 5: Self-Hosted (VPS)

```bash
# On your server (Ubuntu/Debian)
sudo apt update
sudo apt install nodejs npm

# Clone repository
git clone https://github.com/Shubham56277/hypesquad.git
cd HypeDeck-Web

# Install dependencies
npm install

# Install PM2 for process management
npm install -g pm2

# Start with PM2
pm2 start server.js --name hypedeck

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🎨 Design System

### Colors
- **Background**: `#000000` (Pure Black)
- **Surface**: `#0a0a0a` (Charcoal)
- **Border**: `#1f1f1f` (Subtle Gray)
- **Text Primary**: `#ffffff` (White)
- **Text Secondary**: `#a3a3a3` (Gray)

### Typography
- **Font Family**: Inter
- **Body Text**: 14px (0.875rem)
- **Headings**: 18-24px
- **Small Text**: 12-13px

### Spacing Scale
- 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px

### House Colors
- **Bravery**: `#8b5cf6` (Purple)
- **Brilliance**: `#f97316` (Orange)
- **Balance**: `#10b981` (Green)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

Tested at: 360px, 390px, 768px, 1024px, 1440px, 1920px

## 🔧 Project Structure

```
HypeDeck-Web/
├── server.js           # Express.js backend server
├── package.json        # Dependencies and scripts
├── vercel.json        # Vercel deployment configuration
├── public/            # Static frontend files
│   ├── index.html     # Main HTML file
│   ├── style.css      # Premium monochrome styles
│   └── app.js         # Frontend JavaScript logic
└── README.md          # This file
```

## 🛠️ Backend (Express.js)

**Why Express.js?**
- Industry standard for Node.js web applications
- Simple and flexible
- Perfect for API proxy servers
- Extensive middleware ecosystem
- Easy to deploy

**Server Features:**
- `/api/discord` - Proxy endpoint for Discord API
- `/api/health` - Health check endpoint
- Static file serving from `/public`
- CORS enabled
- Error handling middleware

**Key Routes:**
- `GET /` - Serves index.html
- `POST /api/discord` - Proxies Discord API requests
- `GET /api/health` - Returns server health status

## 🔐 Security

- **Token Security**: Discord token is NEVER sent from frontend to Discord directly
- **Proxy Pattern**: All Discord API calls go through backend proxy
- **In-Memory Storage**: Token stored only in browser memory
- **Session Clearing**: Token cleared on page close/refresh
- **CORS Enabled**: Prevents unauthorized API access
- **No Token Persistence**: Token never saved to localStorage or cookies

## 📝 Usage

1. **Sign In:**
   - Paste your Discord user token
   - Click "Continue"

2. **Select House:**
   - Click on Bravery, Brilliance, or Balance card
   - Cards show colored accent bars

3. **Apply House:**
   - Click "Apply Selected House"
   - Toast notification confirms success

4. **Remove House:**
   - Click "Remove Current House"
   - Confirm the action

5. **Sign Out:**
   - Click "Sign Out" in sidebar or header
   - Session is cleared

## 🧪 Testing

**Local Testing:**
```bash
npm start
# Visit http://localhost:3000
```

**Test Checklist:**
- ✅ Login functionality
- ✅ Token visibility toggle
- ✅ House selection
- ✅ Apply house
- ✅ Remove house
- ✅ Logout
- ✅ Toast notifications
- ✅ Mobile menu
- ✅ Responsive design
- ✅ Keyboard navigation

## 🐛 Troubleshooting

**Server won't start:**
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill the process if needed
taskkill /PID <process_id> /F

# Or use a different port
set PORT=3001 && npm start
```

**Dependencies error:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Vercel deployment fails:**
- Ensure `vercel.json` is present
- Check Node.js version compatibility
- Verify all files are committed to git

## 🤝 Contributing

This is a personal project, but feel free to fork and customize for your needs.

## 📄 License

ISC License - Feel free to use for personal projects.

## 🔗 Links

- **Live Demo**: https://hypesquad.vercel.app (once deployed)
- **GitHub**: https://github.com/Shubham56277/hypesquad
- **Discord API Docs**: https://discord.com/developers/docs

## 💡 Tips

1. **Getting Discord Token:**
   - Open Discord in browser
   - Press F12 for DevTools
   - Go to Application → Local Storage → discord.com
   - Copy the value of `token` key (without quotes)

2. **Never Share Token:**
   - Treat it like a password
   - Don't commit it to git
   - Don't share in screenshots

3. **Token Revoked?**
   - Change your Discord password
   - This generates a new token

---

**Built with ❤️ by Shubham**

**Tech Stack Summary:**
- **Backend**: Node.js + Express.js
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Deployment**: Vercel (recommended)
- **Design**: Premium monochrome inspired by ChatGPT/Linear/Vercel
