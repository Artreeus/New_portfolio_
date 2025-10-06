# Troubleshooting Guide

Common issues and their solutions.

## 🔧 Installation Issues

### Issue: npm install fails

**Symptoms:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
1. Clear npm cache:
```bash
npm cache clean --force
```

2. Delete node_modules and package-lock.json:
```bash
rm -rf node_modules package-lock.json
npm install
```

3. Use legacy peer deps:
```bash
npm install --legacy-peer-deps
```

### Issue: Node version incompatibility

**Symptoms:**
```
error: engine "node": ">=18.0.0"
```

**Solution:**
1. Check Node version:
```bash
node --version
```

2. Update Node.js to version 18 or higher:
- Download from [nodejs.org](https://nodejs.org)
- Or use nvm:
```bash
nvm install 18
nvm use 18
```

## 💾 Database Issues

### Issue: MongoDB connection failed

**Symptoms:**
```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**

**For Local MongoDB:**
1. Start MongoDB service:

Windows:
```bash
net start MongoDB
```

Mac:
```bash
brew services start mongodb-community
```

Linux:
```bash
sudo systemctl start mongod
```

2. Verify MongoDB is running:
```bash
# Connect to MongoDB
mongosh
# or
mongo
```

**For MongoDB Atlas:**
1. Check connection string format:
```
mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

2. Verify:
- Replace `<password>` with actual password
- No special characters in password (or URL encode them)
- Database name is included

3. Check Network Access:
- Go to MongoDB Atlas Dashboard
- Network Access → Add IP Address
- Add `0.0.0.0/0` (allows all IPs)

4. Check Database Access:
- Database Access → Add user
- Verify username and password
- Set proper permissions

### Issue: Seed script fails

**Symptoms:**
```
Error: Project validation failed
```

**Solution:**
1. Check MongoDB is running
2. Verify connection string in `.env`
3. Clear existing data:
```bash
# In MongoDB shell
use portfolio
db.projects.deleteMany({})
db.contacts.deleteMany({})
```
4. Run seed again:
```bash
node seed.js
```

## 📧 Email Issues

### Issue: Email not sending

**Symptoms:**
```
Error: Invalid login: 535-5.7.8 Username and Password not accepted
```

**Solutions:**

**For Gmail:**

1. Enable 2-Factor Authentication:
   - Go to [Google Account Security](https://myaccount.google.com/security)
   - Turn on 2-Step Verification

2. Create App Password:
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and your device
   - Generate password (16 characters)
   - Use this in `EMAIL_PASS` (not your regular password)

3. Less secure apps:
   - If not using 2FA, enable [Less secure apps](https://myaccount.google.com/lesssecureapps)
   - Not recommended for security

**For Other Services:**

SendGrid:
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=YOUR_SENDGRID_API_KEY
```

Mailgun:
```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@your-domain.mailgun.org
EMAIL_PASS=YOUR_MAILGUN_PASSWORD
```

### Issue: Email sent but not received

**Solution:**
1. Check spam folder
2. Verify `EMAIL_TO` address
3. Check email service logs
4. Test with a different email service

## 🚀 Server Issues

### Issue: Port already in use

**Symptoms:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions:**

**Windows:**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9

# Or for port 5000
lsof -ti:5000 | xargs kill -9
```

**Change Port:**

Frontend (Next.js):
```bash
PORT=3001 npm run dev
```

Backend:
Update `.env`:
```env
PORT=5001
```

### Issue: Cannot GET /api/...

**Symptoms:**
```
GET http://localhost:3000/api/projects 404 (Not Found)
```

**Solution:**
1. Verify backend is running on port 5000
2. Check `NEXT_PUBLIC_API_URL` in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```
3. Restart frontend after changing env vars

### Issue: CORS error

**Symptoms:**
```
Access to fetch at 'http://localhost:5000/api/...' from origin 'http://localhost:3000' 
has been blocked by CORS policy
```

**Solution:**
1. Check CORS configuration in `backend/server.js`:
```javascript
app.use(cors({
  origin: ['http://localhost:3000'],
  credentials: true
}));
```

2. Add your frontend URL to allowed origins

3. Restart backend server

## 🎨 Frontend Issues

### Issue: Styles not loading

**Symptoms:**
- Plain unstyled page
- Tailwind classes not working

**Solutions:**
1. Verify Tailwind is installed:
```bash
npm list tailwindcss
```

2. Check `tailwind.config.js` exists and is correct

3. Verify `globals.css` imports:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4. Restart dev server:
```bash
npm run dev
```

5. Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

### Issue: Animations not working

**Symptoms:**
- No GSAP animations
- Elements appear instantly

**Solutions:**
1. Check GSAP is installed:
```bash
npm list gsap
```

2. Verify ScrollTrigger registration:
```javascript
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
```

3. Check browser console for errors

4. Try in different browser

### Issue: Images not loading

**Symptoms:**
```
Error: Invalid src prop
```

**Solution:**
1. Add image domain to `next.config.js`:
```javascript
images: {
  domains: ['your-domain.com'],
}
```

2. Use correct path:
```javascript
// Public folder
<Image src="/profile.jpg" />

// External URL
<Image src="https://..." />
```

3. Verify image exists in `public/` folder

## 🔐 Admin Panel Issues

### Issue: Cannot access admin panel

**Symptoms:**
- 404 on `/admin`
- Blank page

**Solution:**
1. Verify file exists: `frontend/app/admin/page.js`
2. Clear browser cache
3. Check browser console for errors

### Issue: Wrong password accepted/rejected

**Solution:**
1. Check `NEXT_PUBLIC_ADMIN_PASSWORD` in `.env.local`
2. Restart frontend after changing env vars
3. Clear browser cache
4. Verify password matches in frontend and backend

### Issue: Messages not loading

**Symptoms:**
- Spinner forever
- No messages displayed

**Solution:**
1. Check backend is running
2. Verify API endpoint:
```bash
curl -H "x-admin-password: admin123" http://localhost:5000/api/admin/messages
```
3. Check browser console for errors
4. Verify password is correct

## 🚀 Deployment Issues

### Issue: Vercel build fails

**Symptoms:**
```
Error: Command "npm run build" exited with 1
```

**Solutions:**
1. Test build locally:
```bash
cd frontend
npm run build
```

2. Check error in Vercel logs

3. Common fixes:
   - Add missing dependencies
   - Fix TypeScript errors
   - Fix ESLint errors
   - Remove unused imports

4. Verify environment variables are set in Vercel

### Issue: Render deployment fails

**Symptoms:**
- Build succeeds but app crashes
- 503 Service Unavailable

**Solutions:**
1. Check Render logs

2. Verify start command:
```json
"scripts": {
  "start": "node server.js"
}
```

3. Check environment variables

4. Verify MongoDB connection string

5. Check port configuration:
```javascript
const PORT = process.env.PORT || 5000
```

### Issue: Environment variables not working in production

**Solution:**
1. **Vercel:**
   - Go to Project Settings
   - Environment Variables
   - Add variables
   - Redeploy

2. **Render:**
   - Go to Service Settings
   - Environment
   - Add variables
   - Service auto-deploys

3. Remember:
   - Frontend vars must start with `NEXT_PUBLIC_`
   - Redeploy after adding vars

### Issue: API calls fail in production

**Symptoms:**
```
Failed to fetch
NetworkError
```

**Solutions:**
1. Update `NEXT_PUBLIC_API_URL` in Vercel:
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

2. Update CORS in backend to allow production URL:
```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app'],
  credentials: true
}));
```

3. Verify backend is deployed and running

4. Check HTTPS (not HTTP)

## 🔍 Debugging Tips

### Enable Verbose Logging

**Backend:**
```javascript
// In server.js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`)
  next()
})
```

**Frontend:**
```javascript
// In components
console.log('Props:', props)
console.log('State:', state)
```

### Check Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Reload page
4. Check failed requests
5. Look at request/response details

### Clear Everything

Sometimes you just need a fresh start:

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json .next
npm install

# Restart servers
```

