'use client';

import { motion } from 'framer-motion';
import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-border scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="technical-label mb-4">05</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Engineering</h2>
          <p className="text-secondary text-lg max-w-2xl mb-16">
            I work across the application stack and enjoy understanding how systems behave from the API to the database.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-border rounded-lg p-6 hover:border-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-accent">{category.number}</span>
                <h3 className="font-mono text-sm tracking-wider">{category.title}</h3>
              </div>
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div key={skill} className="text-secondary">
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
