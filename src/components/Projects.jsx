import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'KOMBAT (Turn-Based Game)',
      description:
        'Strategy Parser & Evaluator (Core System) — decision-making engine for interpreting, parsing, and executing minion strategies.',
      tech: ['Java', 'Recursive Descent Parsing', 'OOP Architecture', 'Expression Tree'],
      highlights: [
        'Designed grammar rules for commands, expressions, loops, and conditions',
        'Implemented custom parsing engine supporting if/else, while, and block statements',
        'Built syntax validation & error handling to prevent invalid strategies',
        'Implemented variable assignment + arithmetic/boolean expression evaluation',
      ],
      year: '2024',
      github: null,
      live: null,
    },
    {
      title: 'Full-Stack Web Application',
      description:
        'Laravel + Database Architecture — built a comprehensive web app with authentication, profile management, and product CRUD.',
      tech: ['Laravel (Blade)', 'MySQL', 'ER/EER Modeling', 'Docker', 'WSL (Ubuntu)'],
      highlights: [
        'Designed complex ER/EER diagrams with subtype specialization & integrity constraints',
        'Mapped models to relational schemas and performed normalization for SQL efficiency',
        'Managed database seeding for realistic data and resolved multi-user conflicts',
        'Configured dev environment with Docker on WSL and debugged port/networking issues',
      ],
      year: '2025',
      github: null,
      live: null,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Projects
          </h2>
          <div className="w-16 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-gray-300 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 group-hover:bg-gray-900 group-hover:text-white transition-colors duration-300">
                  <Folder size={24} />
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-900 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-900 transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {project.title}
              </h3>
              {project.year && (
                <p className="text-xs text-gray-500 font-mono mb-3">{project.year}</p>
              )}
              <p className="text-gray-600 text-sm mb-6 flex-grow">
                {project.description}
              </p>

              {project.highlights && (
                <ul className="mb-6 space-y-2 text-sm text-gray-600">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-gray-300">-</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs text-gray-500 font-mono"
                  >
                    {tech}
                    {i < project.tech.length - 1 && <span className="ml-2">•</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
