# 🚨 URGENT FIX - Content Not Showing

## The Problem
Your environment variables are **MISSING**! That's why:
- ❌ Content isn't loading
- ❌ Projects won't show
- ❌ Page is mostly blank

## 🔧 FIX NOW - Follow These Steps

### Step 1: Create Frontend .env.local

**Copy and paste this in PowerShell:**

```powershell
cd C:\Users\Mhr_Na\Desktop\airbnb\frontend
@"
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
"@ | Out-File -FilePath .env.local -Encoding UTF8
```

### Step 2: Create Backend .env

**Copy and paste this in PowerShell:**

```powershell
cd C:\Users\Mhr_Na\Desktop\airbnb\backend
@"
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
"@ | Out-File -FilePath .env -Encoding UTF8
```

### Step 3: Start Backend

```powershell
cd C:\Users\Mhr_Na\Desktop\airbnb\backend
npm run dev
```

Keep this terminal open!

### Step 4: Start Frontend (in NEW terminal)

```powershell
cd C:\Users\Mhr_Na\Desktop\airbnb\frontend
npm run dev
```

### Step 5: Refresh Browser

Open http://localhost:3000

**NOW IT WILL WORK!** ✅

---

## 📋 What You Should See

After the fix:
- ✅ **Hero section** with "Hi, I'm Your Name"
- ✅ **About section** with stats
- ✅ **Skills section** with tech icons
- ✅ **Projects section** with project cards
- ✅ **Contact form**
- ✅ Everything visible and working!

---

## 🐛 Backup Method (If PowerShell Doesn't Work)

### Manual Method:

1. **Frontend:**
   - Navigate to: `C:\Users\Mhr_Na\Desktop\airbnb\frontend`
   - Create new file: `.env.local`
   - Add these lines:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

2. **Backend:**
   - Navigate to: `C:\Users\Mhr_Na\Desktop\airbnb\backend`
   - Create new file: `.env`
   - Add these lines:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-gmail-app-password
   EMAIL_FROM=your-email@gmail.com
   EMAIL_TO=your-email@gmail.com
   ```

3. **Restart both servers**

---

## ⚡ Quick All-in-One Fix

**Copy this entire block and paste in PowerShell:**

```powershell
# Frontend env
cd C:\Users\Mhr_Na\Desktop\airbnb\frontend
"NEXT_PUBLIC_API_URL=http://localhost:5000`nNEXT_PUBLIC_SITE_URL=http://localhost:3000" | Out-File -FilePath .env.local -Encoding UTF8

# Backend env
cd C:\Users\Mhr_Na\Desktop\airbnb\backend
"PORT=5000`nNODE_ENV=development`nMONGODB_URI=mongodb://localhost:27017/portfolio`nEMAIL_HOST=smtp.gmail.com`nEMAIL_PORT=587`nEMAIL_USER=your-email@gmail.com`nEMAIL_PASS=your-gmail-app-password`nEMAIL_FROM=your-email@gmail.com`nEMAIL_TO=your-email@gmail.com" | Out-File -FilePath .env -Encoding UTF8

Write-Host "✅ Environment files created!"
Write-Host ""
Write-Host "NOW:"
Write-Host "1. Start backend: cd backend; npm run dev"
Write-Host "2. Start frontend (new terminal): cd frontend; npm run dev"
Write-Host "3. Refresh browser!"
```

---

## 🎯 Why This Happened

You were missing:
1. `frontend/.env.local` - Frontend can't connect to backend
2. `backend/.env` - Backend can't start properly

Without these files:
- Frontend doesn't know where the backend is
- Can't fetch projects or data
- Page loads but content is missing

---

## ✅ After Creating These Files

Your portfolio will show:
- Hero section with your name
- About section with photo and stats
- Skills with colorful icons
- Projects from database
- Working contact form
- Everything beautiful!

---

**Run the PowerShell commands above RIGHT NOW and your portfolio will work!** 🚀

