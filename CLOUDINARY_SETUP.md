# Cloudinary Setup Guide 🖼️

## Why Cloudinary?

Cloudinary is a **free** cloud service for image hosting and management. Perfect for:
- Blog featured images
- Gallery images
- Profile photos
- Any media in your portfolio

## 🚀 Quick Setup (5 minutes)

### Step 1: Create Free Cloudinary Account

1. Go to: **https://cloudinary.com/users/register/free**

2. Sign up for **FREE** account (no credit card required)

3. After signup, you'll see your **Dashboard**

### Step 2: Get Your Credentials

On the Cloudinary Dashboard, you'll see:

```
Cloud Name: your-cloud-name
API Key: 123456789012345
API Secret: AbCdEfGhIjKlMnOpQrStUvWxYz
```

### Step 3: Create Upload Preset

1. Click **Settings** (gear icon) in bottom left

2. Go to **Upload** tab

3. Scroll to **Upload presets** section

4. Click **Add upload preset**

5. Configure:
   - **Preset name**: `portfolio_uploads` (or any name you like)
   - **Signing mode**: Select **"Unsigned"**
   - **Folder**: `portfolio` (optional)
   - Click **Save**

6. **Copy the preset name** - you'll need it!

### Step 4: Update Frontend .env.local

Open `frontend/.env.local` and add:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=portfolio_uploads
```

**Replace**:
- `your-cloud-name` with your actual Cloud Name from dashboard
- `portfolio_uploads` with your upload preset name

### Step 5: Restart Frontend

```bash
cd frontend
npm run dev
```

## ✅ That's It!

Now you can upload images in:
- **Blog posts** - Featured images
- **Gallery items** - Multiple images per item
- **Any other content**

## 🎯 How to Use

### Adding Blog Post with Image:

1. Go to http://localhost:3000/admin/login
2. Login (admin/admin)
3. Click **Blog** tab
4. Click **Add Blog Post**
5. Fill in the form
6. Click **"Upload Image"** button
7. Choose image from your computer
8. Image uploads automatically to Cloudinary!
9. Submit the form

### Adding Gallery Item with Images:

1. Go to **Gallery** tab
2. Click **Add Gallery Item**
3. Fill in title and description
4. Click **"Upload Images"** multiple times
5. Each image uploads to Cloudinary
6. Add captions (optional)
7. Submit the form

## 📋 Complete Configuration

### frontend/.env.local

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=portfolio_uploads
```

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

## 🎨 Cloudinary Features You Get

### Free Tier Includes:
- ✅ 25 GB storage
- ✅ 25 GB bandwidth/month
- ✅ Unlimited transformations
- ✅ Image optimization
- ✅ Responsive images
- ✅ CDN delivery
- ✅ No watermarks!

### Automatic Features:
- **Auto Format**: Delivers WebP to supported browsers
- **Auto Quality**: Optimizes file size
- **Fast CDN**: Images load super fast
- **Transformations**: Resize, crop, etc.

## 🐛 Troubleshooting

### Upload button doesn't work?

**Check:**
1. `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is set correctly
2. `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` is set correctly
3. Upload preset is set to **"Unsigned"** mode
4. Frontend was restarted after adding env vars

**Test:**
```bash
# Check if env vars are loaded
cd frontend
npm run dev

# Should not see any warnings about Cloudinary
```

### "Upload preset not found" error?

**Solution:**
1. Go to Cloudinary Dashboard
2. Settings → Upload → Upload presets
3. Make sure preset exists and is **Unsigned**
4. Copy exact preset name to `.env.local`

### Images not appearing after upload?

**Check:**
1. Cloudinary dashboard → Media Library
2. Images should be there
3. If yes, the URL might be blocked by CORS
4. Solution: Cloudinary CDN doesn't have CORS issues, so this shouldn't happen

## 📸 Image Best Practices

### Blog Featured Images:
- **Recommended size**: 1200x630px
- **Format**: JPG or PNG
- **Max file size**: 5MB
- **Aspect ratio**: 1.91:1 (landscape)

### Gallery Images:
- **Recommended size**: 1200x800px
- **Format**: JPG or PNG
- **Max file size**: 5MB
- **Aspect ratio**: Any (will be optimized)

## 🔧 Advanced Features

### Image Transformations

Cloudinary automatically optimizes images. You can also add transformations:

```javascript
// In your code, you can transform images:
const imageUrl = 'https://res.cloudinary.com/your-cloud/image/upload/v123/sample.jpg'

// Add transformations:
// Width 800px: /w_800/
// Quality auto: /q_auto/
// Format auto: /f_auto/

const optimized = imageUrl.replace('/upload/', '/upload/w_800,q_auto,f_auto/')
```

### Folders Organization

In Cloudinary dashboard:
- Create folders: `blog`, `gallery`, `profile`
- Organize your images
- Easier to manage

## 🎯 What You Can Do Now

### ✅ Admin Dashboard Features:

1. **Add Blog Posts**:
   - Rich text editor
   - Featured image upload (Cloudinary)
   - Categories and tags
   - Published/Draft status

2. **Add Gallery Items**:
   - Multiple images upload (Cloudinary)
   - Image captions
   - Categories
   - Featured items

3. **Edit Existing Content**:
   - Update blog posts
   - Change images
   - Modify details

4. **Delete Content**:
   - Remove blogs
   - Remove gallery items
   - Clean up old content

## 📱 Mobile Upload

Cloudinary widget works on mobile browsers too!
- Take photo with camera
- Upload from phone storage
- Drag and drop on desktop

## 🌟 Pro Tips

1. **Use Descriptive Names**: Name your images before uploading
2. **Optimize First**: Don't upload 10MB images, resize before
3. **Use Folders**: Organize in Cloudinary dashboard
4. **Check Usage**: Monitor your free tier limits in dashboard
5. **Backup URLs**: Save important image URLs

## 💰 Pricing

**Free Tier** (What you get):
- 25 GB storage
- 25 GB bandwidth/month
- Perfect for personal portfolios!

**Paid Plans** (If you need more):
- Start at $99/month
- But free tier is usually enough!

## 🔗 Useful Links

- **Dashboard**: https://cloudinary.com/console
- **Documentation**: https://cloudinary.com/documentation
- **Next.js Guide**: https://next.cloudinary.dev/

---

## ✅ Verification Checklist

After setup, verify:
- [ ] Cloudinary account created
- [ ] Cloud name copied
- [ ] Upload preset created (Unsigned mode)
- [ ] `.env.local` updated with credentials
- [ ] Frontend restarted
- [ ] Can click "Upload Image" in blog form
- [ ] Image upload widget opens
- [ ] Can select and upload image
- [ ] Image URL appears in form
- [ ] Blog/Gallery saves successfully

---

**You're all set! Start uploading images! 🎉**

Questions? Check the Cloudinary dashboard Media Library to see all your uploaded images.

