import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setError('Please complete your name, email, subject, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);

    const mailtoBody = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(trimmedSubject)}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoHref;
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
              Let’s Connect
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
              Open to software developer internships, roles, and collaborations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Reach out directly for hiring opportunities, project discussions, or technical
              collaborations. I respond promptly via email and LinkedIn.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-4 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-4 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">GitHub</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      @{PROFILE.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/90 p-4 transition-colors hover:border-blue-500/50 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Abhishek M
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#081124]/80">
              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Message drafted for {PROFILE.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Your default email client has been prepared with your message to{' '}
                    <span className="font-medium text-slate-900 dark:text-white">
                      {PROFILE.email}
                    </span>
                    . You can also send another message below.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Software Developer Role / Project Inquiry"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the opportunity or project..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-500">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
