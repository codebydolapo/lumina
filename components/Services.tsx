"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Battery, Home, Building2, ShieldCheck, PieChart, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    title: "Residential Solar",
    description: "Custom-tailored rooftop solutions for modern homes.",
    icon: <Home className="text-solar-yellow" size={28} />,
    className: "md:col-span-2 md:row-span-2 bg-slate-900 text-white",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Battery Storage",
    description: "Keep your home powered 24/7 with Tesla Powerwall.",
    icon: <Battery className="text-solar-yellow" size={28} />,
    className: "md:col-span-1 md:row-span-1 bg-solar-blue text-white",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Smart Monitoring",
    description: "AI-driven energy tracking.",
    icon: <PieChart className="text-solar-yellow" size={28} />,
    className: "md:col-span-1 md:row-span-1 bg-slate-50",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Commercial Arrays",
    description: "Industrial-grade solar farms for your business.",
    icon: <Building2 className="text-solar-yellow" size={28} />,
    className: "md:col-span-1 md:row-span-2 bg-slate-100",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "25-Year Warranty",
    description: "Guaranteed performance.",
    icon: <ShieldCheck className="text-solar-yellow" size={28} />,
    className: "md:col-span-1 md:row-span-1 bg-solar-yellow/10",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white relative z-30 rounded-t-[3rem] -mt-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-base font-semibold text-solar-yellow uppercase tracking-widest mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-6xl font-bold text-solar-blue tracking-tight">
              Future-Proof <br /> Energy Solutions
            </h3>
          </div>
          <p className="text-lg text-slate-600 max-w-sm">
            Erratic power supply shouldn't be your problem!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={cn(
                "group relative overflow-hidden rounded-[2.5rem] p-8 flex flex-col justify-between border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-solar-blue/10",
                service.className
              )}
            >
              {/* Image Background for Large Card */}
              {service.image && (
                <div className="absolute inset-0 z-0">
                  <img src={service.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-50" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                </div>
              )}

              <div className="relative z-10">
                <div className={cn(
                  "mb-6 inline-flex items-center justify-center w-12 h-12 rounded-2xl transition-all duration-500 group-hover:rotate-[360deg]",
                  service.className.includes("bg-solar-blue") || service.image ? "bg-white/10 backdrop-blur-md" : "bg-white shadow-sm"
                )}>
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{service.title}</h4>
                <p className={cn(
                  "text-base leading-relaxed max-w-[240px]",
                  service.className.includes("text-white") || service.image ? "text-slate-300" : "text-slate-600"
                )}>
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 flex justify-end">
                <div className="p-2 rounded-full border border-current opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <ArrowUpRight size={20} />
                </div>
              </div>
              
              {/* Abstract Background Icon for Battery Card */}
              {service.title === "Battery Storage" && (
                <div className="absolute -bottom-4 -right-4 opacity-10 rotate-12">
                   <Battery size={160} />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}