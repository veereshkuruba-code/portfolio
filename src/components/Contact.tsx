'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, AlertCircle, CheckCircle } from 'lucide-react';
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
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
          <div className="glass rounded-xl p-6 border border-slate-700/50 h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-100 mb-6">
                Get in touch
              </h3>
              <div className="space-y-4">
                {/* Email */}
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-cyan-500/5 transition-colors group"
                >
                  <Mail className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Email</p>
                    <p className="text-slate-300 hover:text-cyan-400 transition-colors truncate">
                      {profileData.email}
                    </p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${profileData.phone}`}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-cyan-500/5 transition-colors group"
                >
                  <Phone className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">Phone</p>
                    <p className="text-slate-300 hover:text-cyan-400 transition-colors">
                      {profileData.phone}
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-cyan-500/5 transition-colors group"
                >
                  <Linkedin className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">LinkedIn</p>
                    <p className="text-slate-300 hover:text-cyan-400 transition-colors truncate">
                      Visit my profile
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-cyan-500/5 transition-colors group"
                >
                  <Github className="text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                  <div>
                    <p className="text-sm text-slate-500 font-medium">GitHub</p>
                    <p className="text-slate-300 hover:text-cyan-400 transition-colors truncate">
                      Check my projects
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Status badge */}
            <div className="mt-6 p-4 rounded-lg bg-green-500/10 border border-green-500/50">
              <p className="text-sm text-green-400 font-medium">
                ✓ Available for opportunities
              </p>
            </div>
          </div>
        </AnimatedContainer>

        {/* Contact form */}
        <AnimatedContainer variant="slideUp" delay={0.2} className="md:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="glass-dark rounded-xl p-8 border border-slate-700/50 space-y-5"
          >
            {/* Status messages */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/50 flex items-start gap-3"
              >
                <CheckCircle className="text-green-400 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <p className="text-green-400 font-semibold">Message sent!</p>
                  <p className="text-green-300 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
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
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-slate-700 focus:border-cyan-500'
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
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-slate-700 focus:border-cyan-500'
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
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-slate-700 focus:border-cyan-500'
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
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-slate-700 focus:border-cyan-500'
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
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-violet-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </form>
        </AnimatedContainer>
      </div>
    </section>
  );
};
