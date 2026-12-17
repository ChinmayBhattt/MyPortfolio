"use client";

import { useEffect } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <span className="modal-title" id="resume-modal-title">
            Chinmay Bhatt — Résumé
          </span>
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              style={{ height: 32, padding: "0 14px", fontSize: 12.5 }}
              onClick={() => window.print()}
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close résumé modal"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="resume-block">
            <h4>Summary</h4>
            <p>
              <strong>Chinmay Bhatt</strong> — B.Tech Student with 1.5 Years of Practical Experience in Developer Community building, Hackathon Management and Technical Event Operations.
            </p>
          </div>

          <div className="resume-block">
            <h4>Work Experience</h4>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Hacker&apos;s Unity — Operations Manager</span>
                <span>6 Jun 2025 – 28 Nov 2026 · Jaipur, India</span>
              </div>
              <ul>
                <li>
                  Organized 10+ National and International Hackathons, including HackStorm, WCHL 2025, the ChatGPT Codex Hackathon, SPHINX at MNIT, CodeWars and Code Yudh Chandigarh.
                </li>
                <li>
                  Hosted 15+ tech events across Jaipur, Mumbai and Delhi and mentored student teams at 2 hackathons.
                </li>
                <li>
                  Established 3 campus clubs (official chapters) at Pimpri Chinchwad University (PCU), S.S. Jain Subodh P.G. College and Arya College of Engineering (ACE).
                </li>
                <li>
                  Helped grow the network to 50,000+ members. Events and campus outreach contributed to 5 million impressions across Hacker&apos;s Unity platforms.
                </li>
                <li>
                  Supported the launch of 7 startups through the community&apos;s network of developers and mentors.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Trainzex AI — Web Development and SEO Intern</span>
                <span>Dec 2025 – Feb 2026 · Jaipur, India</span>
              </div>
              <ul>
                <li>
                  Built two client websites with Next.js and React, using Supabase for data storage and Resend for email.
                </li>
                <li>
                  Staycation Villas: Integrated Razorpay so guests could pay for villa bookings online, and improved on-page SEO for villa searches by including destination names in page metadata.
                </li>
                <li>
                  Reflection Scrap Solutions LLP: Built a form for customers to request scrap pickups, and added an XML sitemap to help search engines discover and index the company&apos;s service pages.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>NexBora Technologies — Technical Mentor</span>
                <span>1 Jun 2026 – 30 Jun 2026</span>
              </div>
              <ul>
                <li>
                  Mentored students as they built AI and web projects during a one-month training program.
                </li>
                <li>
                  Guided students in building a school management system (ERP-System-For-School), connecting interfaces to backend services through APIs, storing/retrieving data with databases, and debugging code.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-block">
            <h4>Projects</h4>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>Harpy AI - Harness Agent</span>
                <span>Cloudflare Workers AI, @cf/qwen/qwen3.8-27b, gemma-4-26b-a4b-it, Supabase</span>
              </div>
              <ul>
                <li>
                  Built AI-powered version control, token activity sync and a code explorer for projects, libraries and workspace files.
                </li>
                <li>
                  Added a Chrome DevTools Protocol (CDP) controller, tools to generate and read canvases, and a zero-dependency scanner that uses OCR to read documents and images.
                </li>
              </ul>
            </div>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>GitHub Issue Agent</span>
                <span>Python, LangGraph, Google Gemini</span>
              </div>
              <ul>
                <li>
                  Built AI agents that classify GitHub issues by priority and trace bugs to the relevant source files.
                </li>
                <li>
                  Automated patch generation, testing and the creation of pull requests for review.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-block" style={{ marginBottom: 0 }}>
            <h4>Education</h4>
            <div className="resume-item" style={{ marginBottom: 0 }}>
              <div className="resume-item-head">
                <span>Arya College of Engineering and IT — B.Tech. in Artificial Intelligence and Data Science</span>
                <span>2024 – 2028 · Jaipur, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
