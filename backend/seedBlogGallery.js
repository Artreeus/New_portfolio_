const mongoose = require('mongoose');
const Blog = require('./models/Blog');
const Gallery = require('./models/Gallery');
require('dotenv').config();

const sampleBlogs = [
  {
    title: 'Getting Started with Next.js 15',
    excerpt: 'A comprehensive guide to building modern web applications with the latest version of Next.js.',
    content: `# Getting Started with Next.js 15

Next.js 15 brings incredible new features that make building React applications easier than ever. In this post, we'll explore the new App Router, Server Components, and more.

## Key Features

1. **App Router**: The new routing system that makes navigation smoother
2. **Server Components**: Improved performance with server-side rendering
3. **Streaming**: Better loading experiences for users

## Conclusion

Next.js 15 is a game-changer for React developers. Start building today!`,
    author: 'Your Name',
    category: 'Web Development',
    tags: ['Next.js', 'React', 'JavaScript'],
    readTime: 5,
    featured: true,
    published: true
  },
  {
    title: 'Mastering Tailwind CSS',
    excerpt: 'Learn how to build beautiful, responsive designs quickly with Tailwind CSS utility classes.',
    content: `# Mastering Tailwind CSS

Tailwind CSS has revolutionized how we write CSS. Let's dive into creating beautiful designs with utility-first CSS.

## Why Tailwind?

- **Rapid Development**: Build faster with utility classes
- **Consistency**: Maintain design systems easily
- **Customization**: Fully configurable to your needs

## Best Practices

Always use the configuration file to customize your design tokens and keep your styles consistent across projects.`,
    author: 'Your Name',
    category: 'Web Development',
    tags: ['CSS', 'Tailwind', 'Design'],
    readTime: 4,
    featured: true,
    published: true
  },
  {
    title: 'Building RESTful APIs with Node.js',
    excerpt: 'Complete guide to creating scalable backend APIs using Node.js and Express.',
    content: `# Building RESTful APIs with Node.js

Node.js and Express make it easy to build powerful backend APIs. Here's everything you need to know.

## Setting Up

Start by installing Express and setting up your basic server structure.

## Best Practices

1. Use middleware effectively
2. Implement proper error handling
3. Secure your endpoints
4. Document your API

Happy coding!`,
    author: 'Your Name',
    category: 'Technology',
    tags: ['Node.js', 'API', 'Backend'],
    readTime: 8,
    featured: false,
    published: true
  },
  {
    title: 'MongoDB Tips and Tricks',
    excerpt: 'Optimize your database queries and improve performance with these MongoDB best practices.',
    content: `# MongoDB Tips and Tricks

MongoDB is a powerful NoSQL database. Let's explore some tips to make your database operations more efficient.

## Indexing

Proper indexing is crucial for query performance. Always index fields you frequently query.

## Aggregation Pipeline

The aggregation pipeline is your friend for complex data transformations.

## Conclusion

Master these techniques and your MongoDB skills will level up significantly!`,
    author: 'Your Name',
    category: 'Technology',
    tags: ['MongoDB', 'Database', 'NoSQL'],
    readTime: 6,
    featured: false,
    published: true
  },
  {
    title: 'My Journey to Full Stack Development',
    excerpt: 'Personal story of learning web development from scratch to becoming a full stack developer.',
    content: `# My Journey to Full Stack Development

When I started learning to code, I had no idea where it would take me. Here's my story.

## The Beginning

I started with HTML and CSS, building simple websites. Everything was new and exciting.

## Learning Backend

Discovering Node.js opened up a whole new world. Building APIs and working with databases was challenging but rewarding.

## Where I Am Today

Now I can build complete applications from start to finish. The journey continues!`,
    author: 'Your Name',
    category: 'Career',
    tags: ['Career', 'Learning', 'Personal'],
    readTime: 7,
    featured: true,
    published: true
  }
];

const sampleGallery = [
  {
    title: 'E-Commerce Platform Design',
    description: 'Modern e-commerce interface with clean design and intuitive user experience',
    category: 'Web Design',
    tags: ['UI', 'E-commerce', 'Modern'],
    images: [
      { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800', caption: 'Dashboard View', order: 1 },
      { url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800', caption: 'Product Page', order: 2 }
    ],
    featured: true,
    order: 1
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure and user-friendly mobile banking application design',
    category: 'Mobile App',
    tags: ['Mobile', 'Finance', 'App'],
    images: [
      { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800', caption: 'Home Screen', order: 1 },
      { url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800', caption: 'Transaction View', order: 2 }
    ],
    featured: true,
    order: 2
  },
  {
    title: 'Brand Identity Package',
    description: 'Complete branding solution including logo, colors, and typography',
    category: 'Branding',
    tags: ['Logo', 'Brand', 'Identity'],
    images: [
      { url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800', caption: 'Logo Design', order: 1 },
      { url: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800', caption: 'Brand Guide', order: 2 }
    ],
    featured: false,
    order: 3
  },
  {
    title: 'Portfolio Website Redesign',
    description: 'Modern portfolio website with smooth animations and clean aesthetics',
    category: 'Web Design',
    tags: ['Portfolio', 'Modern', 'Minimalist'],
    images: [
      { url: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800', caption: 'Landing Page', order: 1 },
      { url: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800', caption: 'Projects Section', order: 2 }
    ],
    featured: true,
    order: 4
  },
  {
    title: 'Dashboard UI Kit',
    description: 'Comprehensive UI kit for building modern dashboards and admin panels',
    category: 'UI/UX',
    tags: ['Dashboard', 'UI Kit', 'Components'],
    images: [
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', caption: 'Components', order: 1 },
      { url: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800', caption: 'Analytics View', order: 2 }
    ],
    featured: false,
    order: 5
  }
];

async function seedBlogAndGallery() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Blog.deleteMany({});
    await Gallery.deleteMany({});
    console.log('🗑️  Cleared existing blog and gallery data');

    // Insert sample data
    await Blog.insertMany(sampleBlogs);
    await Gallery.insertMany(sampleGallery);
    
    console.log('✅ Inserted sample blogs');
    console.log('✅ Inserted sample gallery items');
    console.log('🎉 Blog and Gallery seeded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedBlogAndGallery();

