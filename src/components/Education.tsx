import { motion } from "framer-motion";
import { useInView } from 'framer-motion';
import { useRef } from 'react';
// Example education data


const educationData = [
  {
    institution: "APJ Abdul Kalam Technological University",
    degree: "B.Tech in Computer Science",
    period: "2020 - 2024",
    details: "Grade: First Class | Relevant Coursework: Data Structures, Web Development"
  },
  {
    institution: "Jawahar Navodaya Vidyalaya Malappuram",
    degree: "12th Grade (PCM)",
    period: "2017 - 2019",
    details: "Percentage: 92.2%"
  },
  {
    institution: "Jawahar Navodaya Vidyalaya Malappuram",
    degree: "10th Grade",
    period: "2016 - 2017",
    details: "CGPA: 9.4"
  }
];

// Timeline animation
const item = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 }
};



function EducationTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="education"
      ref={ref}
      className="py-14 bg-gradient-to-br from-[#0a2342] via-[#1b2e63] to-[#151A33] min-h-[600px]"
    >
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          My <span className="text-cyan-400">Education</span>
        </motion.h2>
      </div>
      <div className="container mx-auto px-6">
        <ol className="relative border-l-2 border-cyan-400 mx-auto max-w-2xl">
          {educationData.map((edu, idx) => (
          <motion.li
            key={idx}
            variants={item}
            className="mb-10 ml-8"
          >
            <span className="absolute flex items-center justify-center w-7 h-7 bg-cyan-600 ring-4 ring-cyan-200 -left-4 rounded-full shadow-lg">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10"/></svg>
            </span>
            <div className="bg-[#172554] p-5 rounded-lg shadow transition hover:shadow-cyan-300/30">
              <h3 className="text-lg font-semibold text-cyan-200">{edu.institution}</h3>
              <span className="text-sm text-cyan-400 font-medium">{edu.degree}</span>
              <div className="text-xs text-cyan-400 mb-1">{edu.period}</div>
              <p className="text-gray-200">{edu.details}</p>
            </div>
          </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default EducationTimeline;

