// src/App.tsx
import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import AnimatedRoutes from './components/common/AnimatedRoutes';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

function App() {
    useScrollReveal();

    return (
        <MotionConfig reducedMotion="user">
            <BrowserRouter>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-surface-card focus:text-primary1 focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary2"
                >
                    Skip to main content
                </a>

                <Navbar />

                <main id="main-content" tabIndex={-1} className="focus:outline-none">
                    <AnimatedRoutes />
                </main>

                <Footer />
            </BrowserRouter>
        </MotionConfig>
    );
}

export default App;