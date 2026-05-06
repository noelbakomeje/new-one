import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 90, icon: "⚛️" },
        { name: "JavaScript", level: 95, icon: "🟨" },
        { name: "TypeScript", level: 85, icon: "🔷" },
        { name: "HTML5", level: 95, icon: "📄" },
        { name: "CSS3", level: 90, icon: "🎨" },
        { name: "TailwindCSS", level: 88, icon: "🌊" }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express.js", level: 85, icon: "🚂" },
        { name: "Python", level: 80, icon: "🐍" },
        { name: "Java", level: 75, icon: "☕" },
        { name: "REST APIs", level: 92, icon: "🔌" },
        { name: "GraphQL", level: 78, icon: "📊" }
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MySQL", level: 85, icon: "🗄️" },
        { name: "PostgreSQL", level: 88, icon: "🐘" },
        { name: "MongoDB", level: 82, icon: "🍃" },
        { name: "Redis", level: 75, icon: "⚡" },
        { name: "Firebase", level: 80, icon: "🔥" }
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 90, icon: "📦" },
        { name: "Docker", level: 78, icon: "🐳" },
        { name: "AWS", level: 82, icon: "☁️" },
        { name: "CI/CD", level: 80, icon: "🔄" },
        { name: "Figma", level: 85, icon: "🎨" },
        { name: "VS Code", level: 95, icon: "💻" }
      ]
    }
  ];

  const getSkillColor = (level) => {
    if (level >= 90) return 'from-accent-50 to-accent-100';
    if (level >= 80) return 'from-green-500 to-green-600';
    if (level >= 70) return 'from-yellow-500 to-yellow-600';
    return 'from-gray-500 to-gray-600';
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-50 to-accent-100 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and the technologies I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="glass-effect rounded-xl p-6 hover-lift"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-semibold mb-6 text-accent-50 text-center">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xl group-hover:scale-110 transition-transform duration-200">
                          {skill.icon}
                        </span>
                        <span className="text-gray-300 font-medium text-sm">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-gray-400 text-xs font-medium">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="w-full bg-primary-200/30 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${getSkillColor(skill.level)} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional skills section */}
        <div className="mt-16 text-center">
          <div className="glass-effect rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-6 text-accent-50">
              Always Learning & Growing
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Next.js", "Vue.js", "Svelte", "GraphQL", "WebSockets",
                "Kubernetes", "Terraform", "Machine Learning", "Blockchain",
                "Web3", "Rust", "Go", "Swift", "Kotlin"
              ].map((tech, index) => (
                <span
                  key={index}
                  className="tech-badge"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
