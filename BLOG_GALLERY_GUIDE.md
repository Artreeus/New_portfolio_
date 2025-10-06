# Blog & Gallery Features 📝🖼️

## Overview

Your portfolio now includes **Blog** and **Gallery** sections with full CRUD functionality!

## ✨ What's New

### 📝 Blog Section
- Display blog posts with rich content
- Categories, tags, and read time
- Featured posts
- Full CRUD operations via admin
- SEO-friendly URLs (slugs)
- View counter

### 🖼️ Gallery Section
- Showcase design work and projects
- Multiple images per gallery item
- Categories (Web Design, UI/UX, Mobile App, Branding, etc.)
- Image lightbox viewer
- Featured items
- Full CRUD via admin

## 🚀 Getting Started

### 1. Seed Sample Data

```bash
cd backend
node seedBlogGallery.js
```

This will add:
- ✅ 5 sample blog posts
- ✅ 5 sample gallery items

### 2. Restart Backend

```bash
cd backend
npm run dev
```

### 3. Restart Frontend

```bash
cd frontend
npm run dev
```

### 4. View Your Portfolio

Open http://localhost:3000 and scroll down to see:
- **Blog Section**: Latest 3 blog posts
- **Gallery Section**: Latest 6 gallery items

## 📊 Backend API Endpoints

### Blog APIs

```
GET    /api/blog              → Get all published blogs
GET    /api/blog/:id          → Get single blog (by ID or slug)
POST   /api/blog              → Create blog (protected)
PUT    /api/blog/:id          → Update blog (protected)
DELETE /api/blog/:id          → Delete blog (protected)
```

**Query Parameters:**
- `category`: Filter by category
- `tag`: Filter by tag
- `featured`: Get featured posts only

### Gallery APIs

```
GET    /api/gallery           → Get all gallery items
GET    /api/gallery/:id       → Get single item
POST   /api/gallery           → Create item (protected)
PUT    /api/gallery/:id       → Update item (protected)
DELETE /api/gallery/:id       → Delete item (protected)
```

**Query Parameters:**
- `category`: Filter by category
- `featured`: Get featured items only

## 🎨 Frontend Components

### Blog Component
**Location**: `frontend/components/Blog.js`

**Features**:
- Shows latest 3 blog posts
- Category badges
- Read time
- Tags
- Published date
- "View All Posts" button
- Responsive grid layout

### Gallery Component
**Location**: `frontend/components/Gallery.js`

**Features**:
- Shows latest 6 gallery items
- Image hover effects
- Lightbox viewer (click to enlarge)
- Category badges
- Featured badges
- Responsive masonry-like grid

## 💾 Database Models

### Blog Model
```javascript
{
  title: String (required),
  excerpt: String (max 200 chars),
  content: String (required, markdown supported),
  author: String (default: 'Your Name'),
  category: String (enum: Technology, Web Development, Tutorial, Career, Personal),
  tags: [String],
  imageUrl: String,
  published: Boolean (default: true),
  featured: Boolean (default: false),
  readTime: Number (minutes),
  views: Number,
  slug: String (auto-generated from title),
  createdAt: Date,
  updatedAt: Date
}
```

### Gallery Model
```javascript
{
  title: String (required),
  description: String (required),
  category: String (enum: Web Design, UI/UX, Mobile App, Branding, Photography, Other),
  images: [{
    url: String (required),
    caption: String,
    order: Number
  }],
  tags: [String],
  featured: Boolean (default: false),
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔧 Managing Content

### Via Admin Dashboard

1. **Login**: http://localhost:3000/admin/login
   - Username: `admin`
   - Password: `admin`

2. **Navigate** to Blog or Gallery tabs
3. **Add/Edit/Delete** content easily

### Via API (Using Postman/Insomnia)

**Headers Required:**
```
x-admin-username: admin
x-admin-password: admin
Content-Type: application/json
```

**Create Blog Example:**
```bash
POST http://localhost:5000/api/blog
Headers: 
  x-admin-username: admin
  x-admin-password: admin
Body:
{
  "title": "My New Blog Post",
  "excerpt": "Short description here",
  "content": "Full blog content in markdown...",
  "category": "Web Development",
  "tags": ["Next.js", "React"],
  "readTime": 5,
  "featured": true
}
```

**Create Gallery Item Example:**
```bash
POST http://localhost:5000/api/gallery
Headers:
  x-admin-username: admin
  x-admin-password: admin
