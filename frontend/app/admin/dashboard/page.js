'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  FiLogOut, 
  FiFolder, 
  FiMail, 
  FiPlus,
  FiEdit,
  FiTrash2,
  FiCheck,
  FiX,
  FiGithub,
  FiExternalLink,
  FiFileText,
  FiImage,
  FiEye
} from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'
import ProjectForm from '@/components/admin/ProjectForm'
import BlogForm from '@/components/admin/BlogForm'
import GalleryForm from '@/components/admin/GalleryForm'
import ThemeToggle from '@/components/ThemeToggle'

export default function AdminDashboard() {
  const router = useRouter()
  const [authenticated, setAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('projects')
  const [projects, setProjects] = useState([])
  const [messages, setMessages] = useState([])
  const [blogs, setBlogs] = useState([])
  const [gallery, setGallery] = useState([])
  const [loading, setLoading] = useState(true)
  const [showProjectForm, setShowProjectForm] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [showBlogForm, setShowBlogForm] = useState(false)
  const [editingBlog, setEditingBlog] = useState(null)
  const [showGalleryForm, setShowGalleryForm] = useState(false)
  const [editingGallery, setEditingGallery] = useState(null)

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (authenticated) {
      if (activeTab === 'projects') {
        fetchProjects()
      } else if (activeTab === 'messages') {
        fetchMessages()
      } else if (activeTab === 'blog') {
        fetchBlogs()
      } else if (activeTab === 'gallery') {
        fetchGallery()
      }
    }
  }, [authenticated, activeTab])

  const checkAuth = () => {
    const username = localStorage.getItem('adminUsername')
    const password = localStorage.getItem('adminPassword')
    
    if (username === 'admin' && password === 'admin') {
      setAuthenticated(true)
    } else {
      router.push('/admin/login')
    }
  }

  const getAuthHeaders = () => {
    return {
      'x-admin-username': localStorage.getItem('adminUsername'),
      'x-admin-password': localStorage.getItem('adminPassword'),
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminUsername')
    localStorage.removeItem('adminPassword')
    toast.success('Logged out successfully')
    router.push('/admin/login')
  }

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects`
      )
      setProjects(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/messages`,
        { headers: getAuthHeaders() }
      )
      setMessages(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch messages')
    } finally {
      setLoading(false)
    }
  }

  const fetchBlogs = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog`
      )
      setBlogs(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch blogs')
    } finally {
      setLoading(false)
    }
  }

  const fetchGallery = async () => {
    setLoading(true)
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/gallery`
      )
      setGallery(response.data.data)
    } catch (error) {
      toast.error('Failed to fetch gallery')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProject = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${id}`,
        { headers: getAuthHeaders() }
      )
      toast.success('Project deleted successfully')
      fetchProjects()
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const handleEditProject = (project) => {
    setEditingProject(project)
    setShowProjectForm(true)
  }

  const handleProjectFormClose = () => {
    setShowProjectForm(false)
    setEditingProject(null)
    fetchProjects()
  }

  const handleBlogFormClose = () => {
    setShowBlogForm(false)
    setEditingBlog(null)
    fetchBlogs()
  }

  const handleGalleryFormClose = () => {
    setShowGalleryForm(false)
    setEditingGallery(null)
    fetchGallery()
  }

  const handleMarkAsRead = async (id) => {
    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/messages/${id}/read`,
        {},
        { headers: getAuthHeaders() }
      )
      toast.success('Marked as read')
      fetchMessages()
    } catch (error) {
      toast.error('Failed to update message')
    }
  }

  const handleDeleteMessage = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/messages/${id}`,
        { headers: getAuthHeaders() }
      )
      toast.success('Message deleted')
      fetchMessages()
    } catch (error) {
      toast.error('Failed to delete message')
    }
  }

  const handleDeleteBlog = async (id) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/blog/${id}`,
        { headers: getAuthHeaders() }
      )
      toast.success('Blog deleted successfully')
      fetchBlogs()
    } catch (error) {
      toast.error('Failed to delete blog')
    }
  }

  const handleDeleteGallery = async (id) => {
    if (!confirm('Are you sure you want to delete this gallery item?')) return

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/gallery/${id}`,
        { headers: getAuthHeaders() }
      )
      toast.success('Gallery item deleted successfully')
      fetchGallery()
    } catch (error) {
      toast.error('Failed to delete gallery item')
    }
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Admin <span className="gradient-text">Dashboard</span>
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <a
                href="/"
                target="_blank"
                className="px-4 py-2 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg hover:border-primary transition-colors text-gray-900 dark:text-white"
              >
                View Site
              </a>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
              >
                <FiLogOut />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 py-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === 'projects'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-primary/10'
              }`}
            >
              <FiFolder className="inline mr-2" />
              Projects
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === 'blog'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-primary/10'
              }`}
            >
              <FiFileText className="inline mr-2" />
              Blog
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === 'gallery'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-primary/10'
              }`}
            >
              <FiImage className="inline mr-2" />
              Gallery
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeTab === 'messages'
                  ? 'bg-primary text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-primary/10'
              }`}
            >
              <FiMail className="inline mr-2" />
              Messages
              {messages.filter(m => !m.read).length > 0 && (
                <span className="ml-2 px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                  {messages.filter(m => !m.read).length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Manage Projects ({projects.length})
                  </h2>
                  <button
                    onClick={() => setShowProjectForm(true)}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    <FiPlus /> Add Project
                  </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projects.map(project => (
                    <div
                      key={project._id}
                      className="bg-light-card dark:bg-dark-card rounded-lg border border-light-border dark:border-dark-border overflow-hidden hover-lift"
                    >
                      <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20" />
                      <div className="p-4">
                        <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditProject(project)}
                            className="flex-1 px-3 py-2 bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors text-sm"
                          >
                            <FiEdit className="inline mr-1" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProject(project._id)}
                            className="flex-1 px-3 py-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors text-sm"
                          >
                            <FiTrash2 className="inline mr-1" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blog Tab */}
            {activeTab === 'blog' && (
              <div>
                 <div className="flex items-center justify-between mb-6">
                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                     Manage Blog Posts ({blogs.length})
                   </h2>
                   <button
                     onClick={() => {
                       setEditingBlog(null)
                       setShowBlogForm(true)
                     }}
                     className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                   >
                     <FiPlus /> Add Blog Post
                   </button>
                 </div>

                <div className="space-y-4">
                  {blogs.map(blog => (
                    <div
                      key={blog._id}
                      className="bg-light-card dark:bg-dark-card rounded-lg border border-light-border dark:border-dark-border p-6 hover-lift"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {blog.title}
                            </h3>
                            {blog.featured && (
                              <span className="px-2 py-1 bg-secondary text-white text-xs rounded-full">
                                Featured
                              </span>
                            )}
                            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                              {blog.category}
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 mb-3">
                            {blog.excerpt}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <span><FiEye className="inline" /> {blog.views} views</span>
                            <span>{blog.readTime} min read</span>
                            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button
                            onClick={() => window.open(`/blog/${blog.slug || blog._id}`, '_blank')}
                            className="p-2 bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors"
                            title="View"
                          >
                            <FiExternalLink />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(blog._id)}
                            className="p-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <div>
                 <div className="flex items-center justify-between mb-6">
                   <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                     Manage Gallery ({gallery.length})
                   </h2>
                   <button
                     onClick={() => {
                       setEditingGallery(null)
                       setShowGalleryForm(true)
                     }}
                     className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 transition-transform flex items-center gap-2"
                   >
                     <FiPlus /> Add Gallery Item
                   </button>
                 </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gallery.map(item => (
                    <div
                      key={item._id}
                      className="bg-light-card dark:bg-dark-card rounded-lg border border-light-border dark:border-dark-border overflow-hidden hover-lift"
                    >
                      <div className="relative h-48">
                        {item.images && item.images.length > 0 ? (
                          <img
                            src={item.images[0].url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                            <FiImage className="text-6xl text-primary/30" />
                          </div>
                        )}
                        {item.featured && (
                          <div className="absolute top-2 right-2 px-2 py-1 bg-secondary text-white text-xs rounded-full">
                            Featured
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-bold flex-1 text-gray-900 dark:text-white">
                            {item.title}
                          </h3>
                          <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDeleteGallery(item._id)}
                            className="flex-1 px-3 py-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors text-sm"
                          >
                            <FiTrash2 className="inline mr-1" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                  Contact Messages ({messages.length})
                </h2>
                <div className="space-y-4">
                  {messages.map(message => (
                    <div
                      key={message._id}
                      className={`bg-light-card dark:bg-dark-card rounded-lg border p-6 transition-all ${
                        message.read
                          ? 'border-light-border dark:border-dark-border'
                          : 'border-primary bg-primary/5'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                              {message.name}
                            </h3>
                            {!message.read && (
                              <span className="px-2 py-1 bg-primary text-white text-xs rounded-full">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 text-sm mb-1">
                            {message.email}
                          </p>
                          <p className="text-gray-600 dark:text-gray-400 text-xs">
                            {new Date(message.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          {!message.read && (
                            <button
                              onClick={() => handleMarkAsRead(message._id)}
                              className="p-2 bg-primary/10 text-primary rounded hover:bg-primary/20 transition-colors"
                              title="Mark as read"
                            >
                              <FiCheck />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteMessage(message._id)}
                            className="p-2 bg-red-500/10 text-red-500 rounded hover:bg-red-500/20 transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                      <div className="bg-light-bg dark:bg-dark-bg rounded p-4">
                        <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                          {message.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Project Form Modal */}
      {showProjectForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <ProjectForm
              project={editingProject}
              onClose={handleProjectFormClose}
              authHeaders={getAuthHeaders()}
            />
          </div>
        </div>
      )}

      {/* Blog Form Modal */}
      {showBlogForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <BlogForm
              blog={editingBlog}
              onClose={handleBlogFormClose}
              authHeaders={getAuthHeaders()}
            />
          </div>
        </div>
      )}

      {/* Gallery Form Modal */}
      {showGalleryForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <GalleryForm
              item={editingGallery}
              onClose={handleGalleryFormClose}
              authHeaders={getAuthHeaders()}
            />
          </div>
        </div>
      )}
    </div>
  )
}

