'use client'

import Image from 'next/image'

export default function About() {

  return (
    <section
      id="about"
      className="section-padding bg-light-bg dark:bg-dark-bg"
    >
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-3xl rotate-6 opacity-20" />
              <div className="relative rounded-3xl overflow-hidden border-4 border-primary/30 dark:border-primary/50">
                <Image
                  src="/profile.jpg"
                  alt="Profile"
                  width={500}
                  height={500}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <p className="text-lg text-gray-800 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate Full Stack Developer with 5+ years of experience building
              scalable web applications. I specialize in creating seamless user experiences
              using cutting-edge technologies.
            </p>
            
            <p className="text-lg text-gray-800 dark:text-gray-300 mb-8 leading-relaxed">
              My expertise spans across frontend frameworks like React and Next.js,
              backend technologies including Node.js and Express, and databases like
              MongoDB and PostgreSQL. I'm committed to writing clean, maintainable code
              and staying updated with the latest industry trends.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  50+
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Projects Completed
                </div>
              </div>

              <div className="text-center p-4 bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  5+
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Years Experience
                </div>
              </div>

              <div className="text-center p-4 bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  30+
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Happy Clients
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

