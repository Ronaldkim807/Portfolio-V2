'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="section-padding border-t border-border scroll-mt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="technical-label mb-4">02</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-xl text-primary leading-relaxed">
              Hey I'm Ronald. I build websites and apps and I really care about making them safe and secure.
            </p>
            
            <p className="text-secondary leading-relaxed">
              I got into tech at KCA University where I studied Information Technology. The moment that changed everything for me was when I built my first full stack app and saw it actually working. That feeling stuck with me. During my time at Kenya Revenue Authority I built TaxConnect which helps staff track visitor feedback. That was my first time building something real people use every single day.
            </p>
            
            <p className="text-secondary leading-relaxed">
              Right now I spend most of my time with React, Node.js and PostgreSQL. I have also been getting into application security because I find it really interesting to learn how systems can break and how to fix them. I'm doing labs on HTB Academy and learning AWS cloud. My goal is simple. I want to build good software and know how to protect it too.
            </p>

            <p className="text-secondary leading-relaxed">
              When I'm not coding I like going to hackathons and meeting other developers in the AWS community. I enjoy learning new things and I try to understand how everything fits together rather than just my small part of it.
            </p>
            
            <div className="pt-6 border-t border-border">
              <div className="technical-label mb-6">What I'm learning right now</div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-accent mt-1">▹</span>
                  <div>
                    <span className="text-primary font-medium">AWS Cloud</span>
                    <span className="text-secondary"> getting comfortable with deploying apps and making them scale</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent mt-1">▹</span>
                  <div>
                    <span className="text-primary font-medium">Application Security</span>
                    <span className="text-secondary"> learning how to protect web apps and APIs from attacks</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent mt-1">▹</span>
                  <div>
                    <span className="text-primary font-medium">Database Security</span>
                    <span className="text-secondary"> understanding common weaknesses in databases and how to avoid them</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="technical-label mb-6">Things I enjoy outside coding</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="border border-border p-4 hover:border-accent/50 transition-colors">
                  <div className="text-primary font-medium mb-1">Hackathons</div>
                  <div className="text-secondary text-sm">I love the rush of building something from scratch in two days</div>
                </div>
                <div className="border border-border p-4 hover:border-accent/50 transition-colors">
                  <div className="text-primary font-medium mb-1">AWS Community</div>
                  <div className="text-secondary text-sm">I meet other developers and we learn from each other</div>
                </div>
                <div className="border border-border p-4 hover:border-accent/50 transition-colors">
                  <div className="text-primary font-medium mb-1">Security Labs</div>
                  <div className="text-secondary text-sm">HTB Academy gives me hands-on challenges that keep me sharp</div>
                </div>
                <div className="border border-border p-4 hover:border-accent/50 transition-colors">
                  <div className="text-primary font-medium mb-1">Learning</div>
                  <div className="text-secondary text-sm">There is always something new in tech and I want to keep up</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
