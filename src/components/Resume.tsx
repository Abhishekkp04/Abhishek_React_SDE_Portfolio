import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, FileText } from 'lucide-react';

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleDownload = () => {
    // Create a temporary anchor element and trigger download
    const link = document.createElement('a');
    link.href = '/Abhishek_KP_ATS_Resume.pdf';
    link.download = 'Abhishek_KP_ATS_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success alert after download
    setTimeout(() => {
      alert('Resume downloaded successfully!');
    }, 100);
  };

  return (
    <section id="resume" ref={ref} className="py-20 bg-gradient-to-br from-blue-950 via-slate-900 to-blue-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Download My <span className="text-cyan-400">Resume</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-slate-800/50 to-blue-900/50 backdrop-blur-sm rounded-2xl p-12 border border-cyan-500/20"
          >
            <div className="mb-6">
              <div className="inline-block p-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full mb-4">
                <FileText className="w-16 h-16 text-white" />
              </div>
            </div>

            <p className="text-blue-200 text-lg mb-8 leading-relaxed">
              Get a comprehensive overview of my skills, experience, and achievements.
              My resume includes detailed information about my technical expertise,
              professional experience, and educational background.
            </p>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-full text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/50"
            >
              <Download className="w-6 h-6" />
              <span>Download Resume</span>
            </button>

            <p className="text-blue-300 text-sm mt-6">
              PDF Format • Last Updated: October 2025
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
