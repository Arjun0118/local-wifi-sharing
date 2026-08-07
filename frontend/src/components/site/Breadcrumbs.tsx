import { Link } from 'react-router-dom';
import { BreadcrumbItem } from '../../lib/structuredData';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {isLast ? (
                <span aria-current="page" className="text-slate-600 dark:text-slate-300 font-medium">
                  {item.name}
                </span>
              ) : (
                <Link to={item.path} className="hover:text-brand-600 dark:hover:text-brand-400 transition">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
