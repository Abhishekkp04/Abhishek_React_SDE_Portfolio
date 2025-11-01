import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import aboutImage from '../assets/IMG_20251020_003020_417.webp';
import { Code2, Database, Globe, Laptop } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { icon: Code2, name: 'Full Stack Development', color: 'from-blue-500 to-cyan-500' },
    { icon: Database, name: 'Database Design', color: 'from-cyan-500 to-blue-400' },
    { icon: Globe, name: 'Web Technologies', color: 'from-blue-400 to-cyan-600' },
    { icon: Laptop, name: 'Problem Solving', color: 'from-cyan-600 to-blue-500' }
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-30"></div>
            <img
              src={aboutImage}
              alt="About"
              className="relative rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-white space-y-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-blue-100 leading-relaxed"
            >
              I'm a passionate Software Development Engineer with expertise in building
              modern, scalable web applications. With a strong foundation in full-stack
              development, I specialize in creating efficient solutions that solve real-world problems.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-blue-100 leading-relaxed"
            >
              My journey in software development has equipped me with a diverse skill set
              spanning frontend frameworks, backend technologies, and cloud services. I'm
              constantly learning and adapting to new technologies to deliver cutting-edge solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-2 gap-4 mt-8"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                  animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.8 + index * 0.15,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 5,
                    boxShadow: "0 20px 40px rgba(34, 211, 238, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-4 rounded-xl bg-gradient-to-br ${skill.color} bg-opacity-10 backdrop-blur-sm border border-cyan-500/20 cursor-pointer`}
                >
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                      delay: index * 0.5
                    }}
                  >
                    <skill.icon className="w-8 h-8 mb-2 text-cyan-400" />
                  </motion.div>
                  <p className="font-semibold">{skill.name}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
