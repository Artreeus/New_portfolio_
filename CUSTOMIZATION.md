# Customization Guide

Make this portfolio truly yours! This guide covers all customization options.

## 🎨 Quick Start Customization

### 1. Personal Information

#### Update Hero Section
File: `frontend/components/Hero.js`

```javascript
// Line 48-50: Change your name
<h1>
  Hi, I'm <span className="gradient-text">John Doe</span>
</h1>

// Line 54-58: Update title and tagline
<h2>Full Stack Web Developer</h2>

<p>
  Your custom tagline here...
</p>
```

#### Update About Section
File: `frontend/components/About.js`

```javascript
// Line 67-77: Update bio
<p>
  Your custom bio paragraph 1...
</p>

<p>
  Your custom bio paragraph 2...
</p>

// Line 82-107: Update statistics
<div className="counter" data-target="50">0</div>+ Projects
<div className="counter" data-target="5">0</div>+ Years
<div className="counter" data-target="30">0</div>+ Clients
```

#### Update Footer
File: `frontend/components/Footer.js`

```javascript
// Line 11-30: Update social links
const socialLinks = [
  {
    name: 'GitHub',
    icon: FiGithub,
    url: 'https://github.com/yourhandle',
  },
  // ... add more
]

// Line 67: Update copyright
© {currentYear} <span>Your Name</span>
```

### 2. Visual Identity

#### Colors & Theme
File: `frontend/tailwind.config.js`

```javascript
colors: {
  primary: {
    DEFAULT: '#00d4ff', // Main accent color
    dark: '#00a3cc',
  },
  secondary: {
    DEFAULT: '#ff0080', // Secondary accent
    dark: '#cc0066',
  },
  // Add custom colors
  brand: {
    blue: '#3b82f6',
    purple: '#8b5cf6',
  },
}
```

Popular color schemes:

**Blue & Purple**
```javascript
primary: { DEFAULT: '#3b82f6', dark: '#2563eb' }
secondary: { DEFAULT: '#8b5cf6', dark: '#7c3aed' }
```

**Green & Teal**
```javascript
primary: { DEFAULT: '#10b981', dark: '#059669' }
secondary: { DEFAULT: '#14b8a6', dark: '#0d9488' }
```

**Orange & Pink**
```javascript
primary: { DEFAULT: '#f97316', dark: '#ea580c' }
secondary: { DEFAULT: '#ec4899', dark: '#db2777' }
```

#### Fonts
File: `frontend/app/layout.js`

```javascript
// Change font
import { Inter, Poppins, Roboto } from 'next/font/google'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
})

// Apply in body
<body className={poppins.className}>
```

### 3. Content Updates

#### Skills Section
File: `frontend/components/Skills.js`

```javascript
// Line 19-57: Update skills
const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      // Add your skills
      { name: 'Vue.js', icon: SiVuedotjs, color: '#4FC08D' },
    ],
  },
  // Add more categories
  {
    title: 'Design',
    skills: [
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'Adobe XD', icon: SiAdobexd, color: '#FF61F6' },
    ],
  },
]
```

#### Experience & Timeline
File: `frontend/components/Experience.js`

```javascript
// Line 12-45: Update experiences
const experiences = [
  {
    type: 'work', // or 'education'
    title: 'Your Job Title',
    company: 'Company Name',
    period: '2022 - Present',
    description: 'What you did...',
  },
  // Add more experiences
]
```

#### Projects
Option 1: Edit seed data
File: `backend/seed.js`

```javascript
const sampleProjects = [
  {
    title: 'Your Project Name',
    description: 'Short description',
    longDescription: 'Detailed description',
    techStack: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/you/project',
    liveUrl: 'https://project.com',
    featured: true,
    order: 1
  },
  // Add more projects
]
```

Then run:
```bash
cd backend
node seed.js
```

Option 2: Add directly to MongoDB
```bash
# Using MongoDB Compass or CLI
```

### 4. Images & Assets

#### Profile Photo
1. Add your photo to `frontend/public/profile.jpg`
2. Recommended: 500x500px, optimized JPG/PNG
3. Use square aspect ratio

#### CV/Resume
1. Add your CV to `frontend/public/cv.pdf`
2. Update download filename in `frontend/components/Hero.js`:

```javascript
const downloadCV = () => {
  const link = document.createElement('a')
  link.href = '/cv.pdf'
  link.download = 'John-Doe-CV.pdf' // Your name
  link.click()
}
```

#### Favicon & Meta Images
Add these to `frontend/public/`:
- `favicon.ico` (32x32px)
- `og-image.jpg` (1200x630px for social sharing)
- `apple-touch-icon.png` (180x180px for iOS)

Update `frontend/app/layout.js`:
```javascript
export const metadata = {
  title: 'Your Name - Your Title',
  description: 'Your custom description',
  // ... update other meta tags
}
```

## 🎯 Advanced Customization

