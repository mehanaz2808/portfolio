import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative min-h-screen flex items-center py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white"
          >
            Engineering
            <br />
            <span className="text-emerald-600 dark:text-emerald-400">Excellence</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed"
          >
            <p>
              With 4 years of experience building enterprise-grade applications, I
              specialize in transforming complex business challenges into elegant,
              scalable solutions.
            </p>
            <p>
              From modernizing healthcare platforms serving millions to architecting
              secure banking systems, I thrive at the intersection of innovation and
              reliability.
            </p>
            <p>
              Recently completed my Master's in Computer Science at UMKC,
              delivering mission-critical systems that move industries forward.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-2 gap-6 pt-8"
          >
            {[
              { label: 'Java & Spring Boot', icon: '☕' },
              { label: 'React & TypeScript', icon: '⚛️' },
              { label: 'Microservices', icon: '🔧' },
              { label: 'Cloud Native', icon: '☁️' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="relative w-full aspect-square flex items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-emerald-500 to-emerald-600 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-3xl opacity-30 dark:opacity-20"
            />
            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                rotate: [0, -5, 5, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 bg-gradient-to-tl from-gray-400 via-gray-500 to-gray-600 rounded-[60%_40%_30%_70%/60%_50%_40%_50%] blur-3xl opacity-20 dark:opacity-10"
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative z-10 w-80 h-80 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl"
            >
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional developer workspace"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
