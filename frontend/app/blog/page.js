'use client'

import { useEffect, useState } from 'react'
import { FiClock, FiCalendar, FiTag, FiArrowLeft } from 'react-icons/fi'
import axios from 'axios'
import Link from 'next/link'

export default function BlogPage() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    fetchBlogs()
  }, [selectedCategory])

  const fetchBlogs = async () => {
    setLoading(true)
    try {
      const url = selectedCategory === 'all' 
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/blog`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/blog?category=${selectedCategory}`
      
      const response = await axios.get(url)
      setBlogs(response.data.data)
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', 'Technology', 'Web Development', 'Tutorial', 'Career', 'Personal']

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <Link 
            href="/#blog"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
          >
            <FiArrowLeft /> Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            Blog <span className="gradient-text">Posts</span>
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-light-card dark:bg-dark-card text-gray-700 dark:text-gray-300 border border-light-border dark:border-dark-border hover:border-primary'
              }`}
            >
              {category === 'all' ? 'All Posts' : category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">No blog posts found</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link
                key={blog._id}
                href={`/blog/${blog.slug || blog._id}`}
                className="group bg-light-card dark:bg-dark-card rounded-2xl overflow-hidden border border-light-border dark:border-dark-border hover:border-primary dark:hover:border-primary transition-all duration-300 hover-lift"
              >
                {/* Blog Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-6xl text-primary/30 font-bold">
                    {blog.title[0]}
                  </div>
                  {blog.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-secondary text-white text-xs font-semibold rounded-full">
                      Featured
                    </div>
                  )}
                </div>

                {/* Blog Content */}
                <div className="p-6">
                  {/* Category */}
                  <div className="flex items-center gap-3 mb-3 text-sm">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">
                      {blog.category}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <FiClock className="text-sm" />
                      {blog.readTime} min read
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>

                  {/* Tags */}
                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {blog.tags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400"
                        >
                          <FiTag className="text-xs" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Date */}
                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 pt-4 border-t border-light-border dark:border-dark-border">
                    <FiCalendar className="text-sm" />
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

