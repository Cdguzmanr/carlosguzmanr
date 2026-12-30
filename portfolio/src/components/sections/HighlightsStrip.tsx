import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { highlightMetrics, type HighlightMetric } from "../../data/credentialsData";

const renderMetricCard = (metric: HighlightMetric) => {
  const cardBody = (
    <>
      <span className="font-bebas text-4xl sm:text-5xl text-primary1 tracking-wide tabular-nums leading-none">
        {metric.value}
      </span>
      <span className="mt-1.5 text-sm sm:text-base font-bold text-ink-strong leading-snug">
        {metric.label}
      </span>
      <span className="mt-1 text-xs sm:text-sm text-ink-muted leading-snug">
        {metric.context}
      </span>
    </>
  );

  const sharedClassName =
    "group flex flex-col items-start h-full rounded-xl bg-surface-card/85 border border-border-subtle px-5 py-4 sm:px-6 sm:py-5 shadow-xs transition-[border-color,box-shadow,transform] duration-200 hover:border-primary2/60 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2";

  if (!metric.to) {
    return <div className={sharedClassName}>{cardBody}</div>;
  }

  if (metric.to.startsWith("#")) {
    return (
      <a href={metric.to} className={sharedClassName}>
        {cardBody}
      </a>
    );
  }

  return (
    <Link to={metric.to} className={sharedClassName}>
      {cardBody}
    </Link>
  );
};

const HighlightsStrip: React.FC = () => {
  return (
    <section
      id="highlights"
      data-reveal-ignore
      aria-label="Career highlights"
      className="relative bg-surface-sand py-10 sm:py-12 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-bebas text-3xl sm:text-4xl text-primary1 tracking-wide leading-none">
              Highlights
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              Some results and milestones from recent internships, campus work, and hackathons.
            </p>
          </div>

          <Link
            to="/about#credentials"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary1 hover:text-primary2-dark transition-colors w-fit shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
          >
            <span>Scholarships, awards &amp; more</span>
            <FaArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {highlightMetrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="h-full"
            >
              {renderMetricCard(metric)}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighlightsStrip;
