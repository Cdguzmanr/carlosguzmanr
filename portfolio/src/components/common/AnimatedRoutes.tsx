import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, type Transition } from 'framer-motion';
import { useScrollToTop } from '../../hooks/useScrollToTop';

const Home = lazy(() => import('../../pages/Home'));
const Projects = lazy(() => import('../../pages/Projects'));
const ProjectDetail = lazy(() => import('../../pages/ProjectDetail'));
const About = lazy(() => import('../../pages/About'));

const pageTransition: Transition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.3,
};

const PageFallback: React.FC = () => (
  <div
    className="min-h-[calc(100svh-4rem)] w-full bg-surface-stone flex items-center justify-center"
    role="status"
    aria-live="polite"
  >
    <span className="sr-only">Loading page…</span>
    <div
      aria-hidden="true"
      className="h-8 w-8 rounded-full border-2 border-primary1/20 border-t-primary1 animate-spin"
    />
  </div>
);

interface PageWrapperProps {
  children: React.ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={pageTransition}
      className="w-full"
    >
      <Suspense fallback={<PageFallback />}>{children}</Suspense>
    </motion.div>
  );
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const scrollToTop = useScrollToTop();

  return (
    <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/projects"
          element={
            <PageWrapper>
              <Projects />
            </PageWrapper>
          }
        />
        <Route
          path="/project/:slug"
          element={
            <PageWrapper>
              <ProjectDetail />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;