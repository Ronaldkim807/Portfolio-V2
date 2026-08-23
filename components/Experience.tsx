'use client';

import { motion } from 'framer-motion';
import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-border scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="technical-label mb-4">04</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Where I've worked</h2>
          <p className="text-secondary text-lg max-w-2xl mb-16">
            Real projects, real problems and what I learned along the way.
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-border last:border-0"
            >
              <div>
                <div className="font-mono text-secondary mb-2">
                  {exp.period}
                  {exp.current && (
                    <span className="ml-2 text-accent">●</span>
                  )}
                </div>
                
                {/* KRA Completion Letter - Coming Soon */}
                {exp.id === 'kra' && (
                  <button
                    disabled
                    className="inline-flex items-center gap-2 text-sm text-secondary border border-border px-3 py-2 rounded-lg cursor-not-allowed mt-4"
                    title="Coming soon"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Completion Letter
                    <span className="text-xs text-secondary/60">(soon)</span>
                  </button>
                )}
              </div>
              
              <div className="md:col-span-2">
                <h3 className="text-xl font-bold mb-1">{exp.company}</h3>
                <div className="text-accent mb-2">{exp.role}</div>
                <div className="text-sm text-secondary mb-6">{exp.location}</div>
                
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp} className="text-secondary flex items-start gap-3">
                      <span className="text-accent mt-1">→</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
