# Deployment Guide

Complete guide to deploying your portfolio to production.

## Prerequisites

- GitHub account
- Vercel account (for frontend)
- Render or Railway account (for backend)
- MongoDB Atlas account (for database)

## Step 1: Database Setup (MongoDB Atlas)

### 1.1 Create Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a new cluster (Free tier available)
4. Wait for cluster creation (2-5 minutes)

### 1.2 Configure Database Access

1. Click "Database Access" in left sidebar
2. Add a new database user
3. Choose authentication method: Username/Password
4. Create username and strong password
5. Set role to "Atlas Admin" or "Read and Write to any database"
6. Save the credentials securely

### 1.3 Configure Network Access

1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Choose "Allow Access from Anywhere" (0.0.0.0/0)
   - Note: For production, you should whitelist specific IPs
4. Confirm

### 1.4 Get Connection String

1. Click "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Replace `<dbname>` with `portfolio`

Example: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio`

### 1.5 Seed the Database

```bash
cd backend
# Update .env with MongoDB Atlas URI
MONGODB_URI=your_atlas_connection_string node seed.js
```

## Step 2: Backend Deployment (Render)

### 2.1 Prepare Repository

1. Push your code to GitHub
2. Ensure `backend/package.json` has start script:
   ```json
   "scripts": {
     "start": "node server.js",
     "dev": "nodemon server.js"
   }
   ```

### 2.2 Deploy on Render

1. Go to [Render](https://render.com)
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name**: portfolio-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

6. Add Environment Variables (click "Advanced"):
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_uri
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-gmail-app-password
   EMAIL_FROM=your-email@gmail.com
   EMAIL_TO=your-email@gmail.com
   ADMIN_PASSWORD=your-secure-password
   NODE_ENV=production
   ```

7. Click "Create Web Service"
8. Wait for deployment (5-10 minutes)
9. Copy your backend URL (e.g., `https://portfolio-backend.onrender.com`)

### Alternative: Railway

1. Go to [Railway](https://railway.app)
2. Login with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add service from `backend` folder
6. Add environment variables (same as above)
7. Deploy

## Step 3: Frontend Deployment (Vercel)

### 3.1 Update Backend URL

1. Update CORS in `backend/server.js`:
   ```javascript
   app.use(cors({
     origin: process.env.NODE_ENV === 'production' 
       ? ['https://your-portfolio.vercel.app'] // Update this after Vercel deployment
       : ['http://localhost:3000'],
     credentials: true
   }));
   ```

### 3.2 Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: frontend
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)

6. Add Environment Variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com
   NEXT_PUBLIC_SITE_URL=https://your-portfolio.vercel.app
   NEXT_PUBLIC_ADMIN_PASSWORD=your-admin-password
   ```
   Note: Update `NEXT_PUBLIC_SITE_URL` after you get your Vercel URL

7. Click "Deploy"
8. Wait for deployment (2-5 minutes)
9. Copy your Vercel URL

### 3.3 Update CORS and URLs

1. Go back to Render dashboard
2. Update environment variable:
   - Change allowed CORS origin in backend code or add it to env
3. Redeploy backend if needed

## Step 4: Email Configuration (Gmail)

### 4.1 Enable 2-Factor Authentication

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification

### 4.2 Create App Password

1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select "Mail" and your device
3. Generate password
4. Copy the 16-character password
5. Use this as `EMAIL_PASS` in environment variables

### Alternative: Other Email Services

**SendGrid**:
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=your-sendgrid-api-key
```

**Mailgun**:
```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=your-mailgun-username
EMAIL_PASS=your-mailgun-password
```

## Step 5: Custom Domain (Optional)

### Vercel Custom Domain

1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for SSL certificate (automatic)

### Update URLs

After adding custom domain:
1. Update `NEXT_PUBLIC_SITE_URL` in Vercel
2. Update CORS in backend
3. Update any hardcoded URLs

## Step 6: Testing

### Test Checklist

- [ ] Frontend loads correctly
- [ ] Dark/Light theme toggle works
- [ ] All animations work
- [ ] Projects load from database
- [ ] Contact form submits successfully
- [ ] Email notifications are received
- [ ] Admin panel login works
- [ ] Admin can view messages
- [ ] Responsive on mobile devices
- [ ] SEO meta tags are present

## Step 7: Post-Deployment

### Update README

1. Update demo links in README.md
2. Add screenshot
3. Update contact information

### Monitor

- Check Vercel analytics
- Monitor Render logs
- Check MongoDB Atlas metrics
- Test contact form regularly

### Security

1. Change default admin password
2. Use strong passwords
3. Enable MongoDB IP whitelisting
4. Set up monitoring and alerts
5. Regular backups of MongoDB

## Troubleshooting

### Common Issues

**1. CORS Error**
```
Access-Control-Allow-Origin error
```
Solution: Update CORS origin in `backend/server.js`

**2. MongoDB Connection Failed**
```
MongooseServerSelectionError
```
Solution: 
- Check MongoDB URI
- Verify network access (0.0.0.0/0)
- Check username/password

**3. Email Not Sending**
```
Error sending email
```
Solution:
- Verify Gmail app password
- Check EMAIL_USER and EMAIL_PASS
- Enable less secure apps or use App Password

**4. Environment Variables Not Working**
```
undefined values
```
Solution:
- Redeploy after adding env vars
- Verify variable names
- Check for typos

**5. Build Failed on Vercel**
```
Build error
```
Solution:
- Check build logs
- Verify all dependencies in package.json
- Test build locally: `npm run build`

## Continuous Deployment

Both Vercel and Render support automatic deployment:

1. Push to GitHub
2. Automatic deployment triggered
3. Wait for build
4. Changes live in minutes

### Git Workflow

```bash
# Make changes
git add .
git commit -m "Update: description"
git push origin main

# Automatic deployment starts
# Check Vercel/Render dashboard
```

## Monitoring & Maintenance

### Uptime Monitoring
- Use [UptimeRobot](https://uptimerobot.com) for free monitoring
- Set up alerts for downtime

### Performance
- Monitor Vercel Analytics
- Check Core Web Vitals
- Optimize images

### Database
- Regular MongoDB backups
- Monitor storage usage
- Optimize queries

## Cost Breakdown

### Free Tier Limits

**MongoDB Atlas (Free)**
- 512 MB storage
- Shared cluster
- Limited to 100 connections

**Vercel (Hobby - Free)**
- Unlimited deployments
- 100 GB bandwidth/month
- Automatic SSL

**Render (Free)**
- 750 hours/month
- Sleeps after 15 min inactivity
- 100 GB bandwidth/month

### Paid Options

If you need more:

**MongoDB Atlas** - Starting at $9/month
**Vercel Pro** - $20/month
**Render Starter** - $7/month

## Next Steps

1. ✅ Deploy to production
2. 📝 Customize content
3. 🎨 Add your branding
4. 📧 Test contact form
5. 🔍 Submit to search engines
6. 📱 Share on social media
7. 📊 Set up analytics
8. 🚀 Launch!

---

Need help? Check the [README.md](README.md) or open an issue!

