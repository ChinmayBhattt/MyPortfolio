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
          <span>hackersunity.in · Platform Overview</span>
          <span>Live</span>
        </div>
        <div className="mock-body">
          <div className="mock-badge-row">
            <span className="mock-chip">50,000+ Builders</span>
            <span className="mock-chip green">5M+ Impressions</span>
            <span className="mock-chip purple">India &amp; UK</span>
          </div>
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <strong>10+</strong>
              <span>Hackathons</span>
            </div>
            <div className="mock-kpi">
              <strong>30+</strong>
              <span>Tech Events</span>
            </div>
            <div className="mock-kpi">
              <strong>3 Cities</strong>
              <span>JAI · BOM · DEL</span>
            </div>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>
                <strong>WCHL 2025</strong> · Global Hackathon
              </span>
              <span className="mock-chip green">Shipped</span>
            </div>
            <div className="mock-list-item">
              <span>
                <strong>HackStorm 1.0 &amp; HackVision</strong>
              </span>
              <span className="mock-chip">National</span>
            </div>
            <div className="mock-list-item">
              <span>
                <strong>CodeWars</strong> · Student Builder League
              </span>
              <span className="mock-chip amber">Active</span>
            </div>
          </div>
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
          <span>harpy-agentic-ai · Execution Runtime</span>
          <span>Running</span>
        </div>
        <div className="mock-body">
          <div className="mock-badge-row">
            <span className="mock-chip coral">Beyond Chat Box</span>
            <span className="mock-chip green">Authenticated Session</span>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>1. Authenticate into target web app</span>
              <code>auth.verify()</code>
            </div>
            <div className="mock-list-item">
              <span>2. Plan multi-step UI &amp; API actions</span>
              <code>agent.plan()</code>
            </div>
            <div className="mock-list-item">
              <span>3. Execute workflow inside live session</span>
              <code>task.complete()</code>
            </div>
            <div className="mock-list-item">
              <span>4. Verify state &amp; return structured result</span>
              <span className="mock-chip green">Done</span>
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
          <span>github-issue-agent · /jobs/42</span>
          <span>PR Opened</span>
        </div>
        <div className="mock-body">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <strong>Triage</strong>
              <span>Issue #108 parsed</span>
            </div>
            <div className="mock-kpi">
              <strong>Patch</strong>
              <span>3 files modified</span>
            </div>
            <div className="mock-kpi">
              <strong>Tests</strong>
              <span>14/14 passing</span>
            </div>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>
                <code>jobs/[id]</code> Live Log &amp; Diff Inspector
              </span>
              <span className="mock-chip purple">LangGraph</span>
            </div>
            <div className="mock-list-item">
              <span>
                <code>repos/</code> Connected Repository Manager
              </span>
              <span className="mock-chip">Synced</span>
            </div>
            <div className="mock-list-item">
              <span>
                <code>pull-requests/</code> Audit Tracker
              </span>
              <span className="mock-chip green">PR #109 Ready</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "anveshak-ai") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>anveshak-ai · ICP Canister Node</span>
          <span>On-Chain</span>
        </div>
        <div className="mock-body">
          <div className="mock-badge-row">
            <span className="mock-chip green">Internet Computer Protocol</span>
            <span className="mock-chip">Zero-Leak Privacy</span>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>
                <strong>Domain Ingestion</strong> · Custom docs &amp; context
              </span>
              <code>rag.index()</code>
            </div>
            <div className="mock-list-item">
              <span>
                <strong>Decentralized Inference</strong> · Canister compute
              </span>
              <code>icp.query()</code>
            </div>
            <div className="mock-list-item">
              <span>
                <strong>Personalized Expert</strong> · Verified citations
              </span>
              <span className="mock-chip green">Active</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "txai-client") {
    return (
      <div className="mock-window">
        <div className="mock-topbar">
          <div className="mock-dots">
            <span />
            <span />
            <span />
          </div>
          <span>txai-client · Trainzex AI</span>
          <span>Production</span>
        </div>
        <div className="mock-body">
          <div className="mock-kpi-row">
            <div className="mock-kpi">
              <strong>ERP</strong>
              <span>Workflows</span>
            </div>
            <div className="mock-kpi">
              <strong>SEO</strong>
              <span>Growth</span>
            </div>
            <div className="mock-kpi">
              <strong>AI</strong>
              <span>Automation</span>
            </div>
          </div>
          <div className="mock-list">
            <div className="mock-list-item">
              <span>Automated client operations &amp; reporting</span>
              <span className="mock-chip amber">Shipped</span>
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
        <span>client-reflection-scrap · Pipeline</span>
        <span>Automated</span>
      </div>
      <div className="mock-body">
        <div className="mock-badge-row">
          <span className="mock-chip green">Data Extraction</span>
          <span className="mock-chip">Structured JSON</span>
        </div>
        <div className="mock-list">
          <div className="mock-list-item">
            <span>Target crawl &amp; reflection parser</span>
            <code>scrap.run()</code>
          </div>
          <div className="mock-list-item">
            <span>Automated intelligence export</span>
            <span className="mock-chip green">Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
