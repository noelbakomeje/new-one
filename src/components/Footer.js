import React from 'react';
import { Github, Linkedin, Mail, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: 'https://github.com',
      label: 'GitHub'
    },
    {
      icon: <Linkedin size={20} />,
      href: 'https://linkedin.com',
      label: 'LinkedIn'
    },
    {
      icon: <Twitter size={20} />,
      href: 'https://twitter.com',
      label: 'Twitter'
    },
    {
      icon: <Mail size={20} />,
      href: 'mailto:bakomeje.noel@example.com',
      label: 'Email'
    }
  ];

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Skills', href: '#skills' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' }
      ]
    },
    {
      title: 'Technologies',
      links: [
        { label: 'React', href: '#' },
        { label: 'Node.js', href: '#' },
        { label: 'TypeScript', href: '#' },
        { label: 'TailwindCSS', href: '#' },
        { label: 'MongoDB', href: '#' },
        { label: 'PostgreSQL', href: '#' }
      ]
    }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-100/50 border-t border-primary-300/30">
      <div className="container-max section-padding">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-accent-50 to-accent-100 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">BN</span>
              </div>
              <span className="font-bold text-xl gradient-text">BAKOMEJE N NOEL</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Full Stack Developer passionate about creating exceptional digital experiences 
              through clean code and innovative solutions.
            </p>
            
            {/* Social links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-gray-300 hover:text-accent-50 hover:bg-accent-50/10 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4 text-accent-50">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-accent-50 transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter or CTA */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent-50">
              Let's Build Something Amazing
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              I'm always open to discussing new projects and opportunities.
            </p>
            <a
              href="#contact"
              className="btn-primary bg-gradient-to-r from-accent-50 to-accent-100 text-white hover:from-accent-100 hover:to-accent-200 text-sm inline-block"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-300/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} BAKOEMEJE N NOEL . All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-accent-50 transition-colors duration-200 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-accent-50 transition-colors duration-200 text-sm"
              >
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-gray-300 hover:text-accent-50 hover:bg-accent-50/10 transition-all duration-300 hover:scale-110"
                aria-label="Scroll to top"
              >
                <ArrowUp size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
