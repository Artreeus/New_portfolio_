'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { FiClock, FiCalendar, FiTag, FiArrowLeft, FiEye } from 'react-icons/fi'
import axios from 'axios'
import Link from 'next/link'

export default function BlogDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [blog, setBlog] = useState(null)
  const [relatedBlogs, setRelatedBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.slug) {
      fetchBlog()
    }
  }, [params.slug])

  const fetchBlog = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${params.slug}`
      )
      setBlog(response.data.data)
      
      // Fetch related blogs
      if (response.data.data?.category) {
        fetchRelatedBlogs(response.data.data.category, response.data.data._id)
      }
    } catch (error) {
      console.error('Error fetching blog:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchRelatedBlogs = async (category, currentBlogId) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog?category=${category}`
      )
      // Filter out current blog and limit to 3
      const filtered = response.data.data
        .filter(b => b._id !== currentBlogId)
        .slice(0, 3)
      setRelatedBlogs(filtered)
    } catch (error) {
      console.error('Error fetching related blogs:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Blog Not Found</h1>
          <Link href="/blog" className="text-primary hover:underline">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
          >
            <FiArrowLeft /> Back to Blog
          </Link>

          {/* Category Badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold">
              {blog.category}
            </span>
            {blog.featured && (
              <span className="px-4 py-2 bg-secondary text-white rounded-full text-sm font-semibold">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white max-w-4xl">
            {blog.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 text-gray-700 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <FiCalendar />
              <span>{new Date(blog.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <FiClock />
              <span>{blog.readTime} min read</span>
            </div>
            <div className="flex items-center gap-2">
              <FiEye />
              <span>{blog.views} views</span>
            </div>
            <div className="flex items-center gap-2">
              <span>By {blog.author}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Excerpt */}
          <div className="bg-light-card dark:bg-dark-card border-l-4 border-primary p-6 rounded-r-lg mb-8">
            <p className="text-lg text-gray-800 dark:text-gray-200 italic">
              {blog.excerpt}
            </p>
          </div>

          {/* Main Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
            <div 
              className="text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap"
              style={{ 
                fontSize: '1.125rem',
                lineHeight: '1.75'
              }}
            >
              {blog.content}
            </div>
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                <FiTag /> Tags
              </h3>
              <div className="flex flex-wrap gap-3">
                {blog.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-full text-gray-700 dark:text-gray-300 hover:border-primary transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="border-t border-b border-light-border dark:border-dark-border py-8 mb-12">
            <div className="text-center">
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Enjoyed this article? Share it with others!
              </p>
              <div className="flex gap-4 justify-center">
                <button className="px-6 py-3 bg-primary text-white rounded-lg hover:scale-105 transition-transform">
                  Share on Twitter
                </button>
                <button className="px-6 py-3 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg hover:border-primary transition-colors text-gray-900 dark:text-white">
                  Copy Link
                </button>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedBlogs.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Related Posts
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    key={relatedBlog._id}
                    href={`/blog/${relatedBlog.slug || relatedBlog._id}`}
                    className="group bg-light-card dark:bg-dark-card rounded-xl overflow-hidden border border-light-border dark:border-dark-border hover:border-primary transition-all hover-lift"
                  >
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-4xl text-primary/30 font-bold">
                      {relatedBlog.title[0]}
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold mb-2 text-gray-900 dark:text-white group-hover:text-primary transition-colors line-clamp-2">
                        {relatedBlog.title}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {relatedBlog.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

