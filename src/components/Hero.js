import React from 'react';
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-primary-100 to-primary-50 opacity-90" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent-50/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container-max section-padding relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="mb-6 animate-slide-up">
            <span className="text-accent-50 font-medium text-lg">Hello, I'm</span>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up gradient-text" style={{ animationDelay: '0.2s' }}>
            BAKOMEJE N NOEL
          </h1>

          {/* Title */}
          <h2 className="text-2xl md:text-4xl text-gray-300 mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Full Stack Developer
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.6s' }}>
            Passionate about creating exceptional digital experiences through clean code, 
            innovative solutions, and cutting-edge technologies. Specializing in React, 
            Node.js, and modern web development.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-primary bg-gradient-to-r from-accent-50 to-accent-100 text-white hover:from-accent-100 hover:to-accent-200"
            >
              Get In Touch
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="btn-secondary glass-effect hover:bg-white/10"
            >
              View Projects
            </button>
            <a
              href="/resume.pdf"
              download
              className="btn-secondary glass-effect hover:bg-white/10 inline-flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16 animate-slide-up" style={{ animationDelay: '1s' }}>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-effect flex items-center justify-center text-gray-300 hover:text-accent-50 hover:bg-accent-50/10 transition-all duration-300 hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass-effect flex items-center justify-center text-gray-300 hover:text-accent-50 hover:bg-accent-50/10 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:bakomeje.noel@example.com"
              className="w-12 h-12 rounded-full glass-effect flex items-center justify-center text-gray-300 hover:text-accent-50 hover:bg-accent-50/10 transition-all duration-300 hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="animate-bounce">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-400 hover:text-accent-50 transition-colors duration-200"
            >
              <ArrowDown size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
