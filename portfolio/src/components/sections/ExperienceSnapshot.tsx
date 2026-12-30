import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaFileLines, FaLocationDot } from "react-icons/fa6";
import { experienceItems, resumePath } from "../../data/credentialsData";
import Badge from "../ui/Badge";

const ExperienceSnapshot: React.FC = () => {
  const featuredRoles = experienceItems.filter((item) => item.featured);
  const additionalRoles = experienceItems.filter((item) => !item.featured);

  return (
    <section
      id="experience"
      data-reveal-ignore
      className="relative py-16 sm:py-20 bg-surface-paper text-ink overflow-x-clip scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary2-dark mb-1.5">
              Career Snapshot
            </p>
            <h2 className="font-bebas text-4xl sm:text-5xl text-primary1 tracking-wide leading-none">
              Experience
            </h2>
          </div>
          <p className="text-ink-muted text-sm sm:text-base max-w-md">
            Full-stack engineering, automated testing, and applied data analysis across enterprise
            and public-sector teams.
          </p>
        </motion.div>

        {/* Core Engineering Timeline */}
        <div className="relative space-y-5 sm:space-y-6 md:pl-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-2.5 top-3 bottom-3 w-px bg-border-default"
          />

          {featuredRoles.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl bg-surface-card border border-border-subtle p-5 sm:p-6 shadow-xs hover:shadow-md hover:border-border-default transition-[box-shadow,border-color] duration-200"
            >
              {/* Timeline marker on md+ */}
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[27px] top-7 w-3 h-3 rounded-full bg-primary1 ring-4 ring-surface-paper"
              />

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-bebas text-2xl sm:text-[1.75rem] text-primary1 tracking-wide leading-tight">
                    {item.role}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-ink-strong">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:flex-col sm:items-end text-xs sm:text-sm text-ink-muted shrink-0">
                  <span className="font-semibold text-primary2-dark tabular-nums">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FaLocationDot className="w-3 h-3 text-ink-muted/80" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-1.5 text-sm sm:text-[0.95rem] text-ink leading-relaxed list-disc pl-5 mb-4">
                {item.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="neutral" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Earlier & Concurrent Roles (compact scan) */}
        {additionalRoles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 pt-8 border-t border-border-default/70"
          >
            <h3 className="font-bebas text-xl text-ink-strong tracking-wide mb-4">
              Earlier &amp; Campus Roles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {additionalRoles.map((role) => (
                <div
                  key={role.id}
                  className="rounded-xl bg-surface-card/75 border border-border-subtle px-4 py-3.5"
                >
                  <p className="text-sm font-bold text-primary1 leading-snug">{role.role}</p>
                  <p className="text-xs font-medium text-ink-strong mt-0.5">{role.organization}</p>
                  <p className="text-xs text-ink-muted mt-1 tabular-nums">{role.period}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Recruiter Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary1 px-6 py-3 text-sm font-bold uppercase tracking-wider text-ink-on-dark shadow-sm hover:bg-primary1-deep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
          >
            <FaFileLines aria-hidden="true" className="w-4 h-4" />
            <span>View Full Resume (PDF)</span>
          </a>

          <Link
            to="/about#credentials"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-surface-card border border-border-default px-6 py-3 text-sm font-semibold text-primary1 hover:border-primary1 hover:bg-primary1-soft/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 focus-visible:ring-offset-2"
          >
            <span>See Awards &amp; Education</span>
            <FaArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSnapshot;
