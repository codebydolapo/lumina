"use client";
import { motion } from "framer-motion";
import { ZapOff, Zap, Sun, BatteryCharging } from "lucide-react";

export default function ProblemRelief() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28 text-white">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-red-500/10 blur-[140px]" />
        <div className="absolute right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-yellow-400/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* header */}
        <div className="mb-20 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow-400">
            The reality
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Power shouldn’t be this stressful.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
            For millions of Nigerians, electricity is unpredictable. Solar changes that — permanently.
          </p>
        </div>

        {/* comparison */}
        <div className="grid gap-10 md:grid-cols-2">
          {/* NEPA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-10"
          >
            <div className="absolute -right-10 -top-10 text-red-500/10">
              <ZapOff size={180} />
            </div>

            <div className="relative">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                <ZapOff />
              </div>
              <h3 className="mb-4 text-2xl font-bold">Life with NEPA</h3>
              <ul className="space-y-3 text-slate-400">
                <li>• Random blackouts</li>
                <li>• Generator fuel costs</li>
                <li>• Noise and fumes</li>
                <li>• Damaged appliances</li>
                <li>• No predictability</li>
              </ul>
            </div>
          </motion.div>

          {/* SOLAR */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-yellow-400/30 bg-gradient-to-br from-yellow-400/10 via-slate-900 to-slate-900 p-10"
          >
            <div className="absolute -right-10 -top-10 text-yellow-400/10">
              <Sun size={180} />
            </div>

            <div className="relative">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/20 text-yellow-300">
                <BatteryCharging />
              </div>
              <h3 className="mb-4 text-2xl font-bold">Life with Solar</h3>
              <ul className="space-y-3 text-slate-200">
                <li>• 24/7 electricity</li>
                <li>• Zero fuel expenses</li>
                <li>• Silent power</li>
                <li>• Appliance-safe energy</li>
                <li>• Full control & predictability</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
