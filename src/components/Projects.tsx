import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: 'ShopHub - E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, shopping cart, payment integration, and admin dashboard.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com/Abhishekkp04/ShobHub_FullStack.git',
      demo: 'https://drive.google.com/file/d/118ASXNgBniwcmWv4QZwBMQVF1fmuuP9Y/view?usp=drive_link'
    },
    {
      title: 'Trip Management Application',
      description: 'Built a scalable trip management application using React java and springboot for efficient trip planning.',
      technologies: ['React', 'Java', 'Spring Boot', 'Database design'],
      github: 'https://github.com/Abhishekkp04',
      demo: 'https://drive.google.com/file/d/1aYY9PNrwEeC23YQdDqrzkxPFPX_eBOpp/view?usp=drive_link'
    },
    {
      title: 'Task Management System',
      description: 'Collaborative project management tool with drag-and-drop functionality, team collaboration features, and real-time updates using modern web technologies.',
      technologies: ['JavaScript', 'React', 'HTML', 'CSS'],
      github: 'https://github.com/Abhishekkp04/Task_Manager_React.git',
      demo: 'https://task-manager-react-bay.vercel.app/'
    },
    {
      title: 'Fake News Detection using Machine Learning',
      description: 'Detecting fake news using Python AI-ML libraries and Passive Aggressive Algorithm.',
      technologies: ['numPy', 'Python', 'Pandas', 'Machine Learning'],
      github: 'https://github.com/Abhishekkp04/fake_news_detection_machine_learning',
      demo: 'https://drive.google.com/file/d/1uXo32yyvR6ttL-BWhy7GtnP8rnFl2I-B/view?usp=drive_link'
    }
  ];

  return (
    <section id="projects" ref={ref} className="py-20 bg-gradient-to-br from-blue-950 via-slate-900 to-blue-950">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Featured <span className="text-cyan-400">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-slate-800/50 to-blue-900/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-blue-200 mb-4 leading-relaxed">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm border border-cyan-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-300 text-white"
                >
                  <Github size={18} />
                  <span>Code</span>
                </a>
                <a
                  href={project.demo}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg transition-colors duration-300 text-white"
                >
                  <ExternalLink size={18} />
                  <span>Demo</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
