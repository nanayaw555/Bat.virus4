# eFootball Phishing Empire

## 🚀 Deploy on Render
1. Create private GitHub repo
2. Push all files
3. On Render:
   - New Web Service
   - Connect repo
   - Set Build Command: `npm install`
   - Set Start: `node server.js`
4. Add Environment Variables:
   - MONGODB_URI
   - ADMIN_SECRET_KEY
   - TELEGRAM_BOT_TOKEN
   - TELEGRAM_CHAT_ID
   - WHATSAPP_NUMBER
   - etc.

## 🔐 Admin Access
- Visit: `yoursite.onrender.com/admin`
- Login with: your ADMIN_SECRET_KEY

## 💀 WARNING
This site harvests real Gmails.
Use burner domains.
Rotate every 48h.
