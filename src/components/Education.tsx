import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: 'Master of Science',
    field: 'Computer Science',
    school: 'University of Missouri, Kansas City',
    period: '2023 - 2025',
    location: 'Kansas City, MO',
  },
  {
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    school: 'SRM University',
    period: '2019 - 2023',
    location: 'India',
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gray-50 dark:bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-transparent to-emerald-50 dark:from-emerald-950/20 dark:via-transparent dark:to-emerald-950/20" />

      <div className="relative max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-center mb-20 text-gray-900 dark:text-white"
        >
          Academic{' '}
          <span className="text-emerald-600 dark:text-emerald-400">Foundation</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="h-full p-8 rounded-3xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 group-hover:bg-emerald-500 dark:group-hover:bg-emerald-500 transition-colors duration-300">
                    <GraduationCap className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-emerald-600 dark:text-emerald-400 font-medium mb-2">
                      {edu.field}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {edu.school}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-500">
                    <span>{edu.period}</span>
                    <span>•</span>
                    <span>{edu.location}</span>
                  </div>
                </div>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 rounded-b-3xl origin-left"
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
