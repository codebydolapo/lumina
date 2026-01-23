"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sun, Zap, ShieldCheck } from "lucide-react";

export default function Hero() {
  // scroll-based parallax
  const { scrollY } = require("framer-motion").useScroll();
  const ySlow = require("framer-motion").useTransform(scrollY, [0, 600], [0, 120]);

  const fade = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#020617] via-[#020617] to-[#020617]">
      {/* Ambient background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-yellow-400/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-cyan-400/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_40%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-28 pb-20">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* LEFT */}
          <div className="max-w-2xl">
            <motion.div
              {...fade}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-yellow-400"
            >
              <Sun size={16} />
              Power your home. Own your future.
            </motion.div>

            <motion.h1
              {...fade}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl"
            >
              Leave NEPA behind
              <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Go Solar in 2026
              </span>
            </motion.h1>

            <motion.p
              {...fade}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-lg leading-relaxed text-slate-400"
            >
              Thousands of Nigerian homeowners are cutting power bills and enjoying 24/7 electricity. Smart solar systems designed for African sunlight.
            </motion.p>

            {/* CTA */}
            <motion.div
              {...fade}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-8 py-4 font-bold text-slate-900 shadow-xl shadow-yellow-400/20 transition hover:scale-[1.03] hover:bg-yellow-300">
                Check Availability
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10">
                <Zap size={18} className="text-yellow-400" />
                Savings Calculator
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              {...fade}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-yellow-400" size={18} />
                25‑year panel warranty
              </div>
              <div className="flex items-center gap-2">
                <Zap className="text-yellow-400" size={18} />
                Installed in 72 hours
              </div>
            </motion.div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative mx-auto w-full max-w-lg"
          >
            {/* Glow frame */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-yellow-400/30 via-cyan-400/20 to-transparent blur-xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">
              <img
                src="/solar.png"
                alt="Solar panel installation"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating stat */}
            <div className="absolute -bottom-6 -left-6 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 text-white shadow-xl backdrop-blur">
              <p className="text-sm text-slate-400">Average yearly savings</p>
              <p className="text-2xl font-bold text-yellow-400">₦1.8M+</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
