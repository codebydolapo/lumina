"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  Battery,
  Home,
  Building2,
  ShieldCheck,
  PieChart,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    title: "Residential Solar",
    description: "Tailor-made rooftop systems designed for Nigerian homes and harsh sunlight.",
    icon: Home,
    span: "md:col-span-2 md:row-span-2",
    tone: "dark",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200",
  },
  {
    title: "Battery Storage",
    description: "24/7 power with smart lithium battery systems.",
    icon: Battery,
    span: "md:col-span-1 md:row-span-1",
    tone: "blue",
  },
  {
    title: "Smart Monitoring",
    description: "Track usage, savings, and performance in real-time.",
    icon: PieChart,
    span: "md:col-span-1 md:row-span-1",
    tone: "light",
  },
  {
    title: "Commercial Arrays",
    description: "Industrial-grade solar for offices, factories, and estates.",
    icon: Building2,
    span: "md:col-span-1 md:row-span-2",
    tone: "muted",
  },
  {
    title: "25-Year Warranty",
    description: "Long-term performance guaranteed, no stories.",
    icon: ShieldCheck,
    span: "md:col-span-1 md:row-span-1",
    tone: "accent",
  },
];

export default function Services() {
  return (
    <section className="relative z-30 -mt-24 rounded-t-[3rem] bg-white py-28">
      {/* soft divider glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-20 h-40 bg-gradient-to-b from-yellow-400/10 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-20 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-yellow-500">
              What we do best
            </p>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Built for reliability.
              <span className="block text-yellow-500">Designed for the future.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-slate-600">
            We design complete solar ecosystems — not just panels — so power becomes one less thing to worry about.
          </p>
        </div>

        {/* Grid */}
        <div className="grid auto-rows-[220px] grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isDark = s.tone === "dark";

            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={cn(
                  "group relative overflow-hidden rounded-[2.25rem] p-8 transition-all",
                  "border border-slate-200 hover:-translate-y-1 hover:shadow-2xl",
                  s.span,
                  isDark && "border-white/10",
                  s.tone === "blue" && "bg-slate-900 text-white",
                  s.tone === "light" && "bg-slate-50",
                  s.tone === "muted" && "bg-slate-100",
                  s.tone === "accent" && "bg-yellow-400/10"
                )}
              >
                {/* background image */}
                {s.image && (
                  <div className="absolute inset-0">
                    <img
                      src={s.image}
                      alt=""
                      className="h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  </div>
                )}

                {/* content */}
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div
                      className={cn(
                        "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl",
                        "transition-all duration-500 group-hover:rotate-12",
                        isDark || s.image
                          ? "bg-white/10 backdrop-blur text-yellow-400"
                          : "bg-white text-yellow-500 shadow"
                      )}
                    >
                      <Icon size={26} />
                    </div>

                    <h3
                      className={cn(
                        "mb-3 text-2xl font-bold",
                        isDark || s.image ? "text-white" : "text-slate-900"
                      )}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={cn(
                        "max-w-[260px] leading-relaxed",
                        isDark || s.image ? "text-slate-300" : "text-slate-600"
                      )}
                    >
                      {s.description}
                    </p>
                  </div>

                  {/* CTA hint */}
                  <div className="flex justify-end">
                    <div className="translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="text-yellow-400" size={22} />
                    </div>
                  </div>
                </div>

                {/* abstract accent */}
                {s.tone === "blue" && (
                  <Battery
                    size={180}
                    className="absolute -bottom-10 -right-10 rotate-12 text-white/10"
                  />
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
