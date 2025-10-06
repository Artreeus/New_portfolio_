'use client'

import { FiGithub, FiLinkedin, FiMail, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'GitHub',
      icon: FiGithub,
      url: 'https://github.com/yourusername',
    },
    {
      name: 'LinkedIn',
      icon: FiLinkedin,
      url: 'https://linkedin.com/in/yourusername',
    },
    {
      name: 'Twitter',
      icon: FiTwitter,
      url: 'https://twitter.com/yourusername',
    },
    {
      name: 'Email',
      icon: FiMail,
      url: 'mailto:your.email@example.com',
    },
  ]

  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border">
      <div className="container-custom py-12">
        <div className="flex flex-col items-center">
          {/* Social Links */}
          <div className="flex gap-6 mb-8">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border flex items-center justify-center hover:border-primary dark:hover:border-primary hover:scale-110 transition-all duration-300"
                aria-label={link.name}
              >
                <link.icon className="text-xl text-gray-600 dark:text-gray-400 hover:text-primary" />
              </a>
            ))}
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap gap-6 mb-8 text-sm justify-center">
            <a href="#home" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Home
            </a>
            <a href="#about" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              About
            </a>
            <a href="#skills" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Skills
            </a>
            <a href="#projects" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#experience" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Experience
            </a>
            <a href="#blog" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Blog
            </a>
            <a href="#gallery" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Gallery
            </a>
            <a href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-800 dark:text-gray-300 text-sm">
              © {currentYear} <span className="gradient-text font-semibold">Your Name</span>. All rights reserved.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">
              Built with Next.js, Node.js & ❤️
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

