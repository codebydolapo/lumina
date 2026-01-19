"use client";
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  monthlyBill: z.string().min(1, "Please select your current bill"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section className="py-24 bg-slate-50" id="contact">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 flex flex-col md:flex-row">
          
          {/* Left Side: Info */}
          <div className="md:w-2/5 bg-solar-blue p-10 md:p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-6">See How Much You Can Save</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Most Lumina customers save over ₦2,000 in their first year. Fill out the form, and our AI will generate a custom savings report for your roof.
              </p>
              
              <div className="space-y-6">
                {['No-obligation consultation', 'Custom 3D roof design', 'Local rebate assistance'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-solar-yellow" size={20} />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Support Line</p>
              <p className="text-xl font-bold">1-800-LUMINA-26</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="md:w-3/5 p-10 md:p-12 relative">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)} 
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                      <input 
                        {...register("name")}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-solar-yellow outline-none transition-all"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                      <input 
                        {...register("email")}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-solar-yellow outline-none transition-all"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Monthly Electric Bill</label>
                    <select 
                      {...register("monthlyBill")}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-solar-yellow outline-none transition-all appearance-none bg-white"
                    >
                      <option value="">Select range</option>
                      <option value="100-200">₦100 - ₦200</option>
                      <option value="200-300">₦200 - ₦300</option>
                      <option value="300+">₦300+</option>
                    </select>
                    {errors.monthlyBill && <p className="text-red-500 text-xs mt-1">{errors.monthlyBill.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Additional Notes (Optional)</label>
                    <textarea 
                      {...register("message")}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-solar-yellow outline-none transition-all"
                      placeholder="Tell us about your property..."
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full py-4 bg-solar-yellow text-solar-blue font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                    {isSubmitting ? "Generating Report..." : "Get My Savings Report"}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-solar-blue mb-2">Request Received!</h3>
                  <p className="text-slate-600">
                    One of our energy analysts will contact you within 24 hours with your custom 3D solar design.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-sm font-bold text-solar-blue hover:underline"
                  >
                    Send another request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}