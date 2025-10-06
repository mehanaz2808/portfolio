import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building2 } from 'lucide-react';

const experiences = [
  {
    company: 'Centene Corporation',
    role: 'Java Full Stack Developer',
    period: '2024 - Present',
    location: 'St. Louis, MO',
    highlights: ['+30% throughput', '+40% faster releases', 'Healthcare platform modernization'],
    description: 'Modernizing healthcare systems with microservices and cloud-native solutions',
  },
  {
    company: 'RGA',
    role: 'Java Full Stack Developer',
    period: '2023 - 2024',
    location: 'Kansas City, MO',
    highlights: ['GDPR/HIPAA compliant', 'Secure reinsurance systems', 'AWS deployment'],
    description: 'Building secure, compliant reinsurance platforms with enterprise-grade security',
  },
  {
    company: 'Aegon Life Insurance',
    role: 'Software Engineer',
    period: '2020 - 2022',
    location: 'India',
    highlights: ['60% downtime reduction', 'Microservices migration', 'Policy management'],
    description: 'Led microservices transformation for insurance policy management systems',
  },
  {
    company: 'Barclays',
    role: 'Software Engineer',
    period: '2018 - 2020',
    location: 'India',
    highlights: ['1M+ customers', '15% fraud reduction', 'Digital banking platform'],
    description: 'Developed secure banking solutions serving millions of customers globally',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-center mb-20 text-gray-900 dark:text-white"
        >
          Journey of{' '}
          <span className="text-emerald-600 dark:text-emerald-400">Innovation</span>
        </motion.h2>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 via-emerald-400 to-emerald-600 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative"
              >
                <div className="md:ml-20 group">
                  <div className="absolute left-[-52px] top-6 hidden md:block">
                    <motion.div
                      animate={{
                        scale: hoveredIndex === index ? 1.5 : 1,
                        boxShadow:
                          hoveredIndex === index
                            ? '0 0 20px rgba(16, 185, 129, 0.6)'
                            : '0 0 0px rgba(16, 185, 129, 0)',
                      }}
                      className="w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-black"
                    />
                  </div>

                  <motion.div
                    animate={{
                      scale: hoveredIndex === index ? 1.02 : 1,
                      borderColor:
                        hoveredIndex === index
                          ? 'rgb(16, 185, 129)'
                          : 'rgb(229, 231, 235)',
                    }}
                    className="p-8 rounded-3xl border-2 border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30">
                        <Building2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.company}
                        </h3>
                        <p className="text-emerald-600 dark:text-emerald-400 font-medium mb-1">
                          {exp.role}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                          {exp.period} • {exp.location}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {exp.description}
                    </p>

                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0,
                        height: hoveredIndex === index ? 'auto' : 0,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-800">
                        {exp.highlights.map((highlight, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
