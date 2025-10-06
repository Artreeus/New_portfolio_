'use client'

import { useState, useEffect } from 'react'
import { FiX } from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'

export default function ProjectForm({ project, onClose, getAuthHeaders }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDescription: '',
    techStack: '',
    githubUrl: '',
    liveUrl: '',
    imageUrl: '',
    featured: false,
    order: 0
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        description: project.description || '',
        longDescription: project.longDescription || '',
        techStack: project.techStack?.join(', ') || '',
        githubUrl: project.githubUrl || '',
        liveUrl: project.liveUrl || '',
        imageUrl: project.imageUrl || '',
        featured: project.featured || false,
        order: project.order || 0
      })
    }
  }, [project])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)

    // Convert techStack string to array
    const dataToSubmit = {
      ...formData,
      techStack: formData.techStack
        .split(',')
        .map(tech => tech.trim())
        .filter(tech => tech !== ''),
      order: parseInt(formData.order) || 0
    }

    try {
      if (project) {
        // Update existing project
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${project._id}`,
          dataToSubmit,
          { headers: getAuthHeaders() }
        )
        toast.success('Project updated successfully!')
      } else {
        // Create new project
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/projects`,
          dataToSubmit,
          { headers: getAuthHeaders() }
        )
        toast.success('Project created successfully!')
      }
      onClose()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save project')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border w-full max-w-3xl my-8">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-2xl font-bold">
            {project ? 'Edit Project' : 'Add New Project'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-light-bg dark:hover:bg-dark-bg rounded-lg transition-colors"
          >
            <FiX className="text-2xl" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Project Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="E-Commerce Platform"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Short Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="2"
              className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="A brief description of your project (1-2 sentences)"
            />
          </div>

          {/* Long Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Detailed Description
            </label>
            <textarea
              name="longDescription"
              value={formData.longDescription}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="A detailed description with features, technologies used, and your role (optional)"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Tech Stack <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="techStack"
              value={formData.techStack}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="React, Node.js, MongoDB, Tailwind CSS (comma-separated)"
            />
            <p className="text-sm text-gray-500 mt-1">
              Separate technologies with commas
            </p>
          </div>

          {/* URLs Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* GitHub URL */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="https://github.com/..."
              />
            </div>

            {/* Live URL */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Live Demo URL
              </label>
              <input
                type="url"
                name="liveUrl"
                value={formData.liveUrl}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="https://your-project.com"
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              placeholder="https://example.com/image.jpg (optional)"
            />
          </div>

          {/* Settings Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Order */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Display Order
              </label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="0"
                min="0"
              />
              <p className="text-sm text-gray-500 mt-1">
                Lower numbers appear first
              </p>
            </div>

            {/* Featured */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Featured Project
              </label>
              <div className="flex items-center h-12">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-gray-300 dark:bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                  <span className="ml-3 text-sm font-medium">
                    {formData.featured ? 'Yes' : 'No'}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg font-semibold hover:border-primary transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Saving...
                </span>
              ) : (
                project ? 'Update Project' : 'Create Project'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

