'use client';

import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="relative">
                <div className="w-20 h-20 rounded-full overflow-hidden border border-border">
                  <Image
                    src="/profile/photo1.jpg"
                    alt="Ronald Kimutai"
                    width={80}
                    height={80}
                    className="object-cover"
                  />
                </div>
                <span className="absolute bottom-1 right-1 w-3 h-3 bg-accent rounded-full border-2 border-background" />
              </div>
              <div>
                <div className="text-sm font-mono text-secondary mb-1">Nairobi, Kenya</div>
                <div className="text-sm font-medium text-secondary">● Available for work</div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Ronald Kimutai
            </h1>
            
            <div className="text-2xl md:text-3xl text-secondary mb-6">
              I build software and
              <br />
              make it secure
            </div>
            
            <p className="text-lg text-secondary mb-8 max-w-lg">
              Full stack developer focused on React, Node.js
              <br />
              and keeping things safe on the web.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                href="#work"
                className="inline-flex items-center gap-2 bg-primary text-background px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors group"
              >
                See my work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="/documents/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg font-medium text-secondary hover:text-primary hover:border-primary transition-colors"
              >
                <FileText size={18} />
                Resume
              </a>
              <a
                href="https://github.com/Ronaldkim807"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg font-medium text-secondary hover:text-primary hover:border-primary transition-colors"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                GitHub
              </a>
            </div>
            
            <div className="technical-label">
              Currently exploring
              <br />
              AWS cloud and application security
            </div>
          </motion.div>

          {/* Right Column - Technical Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="border border-border p-8 bg-background/50 max-w-sm ml-auto">
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-sm text-accent">● System status</span>
                <span className="font-mono text-sm text-secondary">v2.0</span>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-accent">01</span>
                    <span className="font-mono text-sm">Software engineering</span>
                  </div>
                  <div className="h-px bg-border" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-accent">02</span>
                    <span className="font-mono text-sm">Application security</span>
                  </div>
                  <div className="h-px bg-border" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-accent">03</span>
                    <span className="font-mono text-sm">Cloud computing</span>
                  </div>
                  <div className="h-px bg-border" />
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-secondary">Status</span>
                  <span className="font-mono text-xs text-accent">● Open to work</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
