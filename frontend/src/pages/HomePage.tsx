import SEO from '../components/SEO';
import { ROUTES_META } from '../lib/routeMeta';
import LandingNavbar from '../components/landing/LandingNavbar';
import HeroSection from '../components/landing/HeroSection';
import AboutSection from '../components/landing/AboutSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import BenefitsSection from '../components/landing/BenefitsSection';
import WorkingSection from '../components/landing/WorkingSection';
import FaqSection from '../components/landing/FaqSection';
import LandingFooter from '../components/landing/LandingFooter';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={ROUTES_META.home.title}
        description={ROUTES_META.home.description}
        keywords={ROUTES_META.home.keywords}
        path={ROUTES_META.home.routePath}
        jsonLd={ROUTES_META.home.jsonLd}
      />

      <LandingNavbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <BenefitsSection />
        <WorkingSection />
        <FaqSection />
      </main>

      <LandingFooter />
    </div>
  );
}
