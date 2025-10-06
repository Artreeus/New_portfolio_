'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import { FiGithub, FiExternalLink, FiArrowLeft } from 'react-icons/fi'
import Link from 'next/link'

export default function ProjectDetail() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      fetchProject()
    }
  }, [params.id])

  const fetchProject = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/projects/${params.id}`
      )
      setProject(response.data.data)
    } catch (error) {
      console.error('Error fetching project:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-bg dark:bg-dark-bg">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link
            href="/"
            className="text-primary hover:underline flex items-center gap-2 justify-center"
          >
            <FiArrowLeft /> Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-20">
      <div className="container-custom">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:underline mb-8"
        >
          <FiArrowLeft /> Back to Projects
        </Link>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {project.title}
            </h1>
            
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-lg hover:border-primary transition-colors"
                >
                  <FiGithub className="text-xl" />
                  <span>View Code</span>
                </a>
              )}
              
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:scale-105 transition-transform"
                >
                  <FiExternalLink className="text-xl" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Image */}
          <div className="mb-8 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 aspect-video flex items-center justify-center">
            <div className="text-9xl text-primary/30">
              {project.title[0]}
            </div>
          </div>

          {/* Description */}
          <div className="bg-light-card dark:bg-dark-card p-8 rounded-2xl border border-light-border dark:border-dark-border">
            <h2 className="text-2xl font-bold mb-4">About This Project</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              {project.description}
            </p>
            
            {project.longDescription && (
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.longDescription}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