Body:
{
  "title": "Website Redesign",
  "description": "Complete website redesign project",
  "category": "Web Design",
  "images": [
    {
      "url": "https://example.com/image1.jpg",
      "caption": "Homepage Design",
      "order": 1
    }
  ],
  "tags": ["Web", "Design", "Modern"],
  "featured": true
}
```

## 🎯 Customization

### Change Blog Categories

Edit `backend/models/Blog.js`:
```javascript
category: {
  type: String,
  enum: ['Your', 'Custom', 'Categories'],
}
```

### Change Gallery Categories

Edit `backend/models/Gallery.js`:
```javascript
category: {
  type: String,
  enum: ['Your', 'Custom', 'Categories'],
}
```

### Customize Appearance

**Blog Component** (`frontend/components/Blog.js`):
- Change number of posts shown (line 23)
- Modify card design
- Change colors

**Gallery Component** (`frontend/components/Gallery.js`):
- Change grid columns
- Adjust image sizes
- Customize lightbox

## 📝 Writing Blog Posts

### Markdown Support

Blog content supports basic markdown:

```markdown
# Heading 1
## Heading 2
### Heading 3

**Bold text**
*Italic text*

- Bullet point
- Another point

1. Numbered list
2. Second item

[Link text](https://example.com)

`code inline`

\`\`\`javascript
// Code block
const hello = 'world';
\`\`\`
```

### SEO Tips

1. **Use descriptive titles** (50-60 characters)
2. **Write compelling excerpts** (150-160 characters)
3. **Add relevant tags** (3-5 tags per post)
4. **Choose appropriate category**
5. **Set realistic read time**

## 🖼️ Gallery Best Practices

### Image Guidelines

1. **Size**: Optimize images (max 800KB each)
2. **Dimensions**: 800x600px minimum
3. **Format**: JPEG or PNG
4. **Quality**: Balance quality vs file size

### Using External Images

You can use:
- **Unsplash**: https://unsplash.com/
- **Pexels**: https://pexels.com/
- **Your own hosted images**

## 🚀 Deployment Notes

### Environment Variables

No additional env vars needed! Uses existing:
- `MONGODB_URI` (backend)
- `NEXT_PUBLIC_API_URL` (frontend)

### Production Checklist

- [ ] Seed real blog content
- [ ] Add real gallery images
- [ ] Test all API endpoints
- [ ] Verify images load properly
- [ ] Check responsive design
- [ ] Test lightbox functionality
- [ ] Verify admin CRUD operations

## 📱 Responsive Design

### Mobile
- Single column layout
- Touch-friendly cards
- Optimized images

### Tablet
- 2-column grid
- Larger touch targets

### Desktop
- 3-column grid (Blog & Gallery)
- Hover effects
- Larger images

## 🎨 Design Features

### Blog Cards
- ✅ Category badges
- ✅ Read time indicator
- ✅ Featured flag
- ✅ Tags display
- ✅ Hover effects
- ✅ Date formatting

### Gallery Items
- ✅ Image hover zoom
- ✅ Lightbox viewer
- ✅ Category badges
- ✅ Featured flag
- ✅ Smooth transitions

## 🐛 Troubleshooting

### Blog Not Showing

**Check:**
1. Backend is running
2. MongoDB is connected
3. Seed script was run
4. Blog data exists in database

**Debug:**
```bash
# Check MongoDB
mongosh
use portfolio
db.blogs.find()
```

### Gallery Not Showing

**Check:**
1. Image URLs are accessible
2. Gallery data in database
3. No CORS issues with images

**Debug:**
```bash
# Check MongoDB
mongosh
use portfolio
db.galleries.find()
```

### Images Not Loading

**Solutions:**
1. Use HTTPS URLs
2. Check CORS headers
3. Verify image URLs are valid
4. Use placeholder if image fails

## 📊 Features Summary

### Blog
- ✅ 5 sample posts
- ✅ Categories & tags
- ✅ Featured posts
- ✅ Read time
- ✅ View counter
- ✅ SEO-friendly slugs
- ✅ Published/Draft status
- ✅ Markdown support

### Gallery
- ✅ 5 sample items
- ✅ Multiple images per item
- ✅ Categories
- ✅ Lightbox viewer
- ✅ Featured items
- ✅ Image captions
- ✅ Order control
- ✅ Tags

## 🎯 Next Steps

1. **Customize Content**
   - Replace sample blogs with your posts
   - Add your own gallery images
   - Update categories to match your work

2. **Extend Functionality**
   - Add comments system
   - Implement search
   - Add social sharing
   - Create pagination

3. **Enhance Design**
   - Custom card layouts
   - Advanced animations
   - Image lazy loading
   - Filter/Sort options

## 📚 Additional Resources

- **Markdown Guide**: https://www.markdownguide.org/
- **Unsplash API**: https://unsplash.com/developers
- **Image Optimization**: https://tinypng.com/

---

**Your portfolio now has Blog and Gallery! 🎉**

- Seed data: `node seedBlogGallery.js`
- View at: http://localhost:3000
- Manage at: http://localhost:3000/admin/login

Enjoy your new features! 🚀

