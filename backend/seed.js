const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with payment integration, product management, and user authentication.',
    longDescription: 'Built a comprehensive e-commerce solution featuring real-time inventory management, secure payment processing via Stripe, advanced search and filtering, shopping cart functionality, order tracking, and an admin dashboard for managing products and orders.',
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    githubUrl: 'https://github.com/yourusername/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.vercel.app',
    featured: true,
    order: 1
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team features.',
    longDescription: 'Developed a project management tool with drag-and-drop task boards, real-time collaboration using Socket.io, team workspaces, task assignments, deadline tracking, and activity notifications.',
    techStack: ['React', 'Express.js', 'Socket.io', 'PostgreSQL', 'Redux'],
    githubUrl: 'https://github.com/yourusername/task-manager',
    liveUrl: 'https://taskmanager-demo.vercel.app',
    featured: true,
    order: 2
  },
  {
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for tracking social media metrics across multiple platforms.',
    longDescription: 'Created a comprehensive analytics platform that aggregates data from Twitter, Instagram, and Facebook APIs. Features include real-time metric tracking, interactive charts, export functionality, and scheduled reporting.',
    techStack: ['Next.js', 'TypeScript', 'Chart.js', 'REST APIs', 'Tailwind CSS'],
    githubUrl: 'https://github.com/yourusername/social-dashboard',
    liveUrl: 'https://social-dashboard-demo.vercel.app',
    featured: true,
    order: 3
  },
  {
    title: 'Weather Forecast App',
    description: 'Real-time weather application with location-based forecasts and interactive maps.',
    longDescription: 'Built a weather application using OpenWeatherMap API with features including current weather, 7-day forecasts, interactive maps, location search, weather alerts, and favorites management.',
    techStack: ['React', 'OpenWeatherMap API', 'Mapbox', 'CSS Modules'],
    githubUrl: 'https://github.com/yourusername/weather-app',
    liveUrl: 'https://weather-demo.vercel.app',
    featured: false,
    order: 4
  },
  {
    title: 'Blog Platform',
    description: 'A modern blogging platform with markdown support and comment system.',
    longDescription: 'Developed a full-stack blog with markdown editor, syntax highlighting, category management, tag filtering, comment system, user profiles, and SEO optimization.',
    techStack: ['Next.js', 'MongoDB', 'NextAuth.js', 'Markdown', 'Tailwind CSS'],
    githubUrl: 'https://github.com/yourusername/blog-platform',
    liveUrl: 'https://blog-demo.vercel.app',
    featured: false,
    order: 5
  },
  {
    title: 'AI Chat Application',
    description: 'Real-time chat application with AI-powered features and smart replies.',
    longDescription: 'Created a modern chat application featuring real-time messaging, AI-powered smart replies using OpenAI API, message reactions, file sharing, and group conversations.',
    techStack: ['Next.js', 'Socket.io', 'OpenAI API', 'MongoDB', 'Node.js'],
    githubUrl: 'https://github.com/yourusername/ai-chat',
    liveUrl: 'https://aichat-demo.vercel.app',
    featured: true,
    order: 6
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing projects
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing projects');

    // Insert sample projects
    await Project.insertMany(sampleProjects);
    console.log('✅ Inserted sample projects');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

