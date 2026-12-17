"use client";

import { useEffect } from "react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_URL = "/Chinmay_Bhatt_Resume.pdf";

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
      <div className="modal-panel" style={{ maxWidth: 900 }}>
        <div className="modal-header">
          <span className="modal-title" id="resume-modal-title">
            Chinmay Bhatt — Résumé
          </span>
          <div className="modal-actions">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ height: 32, padding: "0 14px", fontSize: 12.5 }}
            >
              Open PDF ↗
            </a>
            <a
              href={RESUME_URL}
              download="Chinmay_Bhatt_Resume.pdf"
              className="btn btn-primary"
              style={{ height: 32, padding: "0 14px", fontSize: 12.5 }}
            >
              Download PDF ↓
            </a>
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

        <div className="modal-body" style={{ padding: 12 }}>
          <iframe
            src={`${RESUME_URL}#toolbar=1`}
            title="Chinmay Bhatt Résumé PDF"
            style={{
              width: "100%",
              height: "75vh",
              border: "none",
              borderRadius: 8,
              background: "#ffffff",
            }}
          />
        </div>
      </div>
    </div>
  );
}
