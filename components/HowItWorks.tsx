"use client";
import { motion } from "framer-motion";
import { MapPin, Wrench, Sun, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Free Site Assessment",
    description:
      "We inspect your location, roof angle, and power needs to design the perfect system.",
    icon: MapPin,
  },
  {
    step: "02",
    title: "Professional Installation",
    description:
      "Our certified engineers install your system safely within 72 hours.",
    icon: Wrench,
  },
  {
    step: "03",
    title: "Enjoy 24/7 Solar Power",
    description:
      "Your home runs on clean, silent energy — day and night.",
    icon: Sun,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white py-28">
      {/* background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,179,8,0.12),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* header */}
        <div className="mb-20 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow-500">
            How it works
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Solar power, simplified.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            From consultation to clean energy, we handle everything — you just enjoy reliable power.
          </p>
        </div>

        {/* steps */}
        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                {/* card */}
                <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="text-5xl font-black text-slate-100">
                      {step.step}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/15 text-yellow-500">
                      <Icon size={26} />
                    </div>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>

                {/* connector arrow */}
                {index !== steps.length - 1 && (
                  <ArrowRight
                    className="absolute right-[-32px] top-1/2 hidden -translate-y-1/2 text-yellow-400 md:block"
                    size={28}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
