import { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <Reveal className={`${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">{title}</h2>
      <span className={`section-underline ${isCenter ? 'mx-auto' : 'ml-0'}`} />
      {subtitle && <p className="text-slate-500 dark:text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}
