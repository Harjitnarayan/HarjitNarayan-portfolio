import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  email: Mail,
  linkedin: Linkedin,
  github: FolderGit2,
  instagram: Instagram,
};

export const ContactSection: React.FC = () => {
  const { contact } = portfolioData;
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      setFeedback('Please fill out your name, email, and message.');
      return;
    }

    setStatus('submitting');

    // If user configures a Google Apps Script Web App, Formspree, or Web3Forms endpoint in portfolioData.ts
    if (contact.formEndpoint) {
      try {
        const isAppsScript = contact.formEndpoint.includes('script.google.com');
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: isAppsScript
            ? { 'Content-Type': 'text/plain;charset=utf-8' }
            : { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Request failed');
        const data = await res.json().catch(() => null);
        if (data && data.ok === false) {
          throw new Error(data.error || 'Submission rejected');
        }
        setStatus('sent');
        setFeedback('Message sent successfully. Thank you for reaching out!');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setFeedback(
          contact.formEndpoint.includes('script.google.com')
            ? 'Could not reach Apps Script Web App. Ensure it is deployed with "Who has access: Anyone" (new version).'
            : 'Could not deliver via configured endpoint. Please verify formEndpoint.'
        );
      }
      return;
    }

    // Default interactive preview mode when no endpoint is configured yet
    window.setTimeout(() => {
      setStatus('sent');
      setFeedback(
        'Demo submission captured! Connect your Formspree/Web3Forms endpoint in src/data/portfolioData.ts to receive live emails.'
      );
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 350);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#063B46] py-20 text-[#F7F6EF] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Heading + Social Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <span className="inline-block rounded bg-[#C4E83D] px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111111]">
                07 // CONTACT
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-[#F7F6EF] sm:text-5xl">
                {contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F7F6EF]/85">
                {contact.description}
              </p>

              {/* Social & Contact Placeholders */}
              <div className="mt-8 space-y-3">
                {contact.socials.map((item) => {
                  const Icon = socialIconMap[item.id] ?? Mail;
                  const content = (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F7F6EF]/20 bg-[#071D29]/85 px-4 py-3.5 transition-colors hover:border-[#C4E83D]">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#063B46] text-[#C4E83D]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-widest text-[#A88BFF]">
                            {item.label}
                          </div>
                          <div className="truncate text-sm font-semibold text-[#F7F6EF]">
                            {item.value}
                          </div>
                        </div>
                      </div>
                      {item.href ? (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C4E83D]" />
                      ) : (
                        <span className="shrink-0 rounded bg-[#F7F6EF]/10 px-2 py-0.5 font-mono text-[10px] text-[#F7F6EF]/70">
                          EDITABLE
                        </span>
                      )}
                    </div>
                  );

                  return item.href ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.id}>{content}</div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border-2 border-[#111111] bg-[#F7F6EF] p-6 text-[#111111] editorial-shadow-lime sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#111111]/15 pb-4">
                <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
                  SEND A MESSAGE
                </h3>
                <span className="font-mono text-[11px] font-semibold text-[#063B46]">
                  {contact.formEndpoint ? 'LIVE ENDPOINT READY' : 'CONFIGURABLE FORM'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-lg border-2 border-[#111111]/25 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#063B46] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border-2 border-[#111111]/25 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#063B46] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Project idea, collaboration, or opportunity"
                  className="w-full rounded-lg border-2 border-[#111111]/25 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#063B46] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider text-[#111111]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea or project..."
                  className="w-full resize-y rounded-lg border-2 border-[#111111]/25 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#111111]/40 focus:border-[#063B46] focus:outline-none"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${
                    status === 'error'
                      ? 'border-red-600 bg-red-50 text-red-800'
                      : 'border-[#063B46] bg-[#C4E83D]/35 text-[#111111]'
                  }`}
                >
                  {status === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#063B46]" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#111111] bg-[#071D29] px-6 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#C4E83D] transition-colors hover:bg-[#C4E83D] hover:text-[#111111] disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
