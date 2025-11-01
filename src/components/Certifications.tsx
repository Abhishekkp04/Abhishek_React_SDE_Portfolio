import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const certifications = [
    {
      name: 'IBM AI Developer professsional Certificate',
      issuer: 'Coursera',
      year: '2025',
      description: 'Professional-level certification demonstrating expertise in AI development using IBM technologies.',
      certificateUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/G8XQQMCFU5TB'
    },
    {
      name: 'The Joy of Computing using Python',
      issuer: 'NPTEL Certification (IIT Madras)',
      year: '2023',
      description: 'Certification validating skills in Python computation and programming.',
      certificateUrl: 'https://drive.google.com/file/d/1dnhNMB0ijiRIXbNR4rCwPeh4H6G4phJw/view?usp=drive_link'
    },
    {
      name: 'Amazon Junior SoftWare Developer with GenAI',
      issuer: 'Coursera',
      year: '2025',
      description: 'Professional-level certification from Amazon for Junior Software Developer role with GenAI.',
      certificateUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/G8XQQMCFU5TB'
    },
    {
      name: 'Java and Python Full Stack Development',
      issuer: 'Kodnest',
      year: '2025',
      description: 'Advanced proficiency in Software Engineering with Java Python JavaScript and Databases for Full Stack Development.',
      certificateUrl: 'https://drive.google.com/file/d/1aYY9PNrwEeC23YQdDqrzkxPFPX_eBOpp/view?usp=drive_link'
    }
  ];

  return (
    <section id="certifications" ref={ref} className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          Certifications & <span className="text-cyan-400">Achievements</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-900/40 to-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-white">{cert.name}</h3>
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  </div>
                  <p className="text-cyan-300 font-semibold mb-1">{cert.issuer}</p>
                  <p className="text-blue-300 text-sm mb-2">{cert.year}</p>
                  <p className="text-blue-200 text-sm leading-relaxed mb-3">{cert.description}</p>
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold text-sm transition-colors duration-200"
                  >
                    View Certificate
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
