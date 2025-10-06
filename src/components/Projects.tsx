import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, GitBranch, Layers } from 'lucide-react';

const projects = [
  {
    title: 'Healthcare Platform Modernization',
    company: 'Centene Corporation',
    description:
      'Architected and delivered a comprehensive healthcare platform transformation using microservices architecture and cloud-native technologies.',
    achievements: [
      'Improved system throughput by 30% through optimized data processing',
      'Reduced release cycles by 40% with automated CI/CD pipelines',
      'Implemented HIPAA-compliant security measures for patient data',
    ],
    tech: ['Spring Boot', 'React', 'AWS', 'PostgreSQL', 'Kafka', 'Docker'],
    icon: Layers,
  },
  {
    title: 'Reinsurance Management System',
    company: 'RGA',
    description:
      'Developed enterprise-grade reinsurance platform with advanced security and compliance features for global operations.',
    achievements: [
      'Ensured GDPR and HIPAA compliance across all system components',
      'Implemented secure data handling for sensitive financial information',
      'Deployed scalable infrastructure on AWS with auto-scaling capabilities',
    ],
    tech: ['Java', 'Spring', 'Angular', 'Oracle DB', 'AWS', 'Kubernetes'],
    icon: GitBranch,
  },
  {
    title: 'Policy Management Platform',
    company: 'Aegon Life Insurance',
    description:
      'Led the migration from monolithic architecture to microservices, dramatically improving system reliability and performance.',
    achievements: [
      'Reduced system downtime by 60% through microservices architecture',
      'Improved policy processing speed by 45% with optimized workflows',
      'Enhanced system scalability to handle 10x transaction volume',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'MySQL', 'RabbitMQ', 'Jenkins'],
    icon: Layers,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [expandedProject, setExpandedProject] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-center mb-20 text-gray-900 dark:text-white"
        >
          Featured{' '}
          <span className="text-emerald-600 dark:text-emerald-400">Projects</span>
        </motion.h2>

        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                onClick={() =>
                  setExpandedProject(expandedProject === index ? null : index)
                }
                className="cursor-pointer group"
              >
                <motion.div
                  animate={{
                    scale: expandedProject === index ? 1.02 : 1,
                  }}
                  className="relative p-8 md:p-12 rounded-3xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />

                  <div className="relative">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-start gap-4">
                        <div className="p-4 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 group-hover:bg-emerald-500 dark:group-hover:bg-emerald-500 transition-colors duration-300">
                          <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <div>
                          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            {project.title}
                          </h3>
                          <p className="text-emerald-600 dark:text-emerald-400 font-medium">
                            {project.company}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 transition-colors duration-300" />
                    </div>

                    <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                      {project.description}
                    </p>

                    <motion.div
                      initial={false}
                      animate={{
                        height: expandedProject === index ? 'auto' : 0,
                        opacity: expandedProject === index ? 1 : 0,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 mb-6 pt-4 border-t border-gray-200 dark:border-gray-800">
                        {project.achievements.map((achievement, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={
                              expandedProject === index
                                ? { opacity: 1, x: 0 }
                                : {}
                            }
                            transition={{ delay: i * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                            <p className="text-gray-700 dark:text-gray-300">
                              {achievement}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