### 1. Add New Sections

Create new component: `frontend/components/Testimonials.js`

```javascript
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    // Add GSAP animations
  }, [])

  return (
    <section ref={sectionRef} id="testimonials" className="section-padding">
      {/* Your content */}
    </section>
  )
}
```

Add to `frontend/app/page.js`:
```javascript
import Testimonials from '@/components/Testimonials'

// Add in JSX
<Testimonials />
```

### 2. Modify Animations

#### Change Animation Speed
File: `frontend/components/Hero.js`

```javascript
// Line 18-32: Adjust durations
tl.from(titleRef.current, {
  y: 100,
  opacity: 0,
  duration: 1.5, // Change from 1 to 1.5
  delay: 0.5, // Change delay
})
```

#### Disable Animations
Remove or comment out GSAP code in components.

#### Custom Animation
```javascript
useEffect(() => {
  gsap.from(elementRef.current, {
    scrollTrigger: {
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true, // Smooth scrubbing
      markers: true, // Show markers (dev only)
    },
    x: -100,
    rotation: 45,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
}, [])
```

### 3. Modify Layout

#### Change Section Order
File: `frontend/app/page.js`

```javascript
return (
  <>
    <Hero />
    <Projects /> {/* Move up */}
    <Skills />
    <About /> {/* Move down */}
    <Experience />
    <Contact />
    <Footer />
    <ScrollToTop />
  </>
)
```

#### Grid Layout
Change project grid:
File: `frontend/components/Projects.js`

```javascript
// Line 81: Adjust grid columns
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
// Change from 3 to 4 columns
```

#### Container Width
File: `frontend/app/globals.css`

```css
/* Line 82-84: Adjust max width */
.container-custom {
  @apply max-w-6xl mx-auto px-4 sm:px-6 lg:px-8;
  /* Change from max-w-7xl to max-w-6xl */
}
```

### 4. Add Features

#### Blog Section
1. Create `frontend/components/Blog.js`
2. Add blog posts to database
3. Create API endpoint in backend
4. Add to homepage

#### Newsletter Signup
File: `frontend/components/Newsletter.js`

```javascript
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

export default function Newsletter() {
  const { register, handleSubmit } = useForm()

  const onSubmit = async (data) => {
    // Send to your email service
    console.log(data)
  }

  return (
    <section className="section-padding bg-gradient-to-r from-primary to-secondary">
      <div className="container-custom text-center text-white">
        <h2 className="text-4xl font-bold mb-4">
          Subscribe to Newsletter
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto">
          <input
            {...register('email')}
            type="email"
            placeholder="Your email"
            className="w-full px-4 py-3 rounded-lg text-gray-900"
          />
          <button className="mt-4 px-8 py-3 bg-white text-primary rounded-lg">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
```

#### Analytics
Install Google Analytics:

```bash
npm install @next/third-parties
```

File: `frontend/app/layout.js`

```javascript
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

## 🎨 Styling Tips

### 1. Custom Gradients

```css
/* In globals.css */
.gradient-custom {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.gradient-text-custom {
  background: linear-gradient(to right, #f32170, #ff6b08, #cf23cf, #eedd44);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### 2. Glassmorphism

```javascript
// Add to any component
className="bg-white/10 backdrop-blur-lg border border-white/20"
```

### 3. Custom Shadows

```javascript
// tailwind.config.js
extend: {
  boxShadow: {
    'neon': '0 0 20px rgba(0, 212, 255, 0.5)',
    'neon-lg': '0 0 40px rgba(0, 212, 255, 0.8)',
  }
}
```

## 📝 Content Writing Tips

### Hero Section
- Keep it concise (1-2 lines)
- Focus on what you do
- Use action words

Good: "Full Stack Developer building modern web experiences"
Bad: "I am a developer who likes to code websites"

### About Section
- Tell your story
- Highlight unique skills
- Show personality
- Keep it professional

### Project Descriptions
- Start with the problem
- Explain your solution
- Highlight technologies
- Include results/impact

## 🔧 Technical Customizations

### API Modifications

Add new endpoint:
File: `backend/routes/newsletter.js`

```javascript
const express = require('express')
const router = express.Router()

router.post('/', async (req, res) => {
  // Handle newsletter signup
})

module.exports = router
```

Update `backend/server.js`:
```javascript
const newsletterRoutes = require('./routes/newsletter')
app.use('/api/newsletter', newsletterRoutes)
```

### Database Schema

Add new model:
File: `backend/models/Newsletter.js`

```javascript
const mongoose = require('mongoose')

const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  subscribedAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('Newsletter', newsletterSchema)
```

## 🎓 Learning Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)

## 💡 Design Inspiration

- [Awwwards](https://www.awwwards.com/)
- [Dribbble](https://dribbble.com/)
- [Behance](https://www.behance.net/)
- [CodePen](https://codepen.io/)

---

Need help? Check [README.md](README.md) or open an issue!

