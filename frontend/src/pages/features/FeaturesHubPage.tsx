import { Link } from 'react-router-dom';
import ContentPageLayout from '../../components/site/ContentPageLayout';
import SEO from '../../components/SEO';
import { CONTENT_ROUTES_META } from '../../lib/contentRouteMeta';
import { FEATURES } from '../../content/features';

export default function FeaturesHubPage() {
  return (
    <>
      <SEO
        title={CONTENT_ROUTES_META.featuresHub.title}
        description={CONTENT_ROUTES_META.featuresHub.description}
        keywords={CONTENT_ROUTES_META.featuresHub.keywords}
        path={CONTENT_ROUTES_META.featuresHub.routePath}
        jsonLd={CONTENT_ROUTES_META.featuresHub.jsonLd}
      />
      <ContentPageLayout breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }]} activePath="/features">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Features</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xl">
          Everything Local WiFi Share can do — from zero-setup local sharing to password-protected
          private rooms, real-time chat, and file, image, and video sharing.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {FEATURES.map((f) => (
            <Link
              key={f.slug}
              to={`/features/${f.slug}`}
              className="glass-card p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-3xl mb-3" aria-hidden>{f.icon}</div>
              <h2 className="text-lg font-bold mb-1.5">{f.h1}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">{f.heroTagline}</p>
              <span className="inline-flex items-center gap-1 mt-3 text-brand-600 dark:text-brand-400 text-sm font-semibold">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </ContentPageLayout>
    </>
  );
}
