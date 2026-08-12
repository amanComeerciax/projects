'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MessageSquare, CheckCircle2, MapPin, Phone, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '@/components/ui/Icons';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-8 max-w-6xl mx-auto z-10">
      {/* Background Radial Glow */}
      <div className="glow-emerald left-1/4 bottom-0 opacity-40 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4"
        >
          <Mail className="w-3.5 h-3.5 text-amber-400" />
          <span>GET IN TOUCH</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4"
        >
          Let's Build Something <span className="text-gradient-emerald">Extraordinary</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl text-gray-400 text-base"
        >
          Have a project, freelance opportunity, or collaboration in mind? Drop a line below!
        </motion.p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Info & Social Channels */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="glass-card rounded-3xl p-8 border border-white/10 space-y-6">
            <h3 className="text-2xl font-bold text-white mb-2">Contact Details</h3>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              Always open to discussing creative technical ideas, MERN applications, or AI software architecture.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-white/10 transition-all group"
                data-cursor="pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400 block">Direct Email</span>
                  <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-white/10 transition-all group"
                data-cursor="pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400 block">Phone</span>
                  <span className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-white/10 transition-all group"
                data-cursor="pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400 block">Portfolio</span>
                  <span className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                    mohammadaman.in
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-400 block">Location</span>
                  <span className="text-sm font-semibold text-white">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links Icons */}
            <div className="pt-4">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-3">
                Connect on Socials
              </span>
              <div className="flex items-center gap-3">
                {[
                  { icon: <GithubIcon className="w-5 h-5" />, href: PERSONAL_INFO.github, label: 'GitHub' },
                  { icon: <LinkedinIcon className="w-5 h-5" />, href: PERSONAL_INFO.linkedin, label: 'LinkedIn' },
                  { icon: <TwitterIcon className="w-5 h-5" />, href: PERSONAL_INFO.twitter, label: 'Twitter' },
                  { icon: <MessageSquare className="w-5 h-5" />, href: PERSONAL_INFO.discord, label: 'Discord' },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-emerald-600/20 text-gray-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
                    aria-label={social.label}
                    data-cursor="pointer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card rounded-3xl p-8 border border-white/10"
        >
          {submitted ? (
            <div className="py-12 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
              <p className="text-gray-300 text-sm max-w-md">
                Thank you for getting in touch. I'll review your message and get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                data-cursor="pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white text-sm transition-colors placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white text-sm transition-colors placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">
                  SUBJECT
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Fullstack Project Inquiry / AI Integration"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white text-sm transition-colors placeholder:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2">
                  MESSAGE
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project goals, timelines, or questions..."
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/10 focus:border-emerald-400 focus:outline-none text-white text-sm transition-colors placeholder:text-gray-600 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-amber-500 text-white font-semibold text-base shadow-xl shadow-emerald-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                data-cursor="pointer"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
