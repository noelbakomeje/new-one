import React from 'react';
import { Calendar, MapPin, Award, GraduationCap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      type: 'work',
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      period: 'Jan 2022 - Present',
      description: [
        'Lead development of microservices architecture serving 1M+ users',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Mentored junior developers and conducted code reviews',
        'Optimized database queries improving performance by 40%'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'Docker']
    },
    {
      id: 2,
      type: 'work',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'New York, NY',
      period: 'Jun 2020 - Dec 2021',
      description: [
        'Developed and maintained 10+ client projects using React and Node.js',
        'Collaborated with UX team to implement responsive designs',
        'Integrated third-party APIs and payment gateways',
        'Participated in agile development process and daily standups'
      ],
      technologies: ['React', 'Express.js', 'MongoDB', 'Stripe', 'Git']
    },
    {
      id: 3,
      type: 'education',
      title: 'Bachelor of Science in Computer Science',
      company: 'University of Technology',
      location: 'Boston, MA',
      period: 'Sep 2016 - May 2020',
      description: [
        'GPA: 3.8/4.0',
        'Dean\'s List for 6 semesters',
        'President of Computer Science Club',
        'Completed senior project on Machine Learning applications'
      ],
      technologies: ['Algorithms', 'Data Structures', 'Machine Learning', 'Software Engineering']
    },
    {
      id: 4,
      type: 'work',
      title: 'Frontend Developer Intern',
      company: 'StartUp Hub',
      location: 'Austin, TX',
      period: 'Jun 2019 - Aug 2019',
      description: [
        'Developed responsive web components using React and TypeScript',
        'Assisted in migration from legacy codebase to modern framework',
        'Participated in code reviews and team meetings',
        'Created documentation for new features and APIs'
      ],
      technologies: ['React', 'TypeScript', 'Sass', 'Jest', 'Agile']
    },
    {
      id: 5,
      type: 'certification',
      title: 'AWS Certified Solutions Architect',
      company: 'Amazon Web Services',
      location: 'Online',
      period: '2021',
      description: [
        'Validated expertise in designing distributed systems on AWS',
        'Knowledge of security best practices and cost optimization',
        'Experience with AWS services including EC2, S3, RDS, Lambda'
      ],
      technologies: ['AWS', 'Cloud Architecture', 'DevOps', 'Security']
    }
  ];

  const getIcon = (type) => {
    switch (type) {
      case 'work':
        return <Award size={20} className="text-accent-50" />;
      case 'education':
        return <GraduationCap size={20} className="text-accent-50" />;
      case 'certification':
        return <Award size={20} className="text-accent-50" />;
      default:
        return <Award size={20} className="text-accent-50" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'work':
        return 'from-accent-50 to-accent-100';
      case 'education':
        return 'from-green-500 to-green-600';
      case 'certification':
        return 'from-purple-500 to-purple-600';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">Experience & Education</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-50 to-accent-100 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My professional journey, educational background, and certifications
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-50 to-accent-100 transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary-50 border-4 border-accent-50 rounded-full transform -translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'
                }`}>
                  <div className="glass-effect rounded-xl p-6 hover-lift group">
                    {/* Header */}
                    <div className={`flex items-center mb-4 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getTypeColor(exp.type)} flex items-center justify-center mr-3 ${
                        index % 2 === 0 ? 'md:order-2 md:ml-3' : ''
                      }`}>
                        {getIcon(exp.type)}
                      </div>
                      <div className={index % 2 === 0 ? 'md:order-1' : ''}>
                        <h3 className="text-xl font-semibold text-accent-50 group-hover:text-accent-100 transition-colors duration-300">
                          {exp.title}
                        </h3>
                        <p className="text-gray-400 font-medium">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className={`flex flex-wrap gap-4 mb-4 text-sm text-gray-400 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className={`space-y-2 mb-4 ${
                      index % 2 === 0 ? 'md:text-right' : ''
                    }`}>
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-300 text-sm leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}>
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="tech-badge text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="glass-effect rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold mb-4 text-accent-50">
              Interested in working together?
            </h3>
            <p className="text-gray-400 mb-6">
              I'm always open to discussing new opportunities and exciting projects.
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="btn-primary bg-gradient-to-r from-accent-50 to-accent-100 text-white hover:from-accent-100 hover:to-accent-200"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