## 📞 Getting Help

If you're still stuck:

1. **Check Documentation:**
   - [README.md](README.md)
   - [QUICKSTART.md](QUICKSTART.md)
   - [DEPLOYMENT.md](DEPLOYMENT.md)

2. **Search Issues:**
   - Check existing GitHub issues
   - Search Stack Overflow

3. **Create Issue:**
   - Open a new GitHub issue
   - Include:
     - Error message
     - Steps to reproduce
     - Your environment (OS, Node version, etc.)
     - What you've tried

4. **Common Resources:**
   - [Next.js Docs](https://nextjs.org/docs)
   - [Express Docs](https://expressjs.com)
   - [MongoDB Docs](https://docs.mongodb.com)
   - [GSAP Docs](https://greensock.com/docs)

## ✅ Quick Checklist

When something doesn't work:

- [ ] Is the server running?
- [ ] Are environment variables set?
- [ ] Did you restart after changing env vars?
- [ ] Is MongoDB running/connected?
- [ ] Are dependencies installed?
- [ ] Did you check browser console?
- [ ] Did you check terminal output?
- [ ] Is the correct port being used?
- [ ] Are there any typos in URLs?
- [ ] Did you clear cache?

---

Most issues can be solved by:
1. Checking environment variables
2. Restarting servers
3. Clearing cache
4. Reading error messages carefully

Good luck! 🚀

