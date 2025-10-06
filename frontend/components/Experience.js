'use client'

import { FiBriefcase, FiAward } from 'react-icons/fi'

const experiences = [
  {
    type: 'work',
    title: 'Senior Full Stack Developer',
    company: 'Tech Company Inc.',
    period: '2022 - Present',
    description: 'Leading development of enterprise-level web applications using React, Next.js, and Node.js. Mentoring junior developers and implementing best practices.',
  },
  {
    type: 'work',
    title: 'Full Stack Developer',
    company: 'Digital Agency',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple client projects. Worked with modern tech stack including React, Express, and MongoDB.',
  },
  {
    type: 'education',
    title: 'Bachelor of Computer Science',
    company: 'University Name',
    period: '2016 - 2020',
    description: 'Graduated with honors. Specialized in software engineering and web development.',
  },
  {
    type: 'work',
    title: 'Junior Developer',
    company: 'Startup Co.',
    period: '2019 - 2020',
    description: 'Started career building responsive websites and learning full stack development.',
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding bg-light-card dark:bg-dark-card"
    >
      <div className="container-custom">
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white"
        >
          Experience & <span className="gradient-text">Education</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-8 md:pl-16 pb-12 last:pb-0"
            >
              {/* Timeline Line */}
              {idx !== experiences.length - 1 && (
                <div className="absolute left-4 md:left-8 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary" />
              )}

              {/* Timeline Dot */}
              <div className="absolute left-0 md:left-4 top-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                {exp.type === 'work' ? (
                  <FiBriefcase className="text-white text-sm" />
                ) : (
                  <FiAward className="text-white text-sm" />
                )}
              </div>

              {/* Content */}
              <div className="bg-light-bg dark:bg-dark-bg p-6 rounded-xl border border-light-border dark:border-dark-border hover:border-primary dark:hover:border-primary transition-all duration-300 hover-lift">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                  <span className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full">
                    {exp.period}
                  </span>
                </div>
                
                <p className="text-primary font-semibold mb-3">{exp.company}</p>
                
                <p className="text-gray-800 dark:text-gray-300 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

