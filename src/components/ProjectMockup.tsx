import type { ClientProject, FeaturedProject } from "@/data/portfolio";

type MockupType = FeaturedProject["mockupType"] | ClientProject["mockupType"];

export function ProjectMockup({ type }: { type: MockupType }) {
  if (type === "hackers-unity") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>hackersunity · Team &amp; Operations</span>
          <span>50K+ Members</span>
        </div>
        <div style={{ padding: 0, overflow: "hidden" }}>
          <img
            src="https://res.cloudinary.com/p6qljeni/image/upload/v1793189942/hackers-unity/team/HuTeam.jpg"
            alt="Hacker's Unity Team"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    );
  }

  if (type === "harpy-ai") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>harpy-ai · Harness Agent</span>
          <span>Workers AI</span>
        </div>
        <div className="mock-body">
          <div className="mock-badge-row">
            <span className="mock-chip coral">@cf/qwen/qwen3.8-27b</span>
            <span className="mock-chip green">gemma-4-26b-a4b-it</span>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>AI version control &amp; token activity sync</span>
              <code>git.sync()</code>
            </div>
            <div className="mock-list-item">
              <span>Code explorer for projects &amp; libraries</span>
              <code>workspace.scan()</code>
            </div>
            <div className="mock-list-item">
              <span>Chrome DevTools Protocol (CDP) controller</span>
              <code>cdp.control()</code>
            </div>
            <div className="mock-list-item">
              <span>Canvas tools &amp; zero-dep OCR scanner</span>
              <span className="mock-chip green">Docs &amp; Images</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "github-issue-agent") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>github-issue-agent · LangGraph</span>
          <span>PR Ready</span>
        </div>
        <div className="mock-body">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <strong>Triage</strong>
              <span>Priority ranked</span>
            </div>
            <div className="mock-kpi">
              <strong>Trace</strong>
              <span>Bug localized</span>
            </div>
            <div className="mock-kpi">
              <strong>Patch</strong>
              <span>Tested &amp; PR</span>
            </div>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>Classify GitHub issues by priority</span>
              <span className="mock-chip purple">Gemini</span>
            </div>
            <div className="mock-list-item">
              <span>Trace bugs to relevant source files</span>
              <span className="mock-chip">LangGraph</span>
            </div>
            <div className="mock-list-item">
              <span>Automate patch, test &amp; pull request</span>
              <span className="mock-chip green">PR Opened</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "staycation-villas") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>staycation-villas · Next.js &amp; Supabase</span>
          <span>Live</span>
        </div>
        <div className="mock-body">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <strong>Next.js</strong>
              <span>React UI</span>
            </div>
            <div className="mock-kpi">
              <strong>Razorpay</strong>
              <span>Bookings</span>
            </div>
            <div className="mock-kpi">
              <strong>SEO</strong>
              <span>Metadata</span>
            </div>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>Online villa booking payments &amp; Resend emails</span>
              <span className="mock-chip amber">Razorpay</span>
            </div>
            <div className="mock-list-item">
              <span>Destination names in page metadata</span>
              <span className="mock-chip green">On-Page SEO</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-window">
      <div className="mock-topbar">
        <div className="mock-dots">
          <span />
          <span />
          <span />
        </div>
        <span>reflection-scrap-solutions · Next.js</span>
        <span>Indexed</span>
      </div>
      <div className="mock-body">
        <div className="mock-badge-row">
          <span className="mock-chip green">Scrap Pickup Form</span>
          <span className="mock-chip">XML Sitemap</span>
        </div>
        <div className="mock-list">
          <div className="mock-list-item">
            <span>Customer scrap pickup request workflow</span>
            <code>supabase + resend</code>
          </div>
          <div className="mock-list-item">
            <span>Search engine service page indexing</span>
            <span className="mock-chip green">sitemap.xml</span>
          </div>
        </div>
      </div>
    </div>
  );
}
