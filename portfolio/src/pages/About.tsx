import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AboutIntro from "../components/sections/AboutIntro";
import CredentialsSection from "../components/sections/CredentialsSection";
import BlogSection from "../components/sections/BlogSection";

const About = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <AboutIntro />
      <CredentialsSection />
      <BlogSection />
    </>
  );
};

export default About;
