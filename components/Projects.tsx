'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="work" className="section-padding scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="technical-label mb-4">01</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Selected Work</h2>
          <p className="text-secondary text-lg max-w-2xl mb-16">
            A selection of projects I've built while exploring full stack development, AI and software engineering.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.slice(0, 3).map((project, index) => {
            const href = project.live || project.github;
            const linkLabel = project.live ? 'View Live' : 'View on GitHub';
            const linkPath = (project.live || project.github).replace('https://', '');

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-border hover:border-accent/50 transition-all duration-300 p-8 md:p-10"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-accent">{project.number}</span>
                      <span className="font-mono text-sm text-secondary">{project.category}</span>
                    </div>
                    <ArrowRight size={20} className="text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <div className="text-xl text-secondary mb-4">{project.subtitle}</div>

                  <p className="text-secondary mb-8 max-w-2xl">{project.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div>
                      <div className="font-mono text-sm text-secondary mb-3">ROLE</div>
                      <div className="text-primary">{project.role}</div>
                    </div>

                    <div>
                      <div className="font-mono text-sm text-secondary mb-3">STACK</div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 border border-border rounded-md text-sm text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-sm text-secondary mb-3">FEATURES</div>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="text-secondary flex items-center gap-2">
                          <span className="w-1 h-1 bg-accent rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                    <span className="text-sm text-secondary group-hover:text-accent transition-colors">
                      {linkLabel}
                    </span>
                    <span className="font-mono text-xs text-secondary">
                      {linkPath}
                    </span>
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Secondary Projects */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.slice(3).map((project, index) => {
            const href = project.live || project.github;
            const linkLabel = project.live ? 'View live' : 'View repository';

            return (
              <motion.a
                key={project.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group border border-border hover:border-accent/50 transition-all duration-300 p-6 flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-accent">{project.number}</span>
                    <span className="font-mono text-xs text-secondary">{project.category}</span>
                  </div>
                  <ArrowRight size={16} className="text-secondary group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-secondary text-sm mb-4 flex-grow">{project.subtitle}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 border border-border rounded text-xs text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-secondary group-hover:text-accent transition-colors">
                    {linkLabel}
                  </span>
                  <span className="font-mono text-xs text-secondary">
                    ↗
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}