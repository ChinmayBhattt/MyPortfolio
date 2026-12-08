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
              <strong>Chinmay Bhatt</strong> — Agentic AI Engineer &amp; Product Manager based in Jaipur, India. Co-Founder of Hacker&apos;s Unity (50,000+ community, 5M+ impressions), Product Manager at Trainzex AI, and Technical Trainer who has mentored 60,000+ students. Global Rank #7 on GitHub.
            </p>
          </div>

          <div className="resume-block">
            <h4>Work Experience</h4>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Hacker&apos;s Unity — Co-Founder</span>
                <span>May 2025 – Present · Jaipur, India</span>
              </div>
              <ul>
                <li>
                  Co-founded and lead a student-focused tech organization with a 50,000+ network across India &amp; UK, generating 5M+ platform impressions.
                </li>
                <li>
                  Organized 10+ National and Global hackathons (HackStorm 1.0, HackVision, CodeWars, WCHL 2025) and 30+ tech events across Jaipur, Mumbai, and Delhi.
                </li>
                <li>
                  Built AI-powered solutions using Python, Agentic AI, LLMs, RAG, LangChain, LangGraph, n8n, Zapier, and Make.
                </li>
                <li>
                  Achieved Global Rank #7 on GitHub and built a 10K+ LinkedIn audience with 250K+ impressions.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Trainzex AI — Product Manager</span>
                <span>Dec 2025 – Present · Jaipur, India</span>
              </div>
              <ul>
                <li>
                  Lead end-to-end development and delivery of AI-powered client products, ERP systems, and AI automation workflows.
                </li>
                <li>
                  Improved technical SEO and collaborated with engineering teams to ship scalable AI-powered websites and digital platforms.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Internmitra — Technical Trainer</span>
                <span>May 2026 – Aug 2026 · Haryana, India</span>
              </div>
              <ul>
                <li>
                  Trained and mentored 60,000+ students in Artificial Intelligence, Web Development, Cybersecurity, and App Development.
                </li>
              </ul>
            </div>

            <div className="resume-item">
              <div className="resume-item-head">
                <span>Nexaboy Solutions — Technical Trainer</span>
                <span>2025 – 2026</span>
              </div>
              <ul>
                <li>
                  Trained students in practical software engineering and AI workflows to build production-ready products.
                </li>
              </ul>
            </div>
          </div>

          <div className="resume-block">
            <h4>Key Projects</h4>
            <div className="resume-item">
              <div className="resume-item-head">
                <span>Harpy AI · GitHub-Issue-Agent · AnveshakAI (ICP) · TxAI Client · Client Reflection Scrap</span>
              </div>
              <p>
                Built autonomous in-app agents (Harpy AI), multi-agent GitHub PR automation with Gemini &amp; LangGraph (GitHub Issue Agent), decentralized on-chain RAG on ICP (AnveshakAI), and client AI/ERP/scraping systems.
              </p>
            </div>
          </div>

          <div className="resume-block" style={{ marginBottom: 0 }}>
            <h4>Education</h4>
            <div className="resume-item" style={{ marginBottom: 0 }}>
              <div className="resume-item-head">
                <span>Arya College of Engineering and IT — BTech in AI &amp; Data Science</span>
                <span>2021 – 2025 · Jaipur, India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
