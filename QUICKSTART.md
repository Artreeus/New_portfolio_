# Quick Start Guide

Get your portfolio up and running in 10 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas account
- Git installed
- Code editor (VS Code recommended)

## Step 1: Installation (2 minutes)

```bash
# Navigate to project
cd airbnb

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## Step 2: Environment Setup (3 minutes)

### Backend Environment

**Copy the example file:**
```bash
cd backend

# Windows (PowerShell)
Copy-Item .env.example .env

# Mac/Linux
cp .env.example .env
```

**Edit the `.env` file:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
ADMIN_PASSWORD=admin123
NODE_ENV=development
```

**For Gmail:**
1. Enable 2-Factor Authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use App Password in `EMAIL_PASS`

### Frontend Environment

**Copy the example file:**
```bash
cd ../frontend

# Windows (PowerShell)
Copy-Item .env.example .env.local

# Mac/Linux
cp .env.example .env.local
```

**Edit the `.env.local` file:**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

## Step 3: Database Setup (2 minutes)

### Option A: Local MongoDB

```bash
# Make sure MongoDB is running
# Windows: mongod
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Seed the database
cd backend
node seed.js
```

### Option B: MongoDB Atlas (Cloud)

1. Create free cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Update `MONGODB_URI` in `backend/.env`
4. Run seed:
```bash
cd backend
node seed.js
```

## Step 4: Run the Application (1 minute)

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend runs on http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on http://localhost:3000

## Step 5: View Your Portfolio (1 minute)

Open browser and visit:
- **Portfolio**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
  - Password: `admin123` (or what you set)

## Quick Customization (5 minutes)

### 1. Update Personal Info

**Hero Section** - `frontend/components/Hero.js`
```javascript
// Line 48-50
Hi, I'm <span>Your Name</span>

// Line 54-58
Full Stack Web Developer
```

**Footer** - `frontend/components/Footer.js`
```javascript
// Line 11-30: Update social links
url: 'https://github.com/yourusername'
url: 'https://linkedin.com/in/yourusername'
```

### 2. Add Your Photo

Replace `frontend/public/profile.jpg` with your photo (500x500px recommended)

### 3. Add Your CV

Add `frontend/public/cv.pdf` with your resume

### 4. Update Projects

Edit `backend/seed.js` and run:
```bash
cd backend
node seed.js
```

### 5. Change Colors

Edit `frontend/tailwind.config.js`:
```javascript
primary: {
  DEFAULT: '#00d4ff', // Your color
}
```

## Testing Checklist

- [ ] Frontend loads at localhost:3000
- [ ] Projects are displayed
- [ ] Dark/Light theme toggle works
- [ ] Contact form submits
- [ ] Email notification received
- [ ] Admin panel accessible at /admin
- [ ] Admin shows submitted messages

## Common Issues & Solutions

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution**: Start MongoDB service
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
```
Error: Port 3000/5000 is already in use
```
**Solution**: Kill process or change port
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Email Not Sending
```
Error: Invalid login
```
**Solution**: 
1. Use Gmail App Password (not regular password)
2. Enable 2FA first
3. Generate App Password: https://myaccount.google.com/apppasswords

### Projects Not Loading
**Solution**: 
1. Check backend is running
2. Run seed.js again
3. Check MongoDB connection
4. Verify API URL in frontend .env.local

## Next Steps

1. ✅ Customize content (see [CUSTOMIZATION.md](CUSTOMIZATION.md))
2. ✅ Add your projects and experience
3. ✅ Test contact form
4. ✅ Deploy (see [DEPLOYMENT.md](DEPLOYMENT.md))

## Development Commands

```bash
# Backend
npm run dev      # Development with auto-reload
npm start        # Production

# Frontend
npm run dev      # Development
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run linter

# Database
node seed.js     # Seed database with sample data
```

## File Structure

```
airbnb/
├── frontend/                # Next.js application
│   ├── app/                # App router pages
│   │   ├── layout.js       # Root layout
│   │   ├── page.js         # Home page
│   │   ├── admin/          # Admin panel
│   │   └── projects/[id]/  # Dynamic project pages
│   ├── components/         # React components
│   ├── lib/               # Utilities
│   └── public/            # Static assets
│
├── backend/               # Express API
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js         # Express server
│   └── seed.js           # Database seeder
│
├── README.md             # Main documentation
├── DEPLOYMENT.md         # Deployment guide
├── CUSTOMIZATION.md      # Customization guide
└── QUICKSTART.md         # This file
```

## Resources

- 📖 [Full README](README.md)
- 🚀 [Deployment Guide](DEPLOYMENT.md)
- 🎨 [Customization Guide](CUSTOMIZATION.md)
- 💬 Questions? Open an issue!

## Support

If you encounter issues:

1. Check this guide
2. Read [README.md](README.md)
3. Check [DEPLOYMENT.md](DEPLOYMENT.md)
4. Open an issue with:
   - What you're trying to do
   - Error message
   - What you've tried

---

**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md)

**Want to customize?** See [CUSTOMIZATION.md](CUSTOMIZATION.md)

**Need help?** Open an issue!

