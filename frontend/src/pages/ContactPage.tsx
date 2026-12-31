import { useState } from 'react';
import { Link } from 'react-router-dom';
import LegalPageLayout from '../components/site/LegalPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';

const CONTACT_EMAIL = 'nagendravadladi@gmail.com';

export default function ContactPage() {
  const meta = CONTENT_ROUTES_META.contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(`[Local WiFi Share] ${subject} — ${name || 'User'}`);
    const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    setSent(true);
  };

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <LegalPageLayout
        eyebrow="Get in touch"
        title="Contact Us"
        description="Have feedback, suggestions, a bug report, or a privacy question? Every message is read and we usually respond within 24–48 hours."
      >
        <div className="space-y-8">
          <div className="rounded-2xl bg-gradient-to-br from-brand-500/10 to-fuchsia-500/10 border border-brand-500/20 p-6 sm:p-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Email us directly
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-xl sm:text-2xl font-display font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Typical response time: 24–48 hours
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="font-display text-lg font-bold tracking-tight">Send a message</h2>
            {sent && (
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm">
                Your email client has been opened with your message. You can also email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-medium">{CONTACT_EMAIL}</a> directly.
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ramesh Kumar"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Topic</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              >
                <option value="General Inquiry">General Inquiry</option>
                <option value="Bug Report">Bug Report</option>
                <option value="Feature Suggestion">Feature Suggestion</option>
                <option value="Privacy / Data Request">Privacy / Data Request</option>
                <option value="Advertising / Partnership">Advertising / Partnership</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can help..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 text-white text-sm font-semibold shadow-md shadow-brand-500/25 hover:brightness-110 transition"
            >
              Send Message
            </button>
          </form>

          <section>
            <h2 className="font-display text-lg font-bold tracking-tight mb-2">Reporting a bug</h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              It helps to include which mode you were using (Local WiFi Sharing or a Private
              Room), what device/browser you were on, and what you expected to happen versus what
              actually happened.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold tracking-tight mb-2">Data &amp; legal questions</h2>
            <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              For anything related to how your data is handled, see our{' '}
              <Link to="/privacy" className="text-brand-600 dark:text-brand-400 hover:underline">
                Privacy Policy
              </Link>
              ,{' '}
              <Link to="/terms" className="text-brand-600 dark:text-brand-400 hover:underline">
                Terms &amp; Conditions
              </Link>
              , and{' '}
              <Link to="/disclaimer" className="text-brand-600 dark:text-brand-400 hover:underline">
                Disclaimer
              </Link>
              .
            </p>
          </section>
        </div>
      </LegalPageLayout>
    </>
  );
}
