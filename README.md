# Professional Full-Stack Developer Portfolio

A modern, production-ready portfolio website built with Next.js 15, Node.js, Express, and MongoDB. Features smooth GSAP animations, dark mode, and a complete backend API for contact form submissions.

![Portfolio Preview](preview.jpg)

## 🚀 Features

### Frontend
- ⚡ **Next.js 15** - Latest React framework with App Router
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- ✨ **GSAP Animations** - Smooth scroll-triggered animations
- 🎭 **Framer Motion** - Micro-interactions and transitions
- 🌓 **Dark/Light Mode** - Theme toggle with persistent storage
- 📱 **Fully Responsive** - Mobile-first design
- 🎯 **SEO Optimized** - Meta tags and Open Graph support
- ⚡ **Preloader Animation** - Engaging loading experience
- 🖼️ **Image Optimization** - Next.js Image component

### Backend
- 🔧 **Node.js & Express** - RESTful API
- 📧 **Nodemailer** - Email notifications for contact form
- 💾 **MongoDB & Mongoose** - NoSQL database
- 🔐 **Simple Authentication** - Password-protected admin panel
- 🛡️ **Rate Limiting** - API protection
- 🚦 **CORS Enabled** - Secure cross-origin requests

### Sections
1. **Hero** - Eye-catching introduction with animated text
2. **About** - Bio, photo, and animated statistics
3. **Skills** - Tech stack organized by category
4. **Projects** - Dynamic project cards from database
5. **Experience** - Timeline of work and education
6. **Blog** - Latest blog posts with categories, tags, and view counter
7. **Gallery** - Design showcase with image lightbox viewer
8. **Contact** - Form with validation and email integration
9. **Admin Panel** - Manage projects, blog, gallery, and messages

## 📦 Tech Stack

### Frontend
- Next.js 15
- React 18
- Tailwind CSS
- GSAP
- Framer Motion
- React Hook Form
- Axios
- React Hot Toast
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Nodemailer
- CORS
- Express Rate Limit
- Bcrypt.js

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB (local or Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd airbnb
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com

# Admin Password
ADMIN_PASSWORD=admin123

NODE_ENV=development
```

**Note for Gmail**: 
1. Enable 2-factor authentication
2. Generate an App Password: [Google Account Settings](https://myaccount.google.com/apppasswords)
3. Use the App Password in `EMAIL_PASS`

Seed the database with sample projects:
```bash
node seed.js
```

Start the backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🎨 Customization

### 1. Personal Information

Edit the following files:

**Hero Section** (`frontend/components/Hero.js`):
- Change name and title
- Update CV download link

**About Section** (`frontend/components/About.js`):
- Update bio text
- Modify statistics

**Footer** (`frontend/components/Footer.js`):
- Update social media links
- Change copyright name

### 2. Profile Photo

Replace `frontend/public/profile.jpg` with your photo

### 3. CV/Resume

Add your CV as `frontend/public/cv.pdf`

### 4. Projects

You can:
- Edit `backend/seed.js` and re-run `node seed.js`
- Or add projects directly to MongoDB
- Or create an admin interface to manage projects

### 5. Experience & Timeline

Edit the `experiences` array in `frontend/components/Experience.js`

### 6. Skills

Modify the `skillCategories` array in `frontend/components/Skills.js`

### 7. Colors & Theme

Edit `frontend/tailwind.config.js`:
```js
colors: {
  primary: {
    DEFAULT: '#00d4ff', // Change these
    dark: '#00a3cc',
  },
  secondary: {
    DEFAULT: '#ff0080',
    dark: '#cc0066',
  },
}
```

## 🚀 Deployment

### Frontend (Vercel)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Set the root directory to `frontend`
5. Add environment variables:
   - `NEXT_PUBLIC_API_URL` (your backend URL)
   - `NEXT_PUBLIC_SITE_URL` (your Vercel URL)
   - `NEXT_PUBLIC_ADMIN_PASSWORD`
6. Deploy!

### Backend (Render/Railway)

#### Render:
1. Go to [Render](https://render.com)
2. Create a new Web Service
3. Connect your repository
4. Set the root directory to `backend`
5. Build command: `npm install`
6. Start command: `npm start`
7. Add environment variables from `.env`
8. Deploy!

#### Railway:
1. Go to [Railway](https://railway.app)
2. Create a new project
3. Add your repository
4. Set root directory to `backend`
5. Add environment variables
6. Deploy!

### Database (MongoDB Atlas)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in backend environment variables

**After deployment**, update:
- Frontend: `NEXT_PUBLIC_API_URL` to your backend URL
- Backend: Update CORS origin to your Vercel URL in `backend/server.js`

## 📱 Usage

### Viewing the Portfolio
Visit `http://localhost:3000` (development) or your deployed URL

### Admin Dashboard

**Login**: `http://localhost:3000/admin/login`

**Credentials**:
- Username: `admin`
- Password: `admin`

**Features**:
- Full project management (add/edit/delete projects)
- View and manage contact messages
- Mark messages as read
- Real-time dashboard updates
- Responsive design

**Quick Start**: See [ADMIN_QUICKSTART.md](ADMIN_QUICKSTART.md)  
**Full Guide**: See [ADMIN_GUIDE.md](ADMIN_GUIDE.md)  
**Blog & Gallery Guide**: See [BLOG_GALLERY_GUIDE.md](BLOG_GALLERY_GUIDE.md)

### Contact Form
- Users fill out the form
- Email is sent to your configured email
- Submission is saved to MongoDB
- Admin can view all submissions

## 🔧 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `GET /api/projects/featured/list` - Get featured projects
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Blog
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single blog post (by ID or slug)
- `POST /api/blog` - Create blog post (protected)
- `PUT /api/blog/:id` - Update blog post (protected)
- `DELETE /api/blog/:id` - Delete blog post (protected)

### Gallery
- `GET /api/gallery` - Get all gallery items
- `GET /api/gallery/:id` - Get single gallery item
- `POST /api/gallery` - Create gallery item (protected)
- `PUT /api/gallery/:id` - Update gallery item (protected)
- `DELETE /api/gallery/:id` - Delete gallery item (protected)

### Contact
- `POST /api/contact` - Submit contact form

### Admin (requires auth headers)
- `POST /api/admin/login` - Login to admin
- `GET /api/admin/messages` - Get all messages
- `PATCH /api/admin/messages/:id/read` - Mark as read
- `DELETE /api/admin/messages/:id` - Delete message

## 📝 Environment Variables

### Frontend
```env
NEXT_PUBLIC_API_URL=your_backend_url
NEXT_PUBLIC_SITE_URL=your_frontend_url
NEXT_PUBLIC_ADMIN_PASSWORD=your_admin_password
```

### Backend
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
EMAIL_FROM=your_email
EMAIL_TO=your_email
ADMIN_PASSWORD=your_admin_password
NODE_ENV=production
```

## 🎯 Performance Optimizations

- ✅ Image optimization with Next.js Image
- ✅ Code splitting and lazy loading
- ✅ Tailwind CSS purging
- ✅ GSAP performance optimization
- ✅ API rate limiting
- ✅ MongoDB indexing

## 🐛 Common Issues

### Email not sending
- Check Gmail app password
- Enable "Less secure app access" or use App Password
- Verify SMTP settings

### MongoDB connection error
- Check connection string
- Whitelist IP in MongoDB Atlas
- Verify network access settings

### CORS errors
- Update allowed origins in `backend/server.js`
- Check environment variables

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

If you have questions, please open an issue or contact [your-email@example.com]

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

**Built with ❤️ by [Mahamdul Hasan Ratul]**

"# New_portfolio_" 
