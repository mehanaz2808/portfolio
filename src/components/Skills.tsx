import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code2, Palette, Cloud, Database, TestTube } from 'lucide-react';

const skillCategories = [
  {
    name: 'Backend',
    icon: Code2,
    color: 'emerald',
    skills: ['Java', 'Spring Boot', 'Spring MVC', 'Hibernate', 'JPA', 'RESTful APIs', 'GraphQL'],
  },
  {
    name: 'Frontend',
    icon: Palette,
    color: 'blue',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux'],
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    color: 'purple',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Terraform', 'Git'],
  },
  {
    name: 'Data & Messaging',
    icon: Database,
    color: 'orange',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Kafka', 'RabbitMQ', 'Redis', 'Elasticsearch'],
  },
  {
    name: 'Testing',
    icon: TestTube,
    color: 'pink',
    skills: ['JUnit', 'Mockito', 'Jest', 'Selenium', 'Postman', 'SonarQube'],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section ref={ref} className="relative py-32 px-6 bg-gray-50 dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-center mb-20 text-gray-900 dark:text-white"
        >
          Technical{' '}
          <span className="text-emerald-600 dark:text-emerald-400">Arsenal</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredCategory(category.name)}
                onMouseLeave={() => setHoveredCategory(null)}
                className="relative group"
              >
                <motion.div
                  animate={{
                    scale: hoveredCategory === category.name ? 1.05 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="h-full p-8 rounded-3xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/20"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 group-hover:bg-emerald-500 dark:group-hover:bg-emerald-500 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: index * 0.1 + i * 0.05 }}
                        className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 hover:text-emerald-700 dark:hover:text-emerald-300 transition-all duration-300 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: hoveredCategory === category.name ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600 rounded-b-3xl origin-left"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
