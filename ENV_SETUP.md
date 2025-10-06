# Environment Variables Setup Guide

Complete guide to setting up environment variables for local development.

## 📋 Overview

This project uses environment variables to store sensitive configuration like API URLs, database connections, and email credentials.

## 🔧 Setup Instructions

### Step 1: Backend Environment Variables

1. **Navigate to backend folder**:
```bash
cd backend
```

2. **Copy the example file**:
```bash
# Windows (PowerShell)
Copy-Item .env.example .env

# Mac/Linux
cp .env.example .env
```

3. **Edit the `.env` file** with your values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
```

### Step 2: Frontend Environment Variables

1. **Navigate to frontend folder**:
```bash
cd frontend
```

2. **Copy the example file**:
```bash
# Windows (PowerShell)
Copy-Item .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

3. **Edit the `.env.local` file**:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000

# Frontend Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 📧 Email Configuration (Gmail)

### Option 1: Gmail with App Password (Recommended)

1. **Enable 2-Factor Authentication**:
   - Go to: https://myaccount.google.com/security
   - Click "2-Step Verification"
   - Follow the setup process

2. **Generate App Password**:
   - Go to: https://myaccount.google.com/apppasswords
   - Select app: "Mail"
   - Select device: "Other (Custom name)"
   - Type: "Portfolio Website"
   - Click "Generate"
   - Copy the 16-character password

3. **Update `.env` file**:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=youremail@gmail.com
EMAIL_PASS=abcdefghijklmnop
EMAIL_FROM=youremail@gmail.com
EMAIL_TO=youremail@gmail.com
```

**Important**: Use the app password (no spaces), NOT your regular Gmail password!

### Option 2: SendGrid (Alternative)

1. Sign up at: https://sendgrid.com
2. Create API key
3. Update `.env`:

```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=your-sendgrid-api-key
EMAIL_FROM=your-verified-email@domain.com
EMAIL_TO=your-email@gmail.com
```

### Option 3: Mailgun (Alternative)

1. Sign up at: https://mailgun.com
2. Get SMTP credentials
3. Update `.env`:

```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=postmaster@your-domain.mailgun.org
EMAIL_PASS=your-mailgun-password
EMAIL_FROM=noreply@your-domain.mailgun.org
EMAIL_TO=your-email@gmail.com
```

## 💾 Database Configuration

### Option 1: Local MongoDB

1. **Install MongoDB**:
   - Windows: https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: https://docs.mongodb.com/manual/administration/install-on-linux/

2. **Start MongoDB**:
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

3. **Update `.env`**:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
```

### Option 2: MongoDB Atlas (Cloud)

1. **Create Account**: https://www.mongodb.com/cloud/atlas
2. **Create Cluster** (Free tier available)
3. **Create Database User**:
   - Database Access → Add New Database User
   - Username: `portfoliouser`
   - Password: Generate strong password
   - Role: "Atlas admin"

4. **Configure Network Access**:
   - Network Access → Add IP Address
   - Allow Access from Anywhere: `0.0.0.0/0`

5. **Get Connection String**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

6. **Update `.env`**:
```env
MONGODB_URI=mongodb+srv://portfoliouser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

Replace:
- `portfoliouser` with your username
- `YOUR_PASSWORD` with your password
- `cluster0.xxxxx.mongodb.net` with your cluster URL

## 🔍 Verification

### Check Backend Environment

1. **View loaded variables** (optional):

Create `backend/check-env.js`:
```javascript
require('dotenv').config();

console.log('Environment Variables:');
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI:', process.env.MONGODB_URI ? '✓ Set' : '✗ Not set');
console.log('EMAIL_USER:', process.env.EMAIL_USER ? '✓ Set' : '✗ Not set');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✓ Set' : '✗ Not set');
console.log('NODE_ENV:', process.env.NODE_ENV);
```

Run: `node check-env.js`

2. **Start the server**:
```bash
cd backend
npm run dev
```

Expected output:
```
🚀 Server running on port 5000
📍 Environment: development
✅ MongoDB connected successfully
```

### Check Frontend Environment

1. **Start the server**:
```bash
cd frontend
npm run dev
```

2. **Check browser console**:
```javascript
// In browser console (F12)
console.log('API URL:', process.env.NEXT_PUBLIC_API_URL)
```

Should show: `http://localhost:5000`

## 🔒 Security Best Practices

### DO ✅

1. **Use `.env` files** for all sensitive data
2. **Never commit** `.env` files to Git
3. **Use different values** for development and production
4. **Change default passwords** before deploying
5. **Use strong passwords** (16+ characters)
6. **Enable 2FA** on all services
7. **Rotate credentials** periodically
8. **Use environment variables** in deployment platforms

