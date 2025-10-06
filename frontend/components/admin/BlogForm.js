'use client'

import { useState, useEffect } from 'react'
import { FiX, FiUpload, FiImage } from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'
import { CldUploadWidget } from 'next-cloudinary'

export default function BlogForm({ blog, onClose, authHeaders }) {
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: 'Your Name',
    category: 'Technology',
    tags: '',
    imageUrl: '',
    published: true,
    featured: false,
    readTime: 5
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (blog) {
      setFormData({
        title: blog.title || '',
        excerpt: blog.excerpt || '',
        content: blog.content || '',
        author: blog.author || 'Your Name',
        category: blog.category || 'Technology',
        tags: blog.tags ? blog.tags.join(', ') : '',
        imageUrl: blog.imageUrl || '',
        published: blog.published !== undefined ? blog.published : true,
        featured: blog.featured || false,
        readTime: blog.readTime || 5
      })
    }
  }, [blog])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const dataToSend = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      }

      if (blog) {
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${blog._id}`,
          dataToSend,
          { headers: authHeaders }
        )
        toast.success('Blog updated successfully!')
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/blog`,
          dataToSend,
          { headers: authHeaders }
        )
        toast.success('Blog created successfully!')
      }
      
      onClose()
    } catch (error) {
      console.error('Error saving blog:', error)
      toast.error(error.response?.data?.message || 'Failed to save blog')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = (result) => {
    if (result.event === 'success') {
      setFormData({ ...formData, imageUrl: result.info.secure_url })
      toast.success('Image uploaded successfully!')
    }
  }

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-2xl p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {blog ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-lg transition-colors"
        >
          <FiX className="text-2xl text-gray-900 dark:text-white" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
            placeholder="Enter blog title"
          />
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Excerpt * (Short description, max 200 characters)
          </label>
          <textarea
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            required
            maxLength={200}
            rows={2}
            className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white resize-none"
            placeholder="Brief description of the blog post"
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.excerpt.length}/200 characters
          </p>
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Content * (Markdown supported)
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            required
            rows={12}
            className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white resize-none font-mono text-sm"
            placeholder="Write your blog content here..."
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Featured Image
          </label>
          <div className="flex items-center gap-4">
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'}
              onSuccess={handleImageUpload}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <FiUpload /> Upload Image
                </button>
              )}
            </CldUploadWidget>
            {formData.imageUrl && (
              <div className="flex items-center gap-2">
                <img
                  src={formData.imageUrl}
                  alt="Preview"
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, imageUrl: '' })}
                  className="text-red-500 hover:text-red-600"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Two columns for smaller fields */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Author */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Author
            </label>
            <input
              type="text"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
            >
              <option value="Technology">Technology</option>
              <option value="Web Development">Web Development</option>
              <option value="Tutorial">Tutorial</option>
              <option value="Career">Career</option>
              <option value="Personal">Personal</option>
            </select>
          </div>

          {/* Read Time */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Read Time (minutes)
            </label>
            <input
              type="number"
              value={formData.readTime}
              onChange={(e) => setFormData({ ...formData, readTime: parseInt(e.target.value) })}
              min="1"
              className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
              placeholder="Next.js, React, JavaScript"
            />
          </div>
        </div>

        {/* Checkboxes */}
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              className="w-5 h-5 text-primary"
            />
            <span className="text-gray-900 dark:text-white">Published</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="w-5 h-5 text-primary"
            />
            <span className="text-gray-900 dark:text-white">Featured</span>
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4 border-t border-light-border dark:border-dark-border">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : blog ? 'Update Blog' : 'Create Blog'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg font-semibold hover:border-primary transition-colors text-gray-900 dark:text-white"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

