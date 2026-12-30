import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCertificate,
  FaGraduationCap,
  FaTrophy,
  FaUsers,
} from "react-icons/fa6";
import {
  awardItems,
  certificationItems,
  educationItems,
  leadershipItems,
  type AwardCategory,
} from "../../data/credentialsData";
import Badge, { type BadgeVariant } from "../ui/Badge";

const awardBadgeVariant: Record<AwardCategory, BadgeVariant> = {
  Hackathon: "secondary",
  Scholarship: "primary",
  National: "accent",
  International: "primary",
  Honor: "neutral",
};

const CredentialsSection: React.FC = () => {
  return (
    <section
      id="credentials"
      className="pt-8 bg-surface-stone text-ink scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-card rounded-xl shadow-sm border border-border-subtle overflow-hidden">
          {/* Header */}
          <div className="bg-primary1/5 border-b border-border-subtle px-5 sm:px-6 py-5">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary2-dark mb-1">
              Recognition &amp; Background
            </p>
            <h2 className="text-3xl md:text-4xl font-bebas text-center text-primary1 tracking-wide leading-none">
              Credentials
            </h2>
          </div>

          <div className="p-5 sm:p-8 space-y-10">
            {/* Awards & Scholarships */}
            <div>
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-2.5 mb-5">
                <FaTrophy aria-hidden="true" className="w-4 h-4 text-primary2-dark shrink-0" />
                <h3 className="font-bebas text-2xl text-primary1 tracking-wide leading-none">
                  Awards, Scholarships &amp; Honors
                </h3>
              </div>

              <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {awardItems.map((award) => (
                  <article
                    key={award.id}
                    className="flex flex-col h-full rounded-xl bg-surface-stone/35 border border-border-subtle p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <Badge variant={awardBadgeVariant[award.category]} size="sm">
                        {award.category}
                      </Badge>
                      <span className="text-xs font-semibold text-ink-muted tabular-nums">
                        {award.date}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-primary1 leading-snug">
                      {award.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-semibold text-primary2-dark mt-0.5">
                      {award.issuer}
                    </p>
                    <p className="text-sm text-ink leading-relaxed mt-2 mb-3">
                      {award.description}
                    </p>

                    {award.link && (
                      <div className="mt-auto pt-1">
                        {award.link.external ? (
                          <a
                            href={award.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary1 hover:text-primary2-dark underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
                          >
                            <span>{award.link.label}</span>
                            <FaArrowUpRightFromSquare className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            to={award.link.href}
                            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-primary1 hover:text-primary2-dark underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
                          >
                            <span>{award.link.label}</span>
                            <FaArrowRight
                              className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Leadership & Community */}
            <div>
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-2.5 mb-5">
                <FaUsers aria-hidden="true" className="w-4 h-4 text-primary2-dark shrink-0" />
                <h3 className="font-bebas text-2xl text-primary1 tracking-wide leading-none">
                  Leadership &amp; Community
                </h3>
              </div>

              <div data-reveal-group className="grid grid-cols-1 gap-4">
                {leadershipItems.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl bg-surface-stone/35 border border-border-subtle p-4 sm:p-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-1.5">
                      <div>
                        <h4 className="text-base sm:text-lg font-bold text-primary1 leading-snug">
                          {item.role}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-primary2-dark mt-0.5">
                          {item.organization}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end shrink-0">
                        <span className="text-xs font-semibold text-ink-muted tabular-nums">
                          {item.period}
                        </span>
                        {item.badge && (
                          <Badge variant="secondary" size="sm">
                            {item.badge}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-ink leading-relaxed mt-2">{item.summary}</p>

                    {(item.stats?.length || item.link) && (
                      <div className="mt-3 pt-3 border-t border-border-subtle/70 flex flex-wrap items-center justify-between gap-3">
                        {item.stats && item.stats.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.stats.map((stat) => (
                              <Badge key={stat} variant="neutral" size="sm">
                                {stat}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {item.link &&
                          (item.link.external ? (
                            <a
                              href={item.link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary1 hover:text-primary2-dark underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
                            >
                              <span>{item.link.label}</span>
                              <FaArrowUpRightFromSquare className="w-3 h-3" aria-hidden="true" />
                            </a>
                          ) : (
                            <Link
                              to={item.link.href}
                              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-primary1 hover:text-primary2-dark underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary2 rounded-xs"
                            >
                              <span>{item.link.label}</span>
                              <FaArrowRight
                                className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-2.5 mb-5">
                <FaCertificate aria-hidden="true" className="w-4 h-4 text-primary2-dark shrink-0" />
                <h3 className="font-bebas text-2xl text-primary1 tracking-wide leading-none">
                  Certifications
                </h3>
              </div>

              <div data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {certificationItems.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl bg-surface-stone/35 border border-border-subtle px-4 py-3.5 flex flex-col justify-between gap-1.5"
                  >
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-primary1 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-ink-strong mt-0.5">{cert.issuer}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted pt-1">
                      <span className="tabular-nums font-medium">{cert.date}</span>
                      {cert.credentialId && (
                        <span className="font-mono text-[11px] bg-surface-card border border-border-subtle px-2 py-0.5 rounded">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2.5 border-b border-border-subtle pb-2.5 mb-5">
                <FaGraduationCap aria-hidden="true" className="w-4 h-4 text-primary2-dark shrink-0" />
                <h3 className="font-bebas text-2xl text-primary1 tracking-wide leading-none">
                  Education
                </h3>
              </div>

              <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {educationItems.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl bg-surface-stone/35 border border-border-subtle p-4 sm:p-5"
                  >
                    <p className="text-xs font-semibold text-primary2-dark tabular-nums mb-1">
                      {edu.period}
                    </p>
                    <h4 className="text-base sm:text-lg font-bold text-primary1 leading-snug">
                      {edu.degree}
                    </h4>
                    {edu.emphasis && (
                      <p className="text-sm font-medium text-ink-strong">{edu.emphasis}</p>
                    )}
                    <p className="text-sm text-ink-muted mt-1">
                      {edu.institution} &bull; {edu.location}
                    </p>
                    {edu.honors && (
                      <div className="mt-3">
                        <Badge variant="primary" size="sm">
                          {edu.honors}
                        </Badge>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
