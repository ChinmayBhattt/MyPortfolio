"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { ProjectMockup } from "@/components/ProjectMockup";
import { ResumeModal } from "@/components/ResumeModal";
import {
  CLIENT_PROJECTS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  HERO_STATS,
  PROJECT_INDEX,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function PortfolioPage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="status-badge">
              <span className="status-dot" />
              <span>B.Tech AI &amp; DS · Community, AI &amp; Web</span>
            </div>

            <h1 className="hero-title">
              Chinmay
              <br />
              Bhatt.
            </h1>

            <div className="hero-grid">
              <div>
                <p className="hero-bio">
                  B.Tech student with 1.5 years of practical experience in developer community building, hackathon management, and technical event operations — alongside building AI agents and Next.js web apps. Operations Manager at Hacker&apos;s Unity (<strong>50K+ members &amp; 5M impressions</strong>), Web Dev &amp; SEO Intern at Trainzex AI, and Technical Mentor at NexBora Technologies.
                </p>
                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary">
                    View work ↓
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setResumeOpen(true)}
                  >
                    Resume
                  </button>
                </div>
              </div>

              <div className="stats-card" aria-label="Key Career Metrics">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="stat-cell">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Project Index Strip */}
        <section className="index-strip" aria-label="Project Index">
          <div className="container index-inner">
            <span className="index-label">5 Projects</span>
            <div className="index-items">
              {PROJECT_INDEX.map((item) => (
                <a key={item.label} href={item.href} className="index-link">
                  <span className={`dot dot-${item.dot}`} />
                  {item.label}
                </a>
              ))}
            </div>
            <span className="index-years">2025 — 2026</span>
          </div>
        </section>

        {/* Featured Projects Showcase */}
        <section className="featured-section" id="work">
          <div className="container">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.id}
                id={project.id}
                className={`project-row ${project.reversed ? "reversed" : ""}`}
              >
                <div className="project-content">
                  <div className="project-eyebrow">
                    <span className={`dot dot-${project.dotColor}`} />
                    <span>{project.eyebrow}</span>
                  </div>
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-metrics">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="metric-val">{metric.value}</div>
                        <div className="metric-desc">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="tech-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.ctaHref}
                    target={project.external ? "_blank" : undefined}
                    rel={project.external ? "noopener noreferrer" : undefined}
                    className={`project-cta cta-${project.ctaColor}`}
                  >
                    {project.ctaLabel}
                  </a>
                </div>

                <div className="project-visual">
                  <div className="visual-card">
                    <ProjectMockup type={project.mockupType} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Client Projects Grid */}
        <section className="clients-section" id="clients">
          <div className="container">
            <div className="section-header-label">Client Projects &amp; Shipped Systems</div>
            <div className="clients-grid">
              {CLIENT_PROJECTS.map((client) => (
                <article key={client.id} className="client-card">
                  <div className="client-visual">
                    <ProjectMockup type={client.mockupType} />
                  </div>
                  <div className="client-body">
                    <div className="project-eyebrow">
                      <span className={`dot dot-${client.dotColor}`} />
                      <span>{client.eyebrow}</span>
                    </div>
                    <h3 className="client-title">{client.title}</h3>
                    <p className="client-desc">{client.description}</p>
                    <div className="tech-tags">
                      {client.tags.map((tag) => (
                        <span key={tag} className="tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={client.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`project-cta cta-${client.ctaColor}`}
                    >
                      {client.ctaLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Recognition & Community Highlight */}
        <section className="spotlight-section">
          <div className="container">
            <div className="spotlight-header">
              <span className="section-header-label">Recognition &amp; Community</span>
              <a
                href="https://github.com/ChinmayBhattt"
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight-ext"
              >
                GitHub Profile ↗
              </a>
            </div>

            <div className="spotlight-card">
              <div className="spotlight-meta">
                <span className="pill-latest">Highlight</span>
                <span className="spotlight-topic">Developer Community &amp; Hackathon Operations</span>
              </div>
              <h3 className="spotlight-title">
                50,000+ Members, 5M Impressions &amp; 7 Startups Launched at Hacker&apos;s Unity
              </h3>
              <p className="spotlight-desc">
                Organized 10+ National and International Hackathons (HackStorm, WCHL 2025, ChatGPT Codex Hackathon, SPHINX at MNIT, CodeWars, Code Yudh Chandigarh), hosted 15+ tech events across Jaipur, Mumbai, and Delhi, and established 3 official campus chapters at PCU, S.S. Jain Subodh P.G. College, and Arya College of Engineering.
              </p>
              <div className="spotlight-footer">
                <span>Jun 2025 — Nov 2026 · Jaipur, Mumbai &amp; Delhi</span>
                <a
                  href="https://github.com/ChinmayBhattt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-cta cta-coral"
                >
                  Explore GitHub →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="experience-section" id="experience">
          <div className="container">
            <div className="section-header-label">Experience</div>
            <div className="exp-list">
              {EXPERIENCES.map((exp) => (
                <div key={exp.company} className="exp-row">
                  <div>
                    <div className="exp-company">{exp.company}</div>
                    <span className="exp-company-sub">{exp.subtitle}</span>
                  </div>
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-dates">{exp.dates}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Stack */}
        <section className="skills-section">
          <div className="container">
            <div className="section-header-label">Technical Stack</div>
            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="skill-box">
                  <div className="skill-box-title">{group.title}</div>
                  <div className="skill-box-items">
                    {group.items.map((item) => (
                      <span key={item} className="tech-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer / Contact */}
      <footer className="footer" id="contact">
        <div className="container">
          <h2 className="footer-headline">
            Got an AI or web product to ship?
            <span className="accent">Let&apos;s talk.</span>
          </h2>

          <div className="contact-grid">
            <div>
              <div className="contact-label">Email</div>
              <a href="mailto:chinmaybhatt26@gmail.com" className="contact-val">
                chinmaybhatt26@gmail.com
              </a>
            </div>
            <div>
              <div className="contact-label">GitHub</div>
              <a
                href="https://github.com/ChinmayBhattt"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-val"
              >
                ChinmayBhattt
              </a>
            </div>
            <div>
              <div className="contact-label">Phone</div>
              <a href="tel:+918852924002" className="contact-val">
                +91 8852924002
              </a>
            </div>
            <div>
              <div className="contact-label">Location</div>
              <div className="contact-val">Jaipur, India</div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© Chinmay Bhatt, 2026</span>
            <span>Designed and built in India</span>
          </div>
        </div>
      </footer>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
