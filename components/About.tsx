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
              Hey I'm Ronald. I build apps and I care about making them safe and secure.
            </p>

            <p className="text-secondary leading-relaxed">
              I got into tech at KCA University where I studied Information Technology. The moment that changed everything for me was building my first full stack app and watching it actually work. That feeling stuck with me. Since then I've worked on other projects helping build tools that real people use every day.
            </p>

            <p className="text-secondary leading-relaxed">
              Right now I'm deep into Python. It's where most of my learning and practice goes these days from backend development with FastAPI to sharpening my data structures and algorithms. I pair it with Next.js on the frontend. I've also been getting into application security because I find it fascinating learning how systems break and how to fix them. I'm working through labs on PortSwigger Web Security Academy and picking up AWS cloud along the way. My goal is simple: build good software and know how to protect it too.
            </p>

            <p className="text-secondary leading-relaxed">
              Outside coding I like going to hackathons and meeting other developers in the AWS community. I enjoy learning new things and trying to understand how everything fits together instead of just my small part of it.
            </p>

            <div className="pt-6 border-t border-border">
              <div className="technical-label mb-6">What I'm learning right now</div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-accent mt-1">▹</span>
                  <div>
                    <span className="text-primary font-medium">Python</span>
                    <span className="text-secondary"> going deep with backend development and strengthening my data structures and algorithms</span>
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
                    <span className="text-primary font-medium">AWS Cloud</span>
                    <span className="text-secondary"> getting comfortable deploying apps and making them scale</span>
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
                  <div className="text-secondary text-sm">PortSwigger Web Security Academy keeps me sharp with hands-on challenges</div>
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