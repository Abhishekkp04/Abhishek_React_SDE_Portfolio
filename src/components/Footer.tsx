import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, Heart, Instagram } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Abhishekkp04', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abhishek-k-p-08879a28b/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/abhi_shekk_p_/', label: 'Instagram' },
    { icon: Mail, href: '#contact', label: 'Email' }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 border-t border-cyan-500/20">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                aria-label={social.label}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-gradient-to-br from-blue-900/40 to-slate-800/40 backdrop-blur-sm rounded-lg border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 text-cyan-400 hover:text-cyan-300"
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          <div className="text-center">
            <p className="text-blue-200 flex items-center gap-2 justify-center">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by Abhishek KP(SDE)
            </p>
            <p className="text-blue-300 text-sm mt-2">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