### DON'T ❌

1. **Don't hardcode** credentials in code
2. **Don't share** `.env` files
3. **Don't commit** `.env` to version control
4. **Don't use** same password everywhere
5. **Don't expose** API keys in frontend
6. **Don't use** weak passwords
7. **Don't skip** email app passwords
8. **Don't ignore** security warnings

## 📁 File Structure

```
project/
├── backend/
│   ├── .env              ← Your actual config (gitignored)
│   ├── .env.example      ← Template for others
│   └── .gitignore        ← Includes .env
│
├── frontend/
│   ├── .env.local        ← Your actual config (gitignored)
│   ├── .env.example      ← Template for others
│   └── .gitignore        ← Includes .env.local
│
└── .gitignore            ← Root ignore file
```

## 🐛 Troubleshooting

### Backend env not loading

**Problem**: Variables are undefined

**Solutions**:
1. Check file is named `.env` (not `.env.txt`)
2. Verify file is in `backend/` folder
3. Restart the server after changes
4. Check for typos in variable names
5. No spaces around `=` sign

```env
# ✅ Correct
PORT=5000

# ❌ Wrong
PORT = 5000
```

### Frontend env not working

**Problem**: Variables are undefined

**Solutions**:
1. File must be named `.env.local`
2. Variables must start with `NEXT_PUBLIC_`
3. Restart dev server after changes
4. Clear Next.js cache: `rm -rf .next`
5. Check browser console for values

### Email not sending

**Problem**: Authentication failed

**Solutions**:
1. Use Gmail App Password, not regular password
2. Remove spaces from app password
3. Enable 2FA first
4. Check email/password are correct
5. Try different email service

### MongoDB connection failed

**Problem**: Can't connect to database

**Solutions**:
1. **Local**: Start MongoDB service
2. **Atlas**: Check connection string format
3. **Atlas**: Verify IP whitelist (0.0.0.0/0)
4. **Atlas**: Check username/password
5. **Atlas**: Database name should be at end of URI

## 🚀 Production Environment

### Vercel (Frontend)

Add environment variables in project settings:
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
NEXT_PUBLIC_SITE_URL=https://your-portfolio.vercel.app
```

### Render (Backend)

Add environment variables in service settings:
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
```

### Railway (Backend Alternative)

Variables section in project settings - same as Render.

## 📋 Complete Checklist

### Backend Setup
- [ ] Copy `.env.example` to `.env`
- [ ] Set `PORT=5000`
- [ ] Configure `MONGODB_URI`
- [ ] Set `EMAIL_HOST` and `EMAIL_PORT`
- [ ] Add `EMAIL_USER` (your email)
- [ ] Add `EMAIL_PASS` (app password)
- [ ] Set `EMAIL_FROM` (your email)
- [ ] Set `EMAIL_TO` (your email)
- [ ] Test: Run `npm run dev`
- [ ] Verify: MongoDB connects
- [ ] Test: Submit contact form
- [ ] Verify: Receive email

### Frontend Setup
- [ ] Copy `.env.example` to `.env.local`
- [ ] Set `NEXT_PUBLIC_API_URL=http://localhost:5000`
- [ ] Set `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
- [ ] Test: Run `npm run dev`
- [ ] Verify: Projects load
- [ ] Test: Contact form
- [ ] Verify: Form submits

## 💡 Quick Reference

### Backend Variables
| Variable | Example | Purpose |
|----------|---------|---------|
| `PORT` | `5000` | Server port |
| `NODE_ENV` | `development` | Environment |
| `MONGODB_URI` | `mongodb://localhost:27017/portfolio` | Database |
| `EMAIL_HOST` | `smtp.gmail.com` | SMTP server |
| `EMAIL_PORT` | `587` | SMTP port |
| `EMAIL_USER` | `you@gmail.com` | Email username |
| `EMAIL_PASS` | `abcd1234...` | App password |
| `EMAIL_FROM` | `you@gmail.com` | From address |
| `EMAIL_TO` | `you@gmail.com` | To address |

### Frontend Variables
| Variable | Example | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000` | Backend URL |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Frontend URL |

## 🆘 Need Help?

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Verify all variables are set
3. Restart servers after changes
4. Check file names are correct
5. Look for typos
6. Check Git ignored `.env` files

## 📚 Additional Resources

- [dotenv Documentation](https://www.npmjs.com/package/dotenv)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [MongoDB Connection Strings](https://docs.mongodb.com/manual/reference/connection-string/)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)

---

**Ready?** Start with Step 1 and work through each section!

**Questions?** Check [QUICKSTART.md](QUICKSTART.md) for the quick setup guide.

