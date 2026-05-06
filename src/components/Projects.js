import React, { useState } from 'react';
import { Github, ExternalLink, Filter } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with user authentication, payment processing, inventory management, and admin dashboard. Built with modern technologies for optimal performance.",
      image: "🛒",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop functionality, team collaboration features, and comprehensive project tracking.",
      image: "📋",
      tech: ["React", "TypeScript", "PostgreSQL", "Socket.io", "TailwindCSS"],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A responsive weather dashboard with location-based forecasts, interactive maps, historical data visualization, and severe weather alerts.",
      image: "🌤️",
      tech: ["React", "API Integration", "Chart.js", "Geolocation"],
      category: "frontend",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    },
    {
      id: 4,
      title: "Blog CMS",
      description: "A content management system for bloggers with markdown support, SEO optimization, comment system, and analytics dashboard.",
      image: "📝",
      tech: ["Next.js", "Node.js", "MySQL", "Prisma", "MDX"],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    },
    {
      id: 5,
      title: "Social Media Analytics",
      description: "An analytics tool for social media managers to track engagement, analyze trends, schedule posts, and generate comprehensive reports.",
      image: "📊",
      tech: ["React", "Python", "FastAPI", "PostgreSQL", "Redis"],
      category: "fullstack",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: true
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website with smooth animations, dark mode, contact form, and optimized performance.",
      image: "🎨",
      tech: ["React", "TailwindCSS", "Framer Motion", "EmailJS"],
      category: "frontend",
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'featured', label: 'Featured' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    return project.category === activeFilter;
  });

  return (
    <section id="projects" className="py-20 relative">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-50 to-accent-100 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A selection of my recent work and personal projects that showcase my skills and experience
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-accent-50 to-accent-100 text-white'
                  : 'glass-effect text-gray-300 hover:bg-white/10'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="glass-effect rounded-xl overflow-hidden hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project image/icon */}
              <div className="h-48 bg-gradient-to-br from-accent-50/10 to-accent-100/10 flex items-center justify-center relative overflow-hidden">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </div>
                {project.featured && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-accent-50 to-accent-100 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Featured
                  </div>
                )}
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-accent-50 group-hover:text-accent-100 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="tech-badge text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-400 hover:text-accent-50 transition-colors duration-200 group"
                  >
                    <Github size={18} className="group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-400 hover:text-accent-50 transition-colors duration-200 group"
                  >
                    <ExternalLink size={18} className="group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more projects */}
        <div className="text-center mt-12">
          <button className="btn-secondary glass-effect hover:bg-white/10">
            View All Projects on GitHub
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
