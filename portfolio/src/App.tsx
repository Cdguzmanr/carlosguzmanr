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
                <Navbar />

                <AnimatedRoutes />

                <Footer />
            </BrowserRouter>
        </MotionConfig>
    );
}

export default App;