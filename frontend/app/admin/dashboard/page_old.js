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
  FiImage
} from 'react-icons/fi'
import axios from 'axios'
import toast from 'react-hot-toast'
import ProjectForm from '@/components/admin/ProjectForm'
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
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold">
                Admin <span className="gradient-text">Dashboard</span>
              </h1>
              <div className="hidden md:flex gap-2">
                <button
                  onClick={() => setActiveTab('projects')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'projects'
                      ? 'bg-primary text-white'
                      : 'bg-light-bg dark:bg-dark-bg hover:bg-primary/10'
                  }`}
                >
                  <FiFolder className="inline mr-2" />
                  Projects
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'messages'
                      ? 'bg-primary text-white'
                      : 'bg-light-bg dark:bg-dark-bg hover:bg-primary/10'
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
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <a
                href="/"
                target="_blank"
                className="px-4 py-2 bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg hover:border-primary transition-colors"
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

      {/* Mobile Tabs */}
      <div className="md:hidden bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border">
        <div className="container-custom">
          <div className="flex gap-2 py-2">
            <button
              onClick={() => setActiveTab('projects')}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'projects'
                  ? 'bg-primary text-white'
                  : 'bg-light-bg dark:bg-dark-bg'
              }`}
            >
              <FiFolder className="inline mr-2" />
              Projects
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'messages'
                  ? 'bg-primary text-white'
                  : 'bg-light-bg dark:bg-dark-bg'
              }`}
            >
              <FiMail className="inline mr-2" />
              Messages
              {messages.filter(m => !m.read).length > 0 && (
                <span className="ml-1 px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                  {messages.filter(m => !m.read).length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container-custom py-8">
        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Projects ({projects.length})
              </h2>
              <button
                onClick={() => {
                  setEditingProject(null)
                  setShowProjectForm(true)
                }}
                className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:scale-105 transition-transform flex items-center gap-2"
              >
                <FiPlus />
                Add Project
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12 bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
                <FiFolder className="text-6xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No projects yet</p>
                <button
                  onClick={() => setShowProjectForm(true)}
                  className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark"
                >
                  Add Your First Project
                </button>
              </div>
            ) : (
              <div className="grid gap-6">
                {projects.map((project) => (
                  <div
                    key={project._id}
                    className="bg-light-card dark:bg-dark-card p-6 rounded-2xl border border-light-border dark:border-dark-border hover:border-primary transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {project.techStack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-4 text-sm">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline flex items-center gap-1"
                            >
                              <FiGithub /> GitHub
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:underline flex items-center gap-1"
                            >
                              <FiExternalLink /> Live Demo
                            </a>
                          )}
                          {project.featured && (
                            <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-semibold">
                              Featured
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditProject(project)}
                          className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                          title="Edit"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project._id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Messages Tab */}
        {activeTab === 'messages' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Messages ({messages.length})
            </h2>

            {loading ? (
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-12 bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border">
                <FiMail className="text-6xl text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No messages yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message._id}
                    className={`p-6 rounded-2xl border ${
                      message.read
                        ? 'bg-light-card dark:bg-dark-card border-light-border dark:border-dark-border opacity-75'
                        : 'bg-light-bg dark:bg-dark-bg border-primary'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{message.name}</h3>
                        <a
                          href={`mailto:${message.email}`}
                          className="text-primary hover:underline"
                        >
                          {message.email}
                        </a>
                      </div>
                      <div className="flex gap-2">
                        {!message.read && (
                          <button
                            onClick={() => handleMarkAsRead(message._id)}
                            className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                            title="Mark as read"
                          >
                            <FiCheck />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMessage(message._id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {message.message}
                    </p>
                    
                    <p className="text-sm text-gray-500">
                      {new Date(message.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Project Form Modal */}
      {showProjectForm && (
        <ProjectForm
          project={editingProject}
          onClose={handleProjectFormClose}
          getAuthHeaders={getAuthHeaders}
        />
      )}
    </div>
  )
}

