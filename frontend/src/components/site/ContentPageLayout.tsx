import { ReactNode } from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import Breadcrumbs from './Breadcrumbs';
import AdSlot from '../ads/AdSlot';
import { BreadcrumbItem } from '../../lib/structuredData';

interface ContentPageLayoutProps {
  children: ReactNode;
  breadcrumbs: BreadcrumbItem[];
  /** Renders a light 2-slot ad treatment (in-feed + footer). Defaults to no ads — used for trust pages. */
  ads?: boolean;
  activePath?: string;
}

export default function ContentPageLayout({ children, breadcrumbs, ads = false, activePath }: ContentPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader activePath={activePath} />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6">
        <Breadcrumbs items={breadcrumbs} />
        {children}

        {ads && (
          <div className="flex justify-center mt-12">
            <AdSlot slot="in-feed-native" width={728} height={280} />
          </div>
        )}
      </main>

      {ads && (
        <div className="flex justify-center py-4">
          <AdSlot slot="footer-responsive" width={970} height={90} label="Footer Responsive Ad" />
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
