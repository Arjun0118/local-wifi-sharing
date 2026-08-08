import { ReactNode } from 'react';
import LegalHeader from './LegalHeader';
import LegalFooter from './LegalFooter';

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  description?: string;
  lastUpdated?: string;
  children: ReactNode;
}

export default function LegalPageLayout({ eyebrow, title, description, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <LegalHeader />

      <div className="px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="section-eyebrow">{eyebrow}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mt-3">{title}</h1>
          <span className="section-underline" />
          {description && (
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">{description}</p>
          )}
          {lastUpdated && (
            <p className="inline-flex items-center gap-1.5 mt-5 text-xs font-medium text-slate-500 dark:text-slate-400 bg-white/60 dark:bg-slate-800/60 border border-white/40 dark:border-slate-700/50 rounded-full px-3.5 py-1.5">
              Last updated: {lastUpdated}
            </p>
          )}
        </div>
      </div>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 pb-16">
        <div className="glass-card p-6 sm:p-10">{children}</div>
      </main>

      <LegalFooter />
    </div>
  );
}
