import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LanRoomPage from './pages/LanRoomPage';
import PrivateRoomLanding from './pages/PrivateRoomLanding';
import PrivateRoomInvitePage from './pages/PrivateRoomInvitePage';
import NotFoundPage from './pages/NotFoundPage';
import RouteLoadingFallback from './components/site/RouteLoadingFallback';

const FeaturesHubPage = lazy(() => import('./pages/features/FeaturesHubPage'));
const FeaturePage = lazy(() => import('./pages/features/FeaturePage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const DisclaimerPage = lazy(() => import('./pages/DisclaimerPage'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/wifi" element={<LanRoomPage />} />
      <Route path="/room" element={<PrivateRoomLanding />} />
      <Route path="/room/:roomId" element={<PrivateRoomInvitePage />} />

      <Route
        path="/features"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <FeaturesHubPage />
          </Suspense>
        }
      />
      <Route
        path="/features/:slug"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <FeaturePage />
          </Suspense>
        }
      />

      <Route
        path="/how-it-works"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <HowItWorksPage />
          </Suspense>
        }
      />

      <Route
        path="/faq"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <FaqPage />
          </Suspense>
        }
      />

      <Route
        path="/about"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <AboutPage />
          </Suspense>
        }
      />
      <Route
        path="/contact"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <ContactPage />
          </Suspense>
        }
      />
      <Route
        path="/privacy"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <PrivacyPage />
          </Suspense>
        }
      />
      <Route
        path="/terms"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <TermsPage />
          </Suspense>
        }
      />
      <Route
        path="/disclaimer"
        element={
          <Suspense fallback={<RouteLoadingFallback />}>
            <DisclaimerPage />
          </Suspense>
        }
      />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
