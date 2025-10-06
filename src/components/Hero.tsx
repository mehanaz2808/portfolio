import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const taglines = [
  'Healthcare Systems',
  'Digital Banking',
  'Cloud-Native Apps',
  'Microservices Architecture',
  'Full Stack Innovation',
];

export default function Hero() {
  const [currentTagline, setCurrentTagline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 dark:from-gray-900 dark:via-black dark:to-emerald-950 opacity-60" />

      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h1
            className="text-7xl md:text-9xl font-bold tracking-tighter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-gray-900 via-emerald-600 to-gray-900 dark:from-white dark:via-emerald-400 dark:to-white bg-clip-text text-transparent">
              Mehanaz
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-600 via-gray-900 to-emerald-600 dark:from-emerald-400 dark:via-white dark:to-emerald-400 bg-clip-text text-transparent">
              Mohammad
            </span>
          </motion.h1>

          <motion.div
            className="relative h-20 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.p
              key={currentTagline}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl md:text-4xl font-light text-gray-700 dark:text-gray-300 absolute inset-0 flex items-center justify-center"
            >
              {taglines[currentTagline]}
            </motion.p>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Java Full Stack Developer crafting scalable, secure, and
            innovative solutions
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3 justify-center text-xs md:text-sm text-gray-500 dark:text-gray-500 font-mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            {['Spring Boot', 'React', 'Kafka', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'TypeScript', 'Java', 'REST APIs', 'GraphQL', 'CI/CD', 'Microservices', 'Jenkins', 'Git'].map(
              (tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  className="px-3 py-1 rounded-full border border-emerald-300 dark:border-emerald-700 hover:border-emerald-500 dark:hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-300"
                >
                  {tech}
                </motion.span>
              )
            )}
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
      >
        <ChevronDown className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      </motion.div>
    </section>
  );
}
