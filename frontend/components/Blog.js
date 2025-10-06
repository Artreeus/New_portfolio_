'use client'

import { useEffect, useState } from 'react'
import { FiClock, FiCalendar, FiTag, FiArrowRight } from 'react-icons/fi'
import axios from 'axios'
import Link from 'next/link'

export default function Blog() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBlogs()
  }, [])

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/blog`)
      // Show only first 3 blogs on homepage
      setBlogs(response.data.data.slice(0, 3))
    } catch (error) {
      console.error('Error fetching blogs:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="blog"
      className="section-padding bg-light-card dark:bg-dark-card"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Latest <span className="gradient-text">Blog Posts</span>
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">No blog posts yet</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="group bg-light-bg dark:bg-dark-bg rounded-2xl overflow-hidden border border-light-border dark:border-dark-border hover:border-primary dark:hover:border-primary transition-all duration-300 hover-lift"
                >
                  {/* Blog Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl text-primary/30">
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

                    {/* Date & Read More */}
                    <div className="flex items-center justify-between pt-4 border-t border-light-border dark:border-dark-border">
                      <span className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                        <FiCalendar className="text-sm" />
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </span>
                      <Link
                        href={`/blog/${blog.slug || blog._id}`}
                        className="flex items-center gap-1 text-primary hover:underline text-sm font-semibold"
                      >
                        Read More
                        <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:scale-105 transition-transform duration-300"
              >
                View All Posts
                <FiArrowRight />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

