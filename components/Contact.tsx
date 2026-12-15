'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-border scroll-mt-20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="technical-label mb-4">05</div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">
            Let's talk
          </h2>
          <p className="text-xl text-secondary mb-6">
            Got a project in mind or just want to chat about tech?
          </p>
          <p className="text-lg text-secondary mb-12">
            I usually respond fastest on WhatsApp
          </p>
          
          {/* WhatsApp Primary Contact - Compact Icon */}
          <div className="flex justify-center mb-12">
            <a
              href="https://wa.me/254716012357"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-16 h-16 flex items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#25D366]/30"
              aria-label="Chat on WhatsApp"
            >
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span className="absolute -top-2 -right-2 w-3 h-3 bg-accent rounded-full animate-pulse" />
            </a>
          </div>
          
          {/* Email Secondary Contact */}
          <a
            href="mailto:kimutaironald48@gmail.com?subject=Hello%20Ronald"
            className="inline-flex items-center gap-3 text-xl md:text-2xl text-secondary hover:text-accent transition-colors mb-12 group"
          >
            <svg className="w-6 h-6 text-secondary group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            kimutaironald48@gmail.com
          </a>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="https://www.linkedin.com/in/ronald-kimutai1234/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg text-secondary hover:text-primary hover:border-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Ronaldkim807"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg text-secondary hover:text-primary hover:border-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://ronaldkimutai.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg text-secondary hover:text-primary hover:border-primary transition-colors"
            >
              Portfolio
            </a>
           <a
            href="/documents/resume.pdf"
              target="_blank"
                rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg text-secondary hover:text-primary hover:border-primary transition-colors"
             >
             Resume
            </a>
          </div>
          
          <div className="text-secondary text-sm">
            Based in Nairobi, Kenya
          </div>
        </motion.div>
      </div>
    </section>
  );
}
