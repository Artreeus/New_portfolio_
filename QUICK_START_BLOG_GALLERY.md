# 🚀 Quick Start: Blog & Gallery

## ✅ Setup in 3 Steps

### Step 1: Seed Sample Data

```bash
cd backend
node seedBlogGallery.js
```

You'll see:
```
✅ Connected to MongoDB
🗑️  Cleared existing blog and gallery data
✅ Inserted sample blogs
✅ Inserted sample gallery items
🎉 Blog and Gallery seeded successfully!
```

### Step 2: Restart Backend

```bash
cd backend
npm run dev
```

Should show:
```
✅ MongoDB connected successfully
🚀 Server running on port 5000
```

### Step 3: Restart Frontend

```bash
cd frontend
npm run dev
```

Should show:
```
✓ Ready in Xms
```

## 🎉 Done!

Visit **http://localhost:3000** and scroll down to see:
- **Blog Section** (3 latest posts)
- **Gallery Section** (6 latest items)

## 📝 Managing Content

### Admin Dashboard

1. Go to: **http://localhost:3000/admin/login**
2. Login:
   - Username: `admin`
   - Password: `admin`
3. You'll see 4 tabs:
   - **Projects**: Manage portfolio projects
   - **Blog**: Manage blog posts
   - **Gallery**: Manage gallery items
   - **Messages**: View contact form submissions

### Quick Actions

**Add Blog Post**:
1. Click "Blog" tab
2. Click "Add Blog Post"
3. Fill in the form
4. Click "Create"

**Add Gallery Item**:
1. Click "Gallery" tab
2. Click "Add Gallery Item"
3. Add images and details
4. Click "Create"

**Delete Items**:
- Simply click the "Delete" button on any item

## 📊 What You Get

### Blog Features
- ✅ 5 sample blog posts
- ✅ Categories (Technology, Web Development, Tutorial, Career, Personal)
- ✅ Tags
- ✅ Featured posts
- ✅ Read time
- ✅ View counter
- ✅ SEO-friendly URLs (slugs)

### Gallery Features
- ✅ 5 sample gallery items
- ✅ Multiple images per item
- ✅ Categories (Web Design, UI/UX, Mobile App, Branding, Photography)
- ✅ Lightbox viewer (click images to enlarge)
- ✅ Featured items

## 🔗 API Endpoints

### Blog
```
GET    /api/blog        → All blog posts
GET    /api/blog/:id    → Single post
POST   /api/blog        → Create (auth required)
PUT    /api/blog/:id    → Update (auth required)
DELETE /api/blog/:id    → Delete (auth required)
```

### Gallery
```
GET    /api/gallery     → All gallery items
GET    /api/gallery/:id → Single item
POST   /api/gallery     → Create (auth required)
PUT    /api/gallery/:id → Update (auth required)
DELETE /api/gallery/:id → Delete (auth required)
```

## 🎨 Customization

### Change Blog Categories
Edit `backend/models/Blog.js`:
```javascript
category: {
  type: String,
  enum: ['Your', 'Custom', 'Categories']
}
```

### Change Gallery Categories
Edit `backend/models/Gallery.js`:
```javascript
category: {
  type: String,
  enum: ['Your', 'Custom', 'Categories']
}
```

### Change Number of Items Shown
Edit `frontend/components/Blog.js`:
```javascript
// Line 23 - change slice(0, 3) to your desired number
setBlogs(response.data.data.slice(0, 6))
```

Edit `frontend/components/Gallery.js`:
```javascript
// Line 23 - change slice(0, 6) to your desired number
setItems(response.data.data.slice(0, 9))
```

## 🐛 Troubleshooting

### Blog Not Showing?

**Check:**
1. Backend is running: `cd backend && npm run dev`
2. MongoDB is connected (check terminal output)
3. Seed script was run: `node seedBlogGallery.js`

**Verify in MongoDB:**
```bash
mongosh
use portfolio
db.blogs.find()
```

### Gallery Images Not Loading?

**Check:**
1. Image URLs are valid (try opening in browser)
2. Using HTTPS URLs (not HTTP)
3. No CORS issues

### Can't Access Admin?

**Check:**
1. Frontend is running: `cd frontend && npm run dev`
2. Login credentials: `admin` / `admin`
3. Clear browser cache: Ctrl+Shift+Delete

## 📚 Full Documentation

For complete docs, see:
- `BLOG_GALLERY_GUIDE.md` - Complete guide
- `README.md` - Project overview
- `ADMIN_GUIDE.md` - Admin documentation

---

**That's it! Your portfolio now has a Blog and Gallery! 🎉**

Enjoy your new features! 🚀

