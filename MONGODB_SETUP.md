# MongoDB Setup Guide 🍃

## What Happened?

The error occurred because **MongoDB connection string was missing** from your `.env` file.

✅ **FIXED**: Created `backend/.env` and `frontend/.env.local`

## Now You Need MongoDB Running

Choose **ONE** of these options:

---

## 🎯 Option 1: MongoDB Atlas (Cloud) - RECOMMENDED ⭐

**Free, easy, no installation needed!**

### Steps:

1. **Go to**: https://cloud.mongodb.com/

2. **Sign up** for free account

3. **Create a Cluster**:
   - Click "Build a Database"
   - Choose "M0 Free"
   - Pick a cloud provider (AWS recommended)
   - Choose region closest to you
   - Click "Create"

4. **Create Database User**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `admin`
   - Password: `admin123` (or your choice)
   - Click "Add User"

5. **Allow Network Access**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

6. **Get Connection String**:
   - Go back to "Database"
   - Click "Connect" on your cluster
   - Click "Connect your application"
   - Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

7. **Update Backend .env**:
   - Open `backend/.env`
   - Replace this line:
   ```
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```
   - With your connection string (replace `<password>` with your actual password):
   ```
   MONGODB_URI=mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
   - Make sure to add `/portfolio` before the `?` to specify database name

8. **Restart Backend**:
   ```bash
   cd backend
   npm run dev
   ```

**You should see**: `✅ MongoDB connected successfully`

---

## 🎯 Option 2: Local MongoDB

**If you have MongoDB installed on your computer:**

### Windows:

1. **Install MongoDB Community Edition**:
   - Download from: https://www.mongodb.com/try/download/community
   - Run installer
   - Choose "Complete" installation
   - Install as Windows Service (recommended)

2. **Start MongoDB**:
   ```bash
   # MongoDB should auto-start as a service
   # Or manually run:
   mongod
   ```

3. **Restart Backend**:
   ```bash
   cd backend
   npm run dev
   ```

### Mac:

```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Restart Backend
cd backend
npm run dev
```

### Linux:

```bash
# Install MongoDB
sudo apt-get install mongodb

# Start MongoDB
sudo systemctl start mongodb

# Restart Backend
cd backend
npm run dev
```

---

## ✅ How to Verify It's Working

After starting MongoDB and restarting backend, you should see:

```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

**No more errors!**

---

## 🔧 Current Environment Files

### backend/.env
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
```

### frontend/.env.local
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📝 Next Steps After MongoDB is Running

1. **Seed Sample Data**:
   ```bash
   cd backend
   node seed.js
   node seedBlogGallery.js
   ```

2. **Start Backend**:
   ```bash
   cd backend
   npm run dev
   ```

3. **Start Frontend** (new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

4. **Visit**: http://localhost:3000

---

## 🐛 Troubleshooting

### Still getting MongoDB error?

**Check:**
1. MongoDB is actually running
2. Connection string is correct in `backend/.env`
3. If using Atlas: IP whitelist includes your IP
4. If using Atlas: Database user password is correct

**Test MongoDB Connection**:
```bash
# For local MongoDB
mongosh

# For Atlas
mongosh "your-connection-string"
```

### Can't connect to Atlas?

1. **Check Network Access**:
   - Go to MongoDB Atlas
   - Network Access → Should show `0.0.0.0/0` (Allow from anywhere)

2. **Check Database User**:
   - Database Access → User should exist

3. **Check Connection String**:
   - Must include database name: `/portfolio`
   - Password must be correct (no special URL characters)

---

## 🎉 You're Almost There!

Once MongoDB is running:
- ✅ Backend will connect successfully
- ✅ You can seed sample data
- ✅ Full portfolio will work with Blog & Gallery
- ✅ Admin dashboard will work

**Recommended**: Use MongoDB Atlas (Option 1) - it's free, easy, and no installation needed!

---

**Need help?** Check these files:
- `START_BLOG_GALLERY_NOW.md` - Quick start guide
- `BLOG_GALLERY_GUIDE.md` - Complete documentation
- `README.md` - Project overview

