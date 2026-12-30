import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { navItems, socialLinks, Resume, type SocialLink } from "../../data/constants";
import HoverLink from "../common/HoverLink";
import ScrollProgressBar from "../ui/ScrollProgressBar";

const socialIconMap: Record<SocialLink["id"], React.ReactNode> = {
  linkedin: <AiFillLinkedin aria-hidden="true" />,
  github: <AiFillGithub aria-hidden="true" />,
};

const Navbar = () => {
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = openPathname === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const toggleMenu = () => {
    setOpenPathname((prev) => (prev === location.pathname ? null : location.pathname));
  };

  const closeMenu = () => setOpenPathname(null);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full h-16 text-ink-on-dark transition-[background-color,box-shadow] duration-300 ${scrolled && !isOpen
            ? "bg-primary1/95 backdrop-blur-md shadow-md border-b border-ink-on-dark/10"
            : "bg-primary1"
          }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full"
        >
          <div className="flex items-center justify-between h-full">
            {/* Brand */}
            <div className="flex items-center">
              <Link
                to="/"
                onClick={closeMenu}
                className="flex items-center gap-3 font-bebas text-2xl sm:text-3xl tracking-wide text-ink-on-dark hover:text-primary2-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-sm"
              >
                Carlos Guzman
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 font-caviardreams font-medium text-lg">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <HoverLink
                    key={item.href}
                    to={item.href}
                    name={item.label}
                    aria-current={isActive ? "page" : undefined}
                    className={isActive ? "text-primary2-light" : "text-ink-on-dark"}
                  />
                );
              })}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button
                ref={menuButtonRef}
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation-menu"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="p-2 text-ink-on-dark cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-md"
              >
                <div className="w-7 h-5 relative" aria-hidden="true">
                  <span
                    className={`absolute left-0 block h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                      }`}
                  />
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 block h-0.5 w-full bg-current transition-opacity duration-200 ${isOpen ? "opacity-0" : "opacity-100"
                      }`}
                  />
                  <span
                    className={`absolute left-0 block h-0.5 w-full bg-current transition-all duration-300 ${isOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0"
                      }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </nav>
        <ScrollProgressBar />
      </header>

      {/* Mobile Overlay (sibling outside <header> so backdrop-blur cannot trap position: fixed) */}
      <div
        id="mobile-navigation-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`fixed inset-0 pt-16 bg-linear-to-b from-primary1 to-night z-40 flex flex-col justify-center items-center transition-all duration-300 ease-in-out md:hidden ${isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
      >
        <nav aria-label="Mobile navigation links" className="flex flex-col items-center gap-8 mb-12">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                to={item.href}
                key={item.href}
                onClick={closeMenu}
                tabIndex={isOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                className={`font-bebas text-5xl tracking-wider transition-colors rounded-sm px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 ${isActive
                    ? "text-primary2-light"
                    : "text-ink-on-dark hover:text-primary2-light"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-10 flex flex-col items-center gap-6 w-full px-6">
          <a
            href={Resume}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isOpen ? 0 : -1}
            className="group font-bebas text-2xl text-ink-on-dark tracking-widest rounded-sm px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
          >
            DOWNLOAD RESUME
            <span
              aria-hidden="true"
              className="w-full h-0.5 bg-primary2 block mt-1 origin-center scale-x-[0.33] group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300"
            />
          </a>

          <div className="flex gap-8 text-4xl text-ink-on-dark">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                tabIndex={isOpen ? 0 : -1}
                className="hover:text-primary2-light hover:scale-110 transition-all rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2"
              >
                {socialIconMap[social.id]}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
