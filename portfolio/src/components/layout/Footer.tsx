import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegClipboard } from "react-icons/fa";
import { articlesData } from "../../data/articlesData";
import { Email } from "../../data/constants";
import HoverLink from "../common/HoverLink";

const Footer = () => {
  const [isCopied, setIsCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(Email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = Email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setIsCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setIsCopied(false);
        copyTimeoutRef.current = null;
      }, 2000);
    }
  };

  return (
    <footer
      id="footer"
      className="bg-linear-to-b from-primary2-dark to-primary2-deep py-10 md:py-12 text-ink-on-dark font-caviardreams"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* About */}
          <div className="lg:col-span-5">
            <h2 className="text-ink-on-dark font-bebas text-3xl tracking-wide mb-3">
              About
            </h2>
            <p className="text-ink-on-dark leading-relaxed text-sm sm:text-base">
              I am a driven individual who has embraced challenges from a young age, serving in
              leadership roles and participating in cooperative education programs. My academic
              excellence and extensive extra-curricular work have earned me scholarships and
              recognition, fueling my passion for becoming an exceptional professional in software
              development.
            </p>
          </div>

          {/* Contact Me */}
          <div id="Contact" className="lg:col-span-4">
            <h2 className="text-ink-on-dark font-bebas text-3xl tracking-wide mb-3">
              Contact Me
            </h2>
            <div className="w-full max-w-sm">
              <p className="text-ink-on-dark text-sm sm:text-base pb-2">
                Email Address:
              </p>
              <button
                type="button"
                onClick={handleCopy}
                id="email-copy-text"
                aria-label={`Copy email address ${Email}`}
                className="group flex items-center justify-between gap-3 w-full rounded-lg px-3 py-3 text-left text-sm text-ink-on-dark border border-primary1 bg-primary1 hover:bg-night hover:border-night transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
              >
                <span className="min-w-0 truncate">{Email}</span>

                <span
                  aria-live="polite"
                  className="shrink-0 inline-flex items-center justify-center rounded-md py-1.5 px-2.5 border border-primary2/40 bg-night/25 text-ink-on-dark group-hover:bg-primary2 group-hover:text-night group-hover:border-primary2 transition-colors duration-300"
                >
                  <FaRegClipboard
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 mr-1.5 ${
                      isCopied ? "text-primary2-light group-hover:text-night" : ""
                    }`}
                  />
                  <span
                    className={`text-xs font-semibold ${
                      isCopied ? "text-primary2-light group-hover:text-night" : ""
                    }`}
                  >
                    {isCopied ? "Copied" : "Copy"}
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Featured In */}
          <div className="md:col-span-2 lg:col-span-3">
            <h2 className="text-ink-on-dark font-bebas text-3xl tracking-wide mb-3">
              Featured In
            </h2>
            <ul className="list-none space-y-2.5 text-ink-on-dark">
              {articlesData.map((article) => (
                <li key={article.link} className="w-fit">
                  <HoverLink
                    to={article.link}
                    name={article.title}
                    target="_blank"
                    className="text-ink-on-dark text-sm sm:text-base"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-ink-on-dark/30" />

        <div className="flex justify-center items-center text-center">
          <p className="text-ink-on-dark text-sm">
            &copy; {new Date().getFullYear()} All Rights Reserved by{" "}
            <Link
              to="/"
              className="font-semibold text-ink-on-dark underline decoration-ink-on-dark/50 underline-offset-4 hover:decoration-ink-on-dark transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-on-dark"
            >
              Carlos Guzman
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
