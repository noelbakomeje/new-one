import React from 'react';
import { Code, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices"
    },
    {
      icon: <Database size={24} />,
      title: "Full Stack",
      description: "End-to-end development from frontend to backend and database design"
    },
    {
      icon: <Globe size={24} />,
      title: "Responsive Design",
      description: "Creating beautiful, responsive interfaces that work on all devices"
    },
    {
      icon: <Smartphone size={24} />,
      title: "Performance",
      description: "Optimizing applications for speed, SEO, and user experience"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-50 to-accent-100 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Content */}
          <div className="space-y-6">
            <div className="glass-effect rounded-xl p-8 hover-lift">
              <h3 className="text-2xl font-semibold mb-4 text-accent-50">
                Passionate Full Stack Developer
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                I'm a dedicated software developer with over 5 years of experience building 
                web applications that solve real-world problems. My journey in tech started 
                with a curiosity about how things work on the internet, and has evolved into 
                a career focused on creating exceptional digital experiences.
              </p>
              <p className="text-gray-300 leading-relaxed">
                I specialize in modern JavaScript frameworks, particularly React and Node.js, 
                and have a strong foundation in database design, API development, and cloud 
                deployment. I'm passionate about staying current with emerging technologies 
                and best practices in software development.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">50+</div>
                <div className="text-gray-400 text-sm">Projects Completed</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">5+</div>
                <div className="text-gray-400 text-sm">Years Experience</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">30+</div>
                <div className="text-gray-400 text-sm">Happy Clients</div>
              </div>
              <div className="glass-effect rounded-lg p-4 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">15+</div>
                <div className="text-gray-400 text-sm">Technologies</div>
              </div>
            </div>
          </div>

          {/* Professional Photo */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-8 hover-lift overflow-hidden">
              <div className="aspect-square relative rounded-xl overflow-hidden group">
                <img
                  src="/noel.png"
                  alt="BAKOMEJE N NOEL - Professional Photo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-50/80 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-accent-50 to-accent-100 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                  Full Stack Developer
                </div>
                
                {/* Bottom info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary-50/90 to-transparent">
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-white mb-1">BAKOMEJE N NOEL</h4>
                    <p className="text-gray-200 text-sm">Passionate Developer & Problem Solver</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="glass-effect rounded-xl p-6 text-center hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-accent-50/20 to-accent-100/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-accent-50">
                  {highlight.icon}
                </div>
              </div>
              <h4 className="text-lg font-semibold mb-2 text-accent-50">
                {highlight.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
