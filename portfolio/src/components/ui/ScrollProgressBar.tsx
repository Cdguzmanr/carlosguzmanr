import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-linear-to-r from-primary2 via-primary2-light to-primary2 z-50"
    />
  );
};

export default ScrollProgressBar;
