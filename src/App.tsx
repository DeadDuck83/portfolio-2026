import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router';
import ScrollManager from './components/ScrollManager';
import PageTransition from './components/PageTransition';
import ChassisReveal from './components/telemetry/ChassisReveal';
import Home from './pages/Home';
import CaseStudy from './pages/CaseStudy';
import Gallery from './pages/Gallery';
import AvatarGuide from './components/avatar/AvatarGuide';
import GalleryExperiment from './pages/GalleryExperiment';

// an article is a long read with its own media: it loads when someone opens one, not
// with the home page
const Article = lazy(() => import('./pages/Article'));

/**
 * Top-level router.
 *  /                    → Home (hero, career slider, selected work, contact)
 *  /work/:slug          → data-driven case study (plmc, parker-ace, bexa, sage)
 *  /writing/:slug       → data-driven article (some-assembly-required)
 *  /gallery             → unlisted experiments index (not linked from Home)
 *  /gallery/:slug       → isolated experiment (React or HTML)
 *  *                    → back to Home
 *
 * ChassisReveal wraps the site as a liftable cover over the telemetry bay.
 */
export default function App() {
  return (
    <>
    <ChassisReveal>
      <ScrollManager />
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route
            path="/writing/:slug"
            element={
              <Suspense fallback={null}>
                <Article />
              </Suspense>
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/gallery/:slug" element={<GalleryExperiment />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PageTransition>
    </ChassisReveal>
    {/* outside the chassis: a transformed ancestor would break position: fixed */}
    <AvatarGuide />
    </>
  );
}
