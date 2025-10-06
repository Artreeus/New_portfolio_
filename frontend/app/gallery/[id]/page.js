'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { FiArrowLeft, FiX } from 'react-icons/fi'
import axios from 'axios'
import Link from 'next/link'

export default function GalleryDetailPage() {
  const params = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    if (params.id) {
      fetchGalleryItem()
    }
  }, [params.id])

  const fetchGalleryItem = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/gallery/${params.id}`
      )
      setItem(response.data.data)
      if (response.data.data.images && response.data.data.images.length > 0) {
        setSelectedImage(response.data.data.images[0])
      }
    } catch (error) {
      console.error('Error fetching gallery item:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Gallery Item Not Found</h1>
          <Link href="/#gallery" className="text-primary hover:underline">
            Back to Gallery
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
            href="/#gallery"
            className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
          >
            <FiArrowLeft /> Back to Gallery
          </Link>

          {/* Category Badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold">
              {item.category}
            </span>
            {item.featured && (
              <span className="px-4 py-2 bg-secondary text-white rounded-full text-sm font-semibold">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white max-w-4xl">
            {item.title}
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl">
            {item.description}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Main Image */}
          {selectedImage && (
            <div className="mb-8">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.caption || item.title}
                  className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setSelectedImage(selectedImage)}
                />
              </div>
              {selectedImage.caption && (
                <p className="text-center text-gray-700 dark:text-gray-300 mt-4 italic">
                  {selectedImage.caption}
                </p>
              )}
            </div>
          )}

          {/* Thumbnail Grid */}
          {item.images && item.images.length > 1 && (
            <div className="mb-12">
              <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                All Images ({item.images.length})
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {item.images.map((image, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedImage(image)}
                    className={`relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all hover:scale-105 ${
                      selectedImage?.url === image.url
                        ? 'border-primary'
                        : 'border-light-border dark:border-dark-border'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.caption || `Image ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="mb-12">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Tags
              </h3>
              <div className="flex flex-wrap gap-3">
                {item.tags.map((tag, idx) => (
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

          {/* Back Button */}
          <div className="text-center">
            <Link
              href="/#gallery"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-semibold hover:scale-105 transition-transform"
            >
              <FiArrowLeft />
              Back to Gallery
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => {}}
        >
          <button
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage(null)
            }}
            className="absolute top-4 right-4 text-white text-4xl hover:text-primary transition-colors z-10"
          >
            <FiX />
          </button>
          <div className="relative max-w-7xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="w-full h-auto rounded-lg max-h-[90vh] object-contain"
            />
            {selectedImage.caption && (
              <p className="text-white text-center mt-4 text-lg">{selectedImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

