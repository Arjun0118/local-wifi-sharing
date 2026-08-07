import { Link } from 'react-router-dom';
import ContentPageLayout from '../components/site/ContentPageLayout';
import SEO from '../components/SEO';
import { CONTENT_ROUTES_META } from '../lib/contentRouteMeta';
import { FAQ_CATEGORIES } from '../content/faq';

export default function FaqPage() {
  const meta = CONTENT_ROUTES_META.faq;

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <ContentPageLayout breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }]} ads activePath="/faq">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Frequently Asked Questions</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-xl">
          Everything you might want to know about Local WiFi Share, grouped by topic.
        </p>

        <nav aria-label="FAQ categories" className="flex flex-wrap gap-2 mb-10">
          {FAQ_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="text-xs font-medium px-3 py-1.5 rounded-full glass-card text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition"
            >
              {cat.title}
            </a>
          ))}
        </nav>

        <div className="space-y-12">
          {FAQ_CATEGORIES.map((cat) => (
            <section key={cat.id} id={cat.id} className="scroll-mt-24">
              <h2 className="text-xl font-bold mb-4">{cat.title}</h2>
              <div className="grid gap-3">
                {cat.questions.map((q) => (
                  <div key={q.question} className="glass-card p-4">
                    <h3 className="font-semibold text-sm mb-1.5">{q.question}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{q.answer}</p>
                    {q.relatedSlug && (
                      <Link
                        to={`/features/${q.relatedSlug}`}
                        className="inline-block mt-2 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                      >
                        Learn more →
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </ContentPageLayout>
    </>
  );
}
