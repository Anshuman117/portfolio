import React from 'react';
import { ExternalLink, Github, MessageCircle, Users, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Chatty',
      subtitle: 'Real-time Chat Application',
      description: 'A modern, real-time chat application built with React.js featuring instant messaging, user authentication, and a sleek, responsive interface. Supports multiple chat rooms, emoji reactions, and file sharing capabilities.',
      image: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React.js', 'Socket.io', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      features: [
        { icon: MessageCircle, text: 'Real-time messaging' },
        { icon: Users, text: 'Multiple chat rooms' },
        { icon: Zap, text: 'Instant notifications' }
      ],
      githubUrl: '#',
      liveUrl: '#',
      featured: true
    },
    {
      title: 'Portfolio Website',
      subtitle: 'Personal Showcase',
      description: 'A responsive portfolio website showcasing my projects, skills, and experience. Built with modern web technologies and optimized for performance and accessibility.',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      features: [
        { icon: Zap, text: 'Lightning fast' },
        { icon: Users, text: 'Responsive design' },
        { icon: MessageCircle, text: 'Interactive UI' }
      ],
      githubUrl: '#',
      liveUrl: '#',
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Project Image */}
              <div className={`relative group ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-teal-500 text-white text-sm font-medium rounded-full">
                        Featured
                      </span>
                    </div>
                  )}

                  {/* Overlay with links */}
                  <div className="absolute inset-0 bg-slate-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a
                      href={project.githubUrl}
                      className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-200"
                      aria-label="View on GitHub"
                    >
                      <Github size={24} />
                    </a>
                    <a
                      href={project.liveUrl}
                      className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-colors duration-200"
                      aria-label="View live project"
                    >
                      <ExternalLink size={24} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-lg text-purple-400 mb-4">{project.subtitle}</p>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {project.features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <div key={feature.text} className="flex items-center space-x-3">
                        <Icon className="text-purple-400" size={20} />
                        <span className="text-gray-300">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-white font-semibold mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-700/50 text-gray-300 text-sm rounded-full border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <a
                    href={project.githubUrl}
                    className="inline-flex items-center px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition-colors duration-200"
                  >
                    <Github className="mr-2" size={20} />
                    View Code
                  </a>
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-teal-600 text-white rounded-lg hover:from-purple-700 hover:to-teal-700 transition-all duration-200"
                  >
                    <ExternalLink className="mr-2" size={20} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;