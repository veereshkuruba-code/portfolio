'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { profileData } from '@/data/profile';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (copyTimer.current) clearTimeout(copyTimer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopyStatus('copied');
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopyStatus('idle'), 2000);
    } catch {
      setCopyStatus('error');
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('loading');

    try {
      // Simulate form submission (replace with actual backend call)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would typically send the data to your backend
      console.log('Form data:', formData);

      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset success message after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-lavender/5 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Have an interesting problem to solve?
        </h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
        </p>
      </AnimatedContainer>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {/* Contact methods */}
        <AnimatedContainer variant="slideInLeft" delay={0.1}>
          <div className="glass rounded-xl p-6 border border-hairline h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-100 mb-6">
                Get in touch
              </h3>
              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-champagne/[0.05] transition-colors group">
                  <Mail className="mt-1 text-champagne flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-500 font-medium">Email</p>
                    <a href={`mailto:${profileData.email}`} className="block text-slate-300 hover:text-champagne transition-colors break-all">
                      {profileData.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-hairline px-2 py-1 text-xs text-slate-300 transition-colors hover:border-champagne/40 hover:text-champagne focus:border-champagne/60 focus:ring-1 focus:ring-champagne/30"
                    aria-label="Copy email address"
                  >
                    {copyStatus === 'copied' ? <CheckCircle size={14} /> : <Copy size={14} />}
                    {copyStatus === 'copied' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                {copyStatus === 'error' && <p role="status" className="px-3 text-xs text-rose-300">Could not copy email. Please copy the address above.</p>}

                {/* Phone */}
                <a
                  href={`tel:${profileData.phone}`}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-champagne/[0.05] transition-colors group"
                >
                  <Phone className="text-champagne flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Phone</p>
                    <p className="text-slate-300 hover:text-champagne transition-colors">
                      {profileData.phone}
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-champagne/[0.05] transition-colors group"
                >
                  <Linkedin className="text-champagne flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">LinkedIn</p>
                    <p className="text-slate-300 hover:text-champagne transition-colors truncate">
                      Visit my profile
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-champagne/[0.05] transition-colors group"
                >
                  <Github className="text-champagne flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">GitHub</p>
                    <p className="text-slate-300 hover:text-champagne transition-colors truncate">
                      Check my projects
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Status badge */}
            <div className="mt-6 p-4 rounded-lg bg-lavender/10 border border-lavender/30">
              <p className="text-sm text-lavender font-medium">
                ✓ Available for opportunities
              </p>
            </div>
          </div>
        </AnimatedContainer>

        {/* Contact form */}
        <AnimatedContainer variant="slideUp" delay={0.2} className="md:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="glass-dark rounded-xl p-8 border border-hairline space-y-5"
          >
            {/* Status messages */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-lavender/10 border border-lavender/30 flex items-start gap-3"
              >
                <CheckCircle className="text-lavender flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-lavender font-semibold">Message sent!</p>
                  <p className="text-slate-300 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              </motion.div>
            )}

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-red-500/10 border border-red-500/50 flex items-start gap-3"
              >
                <AlertCircle className="text-red-400 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-red-400 font-semibold">Error sending message</p>
                  <p className="text-red-300 text-sm">Please try again or contact me directly.</p>
                </div>
              </motion.div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your name"
                className={`w-full px-4 py-2 rounded-lg bg-slate-900/50 border transition-all focus:outline-none ${
                  errors.name
                    ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
                    : 'border-hairline focus:border-champagne/60 focus:ring-1 focus:ring-champagne/30'
                } text-slate-100 placeholder-slate-500`}
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Email <span className="text-red-400">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className={`w-full px-4 py-2 rounded-lg bg-slate-900/50 border transition-all focus:outline-none ${
                  errors.email
                    ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
                    : 'border-hairline focus:border-champagne/60 focus:ring-1 focus:ring-champagne/30'
                } text-slate-100 placeholder-slate-500`}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Subject <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="What's this about?"
                className={`w-full px-4 py-2 rounded-lg bg-slate-900/50 border transition-all focus:outline-none ${
                  errors.subject
                    ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
                    : 'border-hairline focus:border-champagne/60 focus:ring-1 focus:ring-champagne/30'
                } text-slate-100 placeholder-slate-500`}
              />
              {errors.subject && (
                <p className="text-red-400 text-sm mt-1">{errors.subject}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Message <span className="text-red-400">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your message..."
                rows={5}
                className={`w-full px-4 py-2 rounded-lg bg-slate-900/50 border transition-all focus:outline-none resize-none ${
                  errors.message
                    ? 'border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
                    : 'border-hairline focus:border-champagne/60 focus:ring-1 focus:ring-champagne/30'
                } text-slate-100 placeholder-slate-500`}
              />
              {errors.message && (
                <p className="text-red-400 text-sm mt-1">{errors.message}</p>
              )}
            </div>

            {/* Submit button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === 'loading'}
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-button-gold text-ink font-semibold hover:bg-[#D4AF37] hover:shadow-md hover:shadow-champagne/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </form>
        </AnimatedContainer>
      </div>
    </section>
  );
};
