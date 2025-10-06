# Setup Instructions

Complete step-by-step setup guide for your portfolio.

## 📋 Prerequisites Checklist

Before you begin, ensure you have:

- ✅ Node.js 18+ installed ([Download](https://nodejs.org))
- ✅ Git installed ([Download](https://git-scm.com))
- ✅ Code editor (VS Code recommended)
- ✅ MongoDB installed OR MongoDB Atlas account
- ✅ Gmail account with 2FA enabled OR other SMTP service
- ✅ Terminal/Command Prompt access

### Verify Installation

```bash
node --version    # Should be v18.x.x or higher
npm --version     # Should be 9.x.x or higher
git --version     # Should be 2.x.x or higher
```

## 🚀 Step 1: Project Setup

### 1.1 Navigate to Project

```bash
cd airbnb
```

### 1.2 Project Structure

Your project should have this structure:
```
airbnb/
├── frontend/          # Next.js application
├── backend/           # Express API
├── README.md
├── QUICKSTART.md
└── ... (other docs)
```

## 🔧 Step 2: Backend Setup

### 2.1 Install Backend Dependencies

```bash
cd backend
npm install
```

**Expected output:**
```
added 150+ packages
```

### 2.2 Configure Backend Environment

Create `.env` file in `backend/` directory:

**Option 1: Using terminal**
```bash
# In backend directory
touch .env
```

**Option 2: Using file explorer**
- Navigate to `backend/` folder
- Create new file named `.env`

**Add the following content to `.env`:**

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - Choose one option:

# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/portfolio

# Option B: MongoDB Atlas (Recommended for deployment)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Email Configuration - Gmail Example
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com

# Admin Password
ADMIN_PASSWORD=admin123
```

### 2.3 Set Up Email (Gmail)

**Step-by-step:**

1. **Enable 2-Factor Authentication:**
   - Go to: https://myaccount.google.com/security
   - Click "2-Step Verification"
   - Follow setup process

2. **Generate App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Select app: "Mail"
   - Select device: "Other" → Type "Portfolio"
   - Click "Generate"
   - Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

3. **Update `.env` file:**
   ```env
   EMAIL_USER=youremail@gmail.com
   EMAIL_PASS=abcdefghijklmnop   # No spaces!
   EMAIL_FROM=youremail@gmail.com
   EMAIL_TO=youremail@gmail.com
   ```

### 2.4 Set Up Database

**Option A: Local MongoDB**

1. **Install MongoDB:**
   - Windows: [Download Installer](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: [Follow guide](https://docs.mongodb.com/manual/administration/install-on-linux/)

2. **Start MongoDB:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

3. **Verify MongoDB is running:**
   ```bash
   mongosh
   # or
   mongo
   ```

**Option B: MongoDB Atlas (Cloud)**

1. **Create Account:**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free

2. **Create Cluster:**
   - Click "Build a Database"
   - Choose "Free" tier
   - Select cloud provider and region
   - Click "Create Cluster"
   - Wait 3-5 minutes

3. **Create Database User:**
   - Click "Database Access" (left sidebar)
   - Click "Add New Database User"
   - Username: `portfoliouser`
   - Password: Generate strong password
   - Save credentials securely
   - Database User Privileges: "Atlas admin" or "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access:**
   - Click "Network Access" (left sidebar)
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Add "0.0.0.0/0"
   - Click "Confirm"

5. **Get Connection String:**
   - Click "Database" (left sidebar)
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - It looks like: `mongodb+srv://portfoliouser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update `.env`:**
   ```env
   MONGODB_URI=mongodb+srv://portfoliouser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
   - Replace `<password>` with your actual password
   - Add `/portfolio` before the `?`

### 2.5 Seed Database

```bash
# Make sure you're in backend directory
cd backend

# Run seed script
node seed.js
```

**Expected output:**
```
✅ Connected to MongoDB
🗑️  Cleared existing projects
✅ Inserted sample projects
🎉 Database seeded successfully!
```

### 2.6 Start Backend Server

```bash
# In backend directory
npm run dev
```

**Expected output:**
```
🚀 Server running on port 5000
📍 Environment: development
✅ MongoDB connected successfully
```

**Keep this terminal open!**

## 🎨 Step 3: Frontend Setup

### 3.1 Install Frontend Dependencies

**Open a NEW terminal window** (keep backend running)

```bash
cd frontend
npm install
```

**Expected output:**
```
added 300+ packages
```

### 3.2 Configure Frontend Environment

Create `.env.local` file in `frontend/` directory:

```bash
# In frontend directory
touch .env.local
```

**Add the following content to `.env.local`:**

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000

# Frontend Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Admin Password (must match backend)
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

### 3.3 Add Your Assets

**Profile Photo:**
1. Prepare your photo (500x500px, JPG or PNG)
2. Name it `profile.jpg`
3. Place in `frontend/public/profile.jpg`

**CV/Resume:**
1. Prepare your CV (PDF format)
2. Name it `cv.pdf`
3. Place in `frontend/public/cv.pdf`

**Favicon (Optional):**
1. Create or download a favicon
2. Name it `favicon.ico`
3. Place in `frontend/public/favicon.ico`

### 3.4 Start Frontend Server

```bash
# In frontend directory
npm run dev
```

**Expected output:**
```
   ▲ Next.js 15.x.x
   - Local:        http://localhost:3000
   - Environments: .env.local

 ✓ Ready in 2.5s
```

## 🎉 Step 4: Verify Everything Works

### 4.1 Open Browser

Navigate to: http://localhost:3000

### 4.2 Test Checklist

- [ ] **Homepage loads** - You should see the hero section
- [ ] **Theme toggle works** - Click sun/moon icon (top right)
- [ ] **Animations work** - Scroll down, sections should animate in
- [ ] **Projects display** - Should show 6 sample projects
- [ ] **Contact form** - Try submitting (use real email)
- [ ] **Email received** - Check your inbox for notification
- [ ] **Admin panel** - Go to http://localhost:3000/admin
- [ ] **Admin login** - Enter password: `admin123`
- [ ] **View messages** - Should see your test submission

### 4.3 Troubleshooting

**If homepage doesn't load:**
- Check both terminals are running
- Verify no errors in terminal
- Try refreshing browser (Ctrl+R or Cmd+R)

**If projects don't show:**
- Check backend terminal for errors
- Verify MongoDB is running
- Re-run seed script: `node seed.js`

**If contact form fails:**
- Check email configuration in `.env`
- Verify Gmail app password is correct
- Check backend terminal for errors

**Need more help?** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## 🎨 Step 5: Customize Your Portfolio

### 5.1 Update Personal Information

**Hero Section** (`frontend/components/Hero.js`):
```javascript
// Line 48: Your name
Hi, I'm <span className="gradient-text">Your Name</span>

// Line 54: Your title
Full Stack Web Developer

// Line 62: Your description
I craft beautiful, performant web experiences...
```

**About Section** (`frontend/components/About.js`):
```javascript
// Lines 67-77: Your bio
<p>Your introduction...</p>
<p>Your skills and experience...</p>

// Lines 82-107: Your statistics
data-target="50" // Projects completed
data-target="5"  // Years experience
data-target="30" // Happy clients
```

**Footer** (`frontend/components/Footer.js`):
```javascript
// Lines 11-30: Your social links
{
  name: 'GitHub',
  url: 'https://github.com/yourusername',
},
{
  name: 'LinkedIn',
  url: 'https://linkedin.com/in/yourusername',
},
// ... update all links
```

### 5.2 Update Skills

Edit `frontend/components/Skills.js`:
```javascript
// Lines 19-57: Modify skill categories
{
  title: 'Frontend',
  skills: [
    { name: 'React', icon: SiReact, color: '#61DAFB' },
    // Add/remove skills
  ],
}
```

### 5.3 Update Experience

Edit `frontend/components/Experience.js`:
```javascript
// Lines 12-45: Update experiences
{
  type: 'work', // or 'education'
  title: 'Your Job Title',
  company: 'Company Name',
  period: '2022 - Present',
  description: 'What you did...',
}
```

### 5.4 Update Projects

Edit `backend/seed.js` with your real projects, then:
```bash
cd backend
node seed.js
```

### 5.5 Change Colors

Edit `frontend/tailwind.config.js`:
```javascript
primary: {
  DEFAULT: '#00d4ff', // Change to your brand color
  dark: '#00a3cc',
},
secondary: {
  DEFAULT: '#ff0080', // Change accent color
  dark: '#cc0066',
},
```

Restart frontend to see changes:
```bash
# In frontend terminal
# Press Ctrl+C to stop
npm run dev
```

## 📖 Step 6: Learn More

### Documentation

- **[README.md](README.md)** - Full project overview
- **[QUICKSTART.md](QUICKSTART.md)** - Quick reference guide
- **[CUSTOMIZATION.md](CUSTOMIZATION.md)** - Detailed customization
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - How to deploy
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues
- **[FEATURES.md](FEATURES.md)** - All features explained

### Next Steps

1. ✅ Customize all content
2. ✅ Add your real projects
3. ✅ Test thoroughly
4. ✅ Deploy to production ([DEPLOYMENT.md](DEPLOYMENT.md))
5. ✅ Share with the world!

## 🚀 Ready to Deploy?

Once you've customized everything and tested locally:

1. **Read deployment guide:** [DEPLOYMENT.md](DEPLOYMENT.md)
2. **Set up MongoDB Atlas** (if not already)
3. **Deploy backend** to Render or Railway
4. **Deploy frontend** to Vercel
5. **Update environment variables** in production
6. **Test production deployment**

## 💡 Tips

### Development Workflow

1. **Make changes** to components/content
2. **Save files** - auto-reload happens
3. **Check browser** - see changes instantly
4. **Test thoroughly** before deploying

### Best Practices

- ✅ Commit changes frequently to Git
- ✅ Test on multiple devices
- ✅ Optimize images before adding
- ✅ Keep dependencies updated
- ✅ Back up your database
- ✅ Use strong passwords in production

### Performance

- Keep images under 500KB
- Use WebP format when possible
- Test on slow networks
- Monitor Core Web Vitals
- Lazy load heavy content

## 🆘 Getting Help

**If you're stuck:**

1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Search existing issues on GitHub
3. Create a new issue with:
   - What you're trying to do
   - Error messages
   - Steps you've tried
   - Your environment (OS, Node version)

**Resources:**

- Next.js Docs: https://nextjs.org/docs
- Express Docs: https://expressjs.com
- MongoDB Docs: https://docs.mongodb.com
- Tailwind Docs: https://tailwindcss.com
- GSAP Docs: https://greensock.com/docs

## ✅ Setup Complete!

Congratulations! Your portfolio is now set up and running locally.

**Current setup:**
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ Database connected and seeded
- ✅ Email notifications configured
- ✅ Admin panel accessible

**Next:** Customize your portfolio and deploy!

---

**Questions?** Check the docs or open an issue.
**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md).
**Want to customize?** See [CUSTOMIZATION.md](CUSTOMIZATION.md).

Good luck! 🚀

