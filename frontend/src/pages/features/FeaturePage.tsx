import { Navigate, useParams } from 'react-router-dom';
import FeaturePageLayout from '../../components/site/FeaturePageLayout';
import SEO from '../../components/SEO';
import { CONTENT_ROUTES_META, ContentRouteKey } from '../../lib/contentRouteMeta';
import { getFeatureBySlug, getRelatedFeatures } from '../../content/features';

export default function FeaturePage() {
  const { slug = '' } = useParams();
  const entry = getFeatureBySlug(slug);

  if (!entry) {
    return <Navigate to="/features" replace />;
  }

  const meta = CONTENT_ROUTES_META[`feature-${entry.slug}` as ContentRouteKey];
  const related = getRelatedFeatures(entry);

  return (
    <>
      <SEO title={meta.title} description={meta.description} keywords={meta.keywords} path={meta.routePath} jsonLd={meta.jsonLd} />
      <FeaturePageLayout entry={entry} related={related} />
    </>
  );
}
