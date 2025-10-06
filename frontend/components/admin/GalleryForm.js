'use client'

import { useState, useEffect } from 'react'
import { FiX, FiUpload, FiTrash2 } from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'
import { CldUploadWidget } from 'next-cloudinary'

export default function GalleryForm({ item, onClose, authHeaders }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Design',
    images: [],
    tags: '',
    featured: false,
    order: 0
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (item) {
      setFormData({
        title: item.title || '',
        description: item.description || '',
        category: item.category || 'Web Design',
        images: item.images || [],
        tags: item.tags ? item.tags.join(', ') : '',
        featured: item.featured || false,
        order: item.order || 0
      })
    }
  }, [item])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (formData.images.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    setLoading(true)

    try {
      const dataToSend = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      }

      if (item) {
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_URL}/api/gallery/${item._id}`,
          dataToSend,
          { headers: authHeaders }
        )
        toast.success('Gallery item updated successfully!')
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/gallery`,
          dataToSend,
          { headers: authHeaders }
        )
        toast.success('Gallery item created successfully!')
      }
      
      onClose()
    } catch (error) {
      console.error('Error saving gallery item:', error)
      toast.error(error.response?.data?.message || 'Failed to save gallery item')
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = (result) => {
    if (result.event === 'success') {
      const newImage = {
        url: result.info.secure_url,
        caption: '',
        order: formData.images.length
      }
      setFormData({
        ...formData,
        images: [...formData.images, newImage]
      })
      toast.success('Image uploaded successfully!')
    }
  }

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index)
    setFormData({ ...formData, images: newImages })
  }

  const updateImageCaption = (index, caption) => {
    const newImages = [...formData.images]
    newImages[index].caption = caption
    setFormData({ ...formData, images: newImages })
  }

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-2xl p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {item ? 'Edit Gallery Item' : 'Create New Gallery Item'}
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
            placeholder="Enter gallery item title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Description *
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white resize-none"
            placeholder="Describe this gallery item"
          />
        </div>

        {/* Images Upload */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
            Images * (Upload multiple images)
          </label>
          
          <CldUploadWidget
            uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'ml_default'}
            onSuccess={handleImageUpload}
          >
            {({ open }) => (
              <button
                type="button"
                onClick={() => open()}
                className="px-6 py-3 bg-primary text-white rounded-lg hover:scale-105 transition-transform flex items-center gap-2 mb-4"
              >
                <FiUpload /> Upload Images
              </button>
            )}
          </CldUploadWidget>

          {/* Images Grid */}
          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {formData.images.map((image, index) => (
                <div
                  key={index}
                  className="relative group bg-light-bg dark:bg-dark-bg rounded-lg overflow-hidden border border-light-border dark:border-dark-border"
                >
                  <img
                    src={image.url}
                    alt={`Image ${index + 1}`}
                    className="w-full h-40 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <FiTrash2 />
                  </button>
                  <div className="p-2">
                    <input
                      type="text"
                      value={image.caption}
                      onChange={(e) => updateImageCaption(index, e.target.value)}
                      placeholder="Image caption (optional)"
                      className="w-full px-2 py-1 text-sm rounded bg-white dark:bg-dark-card border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-6">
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
              <option value="Web Design">Web Design</option>
              <option value="UI/UX">UI/UX</option>
              <option value="Mobile App">Mobile App</option>
              <option value="Branding">Branding</option>
              <option value="Photography">Photography</option>
              <option value="Other">Other</option>
            </select>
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
              placeholder="UI, Design, Modern"
            />
          </div>

          {/* Order */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900 dark:text-white">
              Display Order
            </label>
            <input
              type="number"
              value={formData.order}
              onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
              className="w-full px-4 py-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:border-primary outline-none text-gray-900 dark:text-white"
            />
          </div>

          {/* Featured Checkbox */}
          <div className="flex items-center">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-5 h-5 text-primary"
              />
              <span className="text-gray-900 dark:text-white font-semibold">Featured</span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4 border-t border-light-border dark:border-dark-border">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : item ? 'Update Gallery Item' : 'Create Gallery Item'}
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

