"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sun, Zap } from 'lucide-react';

export default function Hero() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-solar-blue">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-solar-yellow/10 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Content */}
          <div className="max-w-4xl">
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-solar-yellow text-sm font-medium mb-6">
                <Sun size={16} />
                <span>Be your own energy provider</span>
              </div>
            </motion.div>

            <motion.h1 
              {...fadeInUp} 
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-4xl font-bold text-white leading-[1.1] mb-8 tracking-tight"
            >
              Leave Nepa in 2026 and<br />
              <span className="text-6xl md:text-9xl  text-solar-yellow">Go Solar</span>
            </motion.h1>

            <motion.p 
              {...fadeInUp}
              transition={{ delay: 0.6 }}
              className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed"
            >
              Join 5,000+ homeowners saving an average of $2,400 annually. 
              Lumina combines aerospace-grade panels with smart AI tracking.
            </motion.p>

            <motion.div 
              {...fadeInUp}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:row gap-4"
            >
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-solar-yellow hover:bg-yellow-500 text-solar-blue font-bold rounded-xl transition-all flex items-center justify-center gap-2 group">
                  Check Availability
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2">
                  <Zap size={20} className="text-solar-yellow" />
                  Savings Calculator
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Solar Panel Image */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="/solar1.png" 
                alt="High-efficiency solar panel" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element behind image */}
            <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-solar-yellow/20 rounded-2xl -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}