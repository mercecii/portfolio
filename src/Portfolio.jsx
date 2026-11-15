import React, { useState, useEffect, useRef } from "react";

const palette = {
  navy: "#0B1F3A",
  paper: "#F7F5F0",
  teal: "#1C7C6B",
  gray: "#8A8270",
  gold: "#D4AF6A",
  hairline: "rgba(11,31,58,0.10)",
};

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, as = "div", style = {} }) {
  const [ref, inView] = useInView();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(14px)",
        transition: `opacity 0.7s cubic-bezier(.2,.7,.2,1) ${delay}s, transform 0.7s cubic-bezier(.2,.7,.2,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

const roles = [
  {
    company: "Coforge",
    sub: "Client: Ameriprise Financial",
    title: "Senior Software Engineer (Technical Lead)",
    start: "Jan 2024",
    end: "Present",
    current: true,
    points: [
      "Owned frontend delivery end-to-end for a financial-services platform, working directly with client stakeholders on requirements and timelines.",
      "Primary owner of CI/CD workflows — build pipelines, PR validation, release processes — and led the migration of pipelines to a newer framework while resolving failures during critical delivery windows.",
      "Designed an AI-assisted engineering knowledge system and reusable Copilot skills to standardize knowledge sharing; now being adopted beyond the original team.",
      "Built Nx generators and automation tooling, including documentation publishing and code-quality reporting, that reduced manual effort and improved consistency across teams.",
      "Led quality and engineering-excellence efforts: SonarQube coverage rollout, technical-debt reduction, and security remediation across multiple applications and repositories.",
      "Designed and modernized a dual-stack end-to-end testing framework, and delivered major platform migrations including Nx and analytics-tag modernization.",
      "Dependable owner during escalations — traced root causes of complex build, security, and deployment issues and shipped sustainable fixes, with clear communication to client leadership.",
    ],
  },
  {
    company: "Paytm",
    sub: "Lending — Postpaid & Personal Loan",
    title: "Software Engineer II",
    start: "Feb 2022",
    end: "Jan 2024",
    current: false,
    metric: "35M+",
    metricLabel: "users supported",
    points: [
      "Owned frontend architecture for Paytm Postpaid from early MVP through production, in a regulated, risk-sensitive environment.",
      "Designed a shared component library (Lerna + Storybook), published via Nexus Artifactory, used across multiple lending applications.",
      "Owned state management and user workflows across onboarding, repayment, and account lifecycle — aligning API contracts with backend and product.",
      "Built an internal customer intelligence dashboard surfacing repayment discipline, identity, and transaction history for risk and operations teams.",
      "Led frontend delivery for a lender migration initiative — multi-stage, state-machine-driven workflows under strict financial sequencing.",
    ],
  },
  {
    company: "Amdocs",
    sub: "Telecommunications platforms",
    title: "Associate Software Engineer",
    start: "Jan 2020",
    end: "Sept 2021",
    current: false,
    points: [
      "Contributed to frontend features for large-scale consumer-facing telecom platforms.",
      "Delivered production changes within cross-functional teams in an established enterprise environment.",
    ],
  },
  {
    company: "Zakapps Technologies",
    sub: "Global retail client",
    title: "Software Developer Trainee",
    start: "2016",
    end: "2017",
    current: false,
    points: [
      "Contributed to enterprise web applications for a global retail client.",
      "Built foundational experience in production-grade development and backend collaboration.",
    ],
  },
];

const skillGroups = [
  { label: "Frontend Platforms", items: ["React", "TypeScript", "JavaScript (ES6+)", "Next.js"] },
  { label: "Platform & Delivery", items: ["CI/CD Pipelines", "PR Validation", "Release Automation", "Nx", "Lerna", "LaunchDarkly"] },
  { label: "System Integration", items: ["API Contract Design", "Micro-frontends", "Module Federation", "RBAC", "WebSockets"] },
  { label: "Quality & Reliability", items: ["Jest", "React Testing Library", "Cypress", "Production Debugging"] },
  { label: "Tooling", items: ["Git", "Storybook", "Shared Component Libraries"] },
];

const projects = [
  {
    name: "Lending Platform Migration Engine",
    desc: "Coordinated a multi-stage, state-machine-driven workflow to migrate active loan customers between lending partners — with strict financial sequencing and zero tolerance for data drift.",
    tags: ["React", "State Machines", "Financial Workflows"],
  },
  {
    name: "Shared Component Library",
    desc: "A Lerna + Storybook component system published internally via Nexus Artifactory, bringing UI consistency and faster delivery across several lending applications at once.",
    tags: ["Lerna", "Storybook", "Design Systems"],
  },
  {
    name: "Customer Intelligence Dashboard",
    desc: "An internal tool giving senior stakeholders a single view of repayment discipline, identity verification, and transaction history — built for risk and operations decision-making.",
    tags: ["React", "Data Visualization", "RBAC"],
  },
];

export default function Portfolio() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  const uptimeLabel = "OPERATIONAL";

  return (
    <div
      style={{
        background: palette.paper,
        color: palette.navy,
        fontFamily: "'Inter', system-ui, sans-serif",
        minHeight: "100vh",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        a { color: inherit; text-decoration: none; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .display { font-family: 'Fraunces', serif; }
        .pulse-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: ${palette.teal};
          box-shadow: 0 0 0 0 rgba(28,124,107,0.5);
          animation: pulse 2.2s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(28,124,107,0.45); }
          70% { box-shadow: 0 0 0 8px rgba(28,124,107,0); }
          100% { box-shadow: 0 0 0 0 rgba(28,124,107,0); }
        }
        .skill-chip {
          border: 1px solid ${palette.hairline};
          transition: border-color 0.25s, transform 0.25s;
        }
        .skill-chip:hover {
          border-color: ${palette.teal};
          transform: translateY(-2px);
        }
        .role-row {
          transition: background 0.3s;
        }
        .role-row:hover {
          background: rgba(11,31,58,0.025);
        }
        .proj-card {
          transition: transform 0.3s cubic-bezier(.2,.7,.2,1), box-shadow 0.3s;
        }
        .proj-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px -18px rgba(11,31,58,0.35);
        }
        .nav-link {
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0; bottom: -4px;
          width: 0%; height: 1px;
          background: ${palette.teal};
          transition: width 0.25s;
        }
        .nav-link:hover::after { width: 100%; }
        @media (prefers-reduced-motion: reduce) {
          .pulse-dot { animation: none; }
          * { transition: none !important; }
        }
        ::selection { background: ${palette.teal}; color: ${palette.paper}; }
        a:focus-visible, button:focus-visible {
          outline: 2px solid ${palette.teal};
          outline-offset: 3px;
          border-radius: 2px;
        }
      `}</style>

      {/* STATUS BAR */}
      <div
        className="mono"
        style={{
          background: palette.navy,
          color: "#C9D4DE",
          fontSize: "11px",
          letterSpacing: "0.06em",
          padding: "9px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span className="pulse-dot" />
          <span>SYSTEM: DEEPAK KUMAR &nbsp;·&nbsp; STATUS: {uptimeLabel} &nbsp;·&nbsp; UPTIME: 6+ YRS PRODUCTION</span>
        </div>
        <div style={{ opacity: 0.7 }}>PATNA, IN &nbsp;·&nbsp; {time.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" })}</div>
      </div>

      {/* NAV */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(247,245,240,0.92)",
          backdropFilter: "blur(8px)",
          borderBottom: `1px solid ${palette.hairline}`,
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="display" style={{ fontWeight: 600, fontSize: "18px" }}>
          DK
        </span>
        <div style={{ display: "flex", gap: "28px", fontSize: "14px", fontWeight: 500 }}>
          <a className="nav-link" href="#experience">Experience</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#skills">Skills</a>
          <a className="nav-link" href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <header style={{ maxWidth: "920px", margin: "0 auto", padding: "88px 24px 72px" }}>
        <Reveal>
          <div
            className="mono"
            style={{
              color: palette.teal,
              fontSize: "13px",
              letterSpacing: "0.08em",
              marginBottom: "20px",
              textTransform: "uppercase",
            }}
          >
            Senior Software Engineer · Fintech Systems
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1
            className="display"
            style={{
              fontSize: "clamp(40px, 6vw, 68px)",
              fontWeight: 600,
              lineHeight: 1.05,
              margin: "0 0 24px",
              letterSpacing: "-0.01em",
            }}
          >
            Deepak Kumar builds the systems<br />you trust with your money.
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p style={{ fontSize: "19px", lineHeight: 1.6, color: "#3A4654", maxWidth: "640px", margin: "0 0 36px" }}>
            End-to-end ownership of business-critical frontend platforms, backend integrations,
            and CI/CD pipelines — across financial-grade applications serving{" "}
            <span className="mono" style={{ color: palette.navy, fontWeight: 600 }}>35M+</span> users.
            Calm under pressure. Predictable on delivery.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a
              href="#contact"
              style={{
                background: palette.navy,
                color: palette.paper,
                padding: "13px 26px",
                borderRadius: "3px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Get in touch
            </a>
            <a
              href="#experience"
              style={{
                border: `1px solid ${palette.navy}`,
                padding: "13px 26px",
                borderRadius: "3px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              View track record
            </a>
          </div>
        </Reveal>
      </header>

      {/* METRICS STRIP */}
      <Reveal>
        <div
          style={{
            borderTop: `1px solid ${palette.hairline}`,
            borderBottom: `1px solid ${palette.hairline}`,
            maxWidth: "920px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          }}
        >
          {[
            { n: "6+", l: "Years in production systems" },
            { n: "35M+", l: "Users on systems owned" },
            { n: "4", l: "Companies across fintech, telecom & retail" },
            { n: "2020", l: "MCA, BIT Mesra" },
          ].map((m, i) => (
            <div
              key={m.l}
              style={{
                padding: "28px 24px",
                borderLeft: i === 0 ? "none" : `1px solid ${palette.hairline}`,
              }}
            >
              <div className="mono" style={{ fontSize: "26px", fontWeight: 600, color: palette.teal }}>
                {m.n}
              </div>
              <div style={{ fontSize: "13px", color: palette.gray, marginTop: "4px" }}>{m.l}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* EXPERIENCE LEDGER */}
      <section id="experience" style={{ maxWidth: "920px", margin: "0 auto", padding: "96px 24px" }}>
        <Reveal>
          <div className="mono" style={{ color: palette.teal, fontSize: "13px", letterSpacing: "0.08em", marginBottom: "10px" }}>
            TRACK RECORD
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display" style={{ fontSize: "36px", fontWeight: 600, margin: "0 0 56px" }}>
            Experience
          </h2>
        </Reveal>

        {roles.map((role, i) => (
          <Reveal key={role.company} delay={i * 0.05}>
            <div
              className="role-row"
              style={{
                display: "grid",
                gridTemplateColumns: "140px 4px 1fr",
                gap: "0 28px",
                padding: "28px 12px",
                borderTop: i === 0 ? "none" : `1px solid ${palette.hairline}`,
              }}
            >
              <div className="mono" style={{ fontSize: "13px", color: palette.gray, paddingTop: "4px" }}>
                {role.start} —<br />{role.end}
              </div>
              <div style={{ background: role.current ? palette.teal : palette.hairline, borderRadius: "2px" }} />
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap", marginBottom: "4px" }}>
                  <h3 className="display" style={{ fontSize: "22px", fontWeight: 600, margin: 0 }}>
                    {role.company}
                  </h3>
                  {role.current && (
                    <span
                      className="mono"
                      style={{
                        fontSize: "10px",
                        color: palette.teal,
                        border: `1px solid ${palette.teal}`,
                        borderRadius: "20px",
                        padding: "2px 8px",
                        letterSpacing: "0.05em",
                      }}
                    >
                      CURRENT
                    </span>
                  )}
                </div>
                <div style={{ fontSize: "14px", color: palette.gray, marginBottom: "2px" }}>{role.sub}</div>
                <div style={{ fontSize: "15px", fontWeight: 600, marginBottom: "16px" }}>{role.title}</div>
                {role.metric && (
                  <div style={{ marginBottom: "14px" }}>
                    <span className="mono" style={{ fontSize: "20px", fontWeight: 600, color: palette.teal }}>
                      {role.metric}
                    </span>
                    <span style={{ fontSize: "13px", color: palette.gray, marginLeft: "8px" }}>{role.metricLabel}</span>
                  </div>
                )}
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {role.points.map((p) => (
                    <li
                      key={p}
                      style={{
                        fontSize: "15px",
                        lineHeight: 1.65,
                        color: "#3A4654",
                        marginBottom: "10px",
                        paddingLeft: "16px",
                        borderLeft: `2px solid ${palette.hairline}`,
                      }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ background: palette.navy, color: palette.paper, padding: "96px 24px" }}>
        <div style={{ maxWidth: "920px", margin: "0 auto" }}>
          <Reveal>
            <div className="mono" style={{ color: palette.gold, fontSize: "13px", letterSpacing: "0.08em", marginBottom: "10px" }}>
              SELECTED WORK
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="display" style={{ fontSize: "36px", fontWeight: 600, margin: "0 0 48px" }}>
              Projects
            </h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.07}>
                <div
                  className="proj-card"
                  style={{
                    background: "rgba(247,245,240,0.04)",
                    border: "1px solid rgba(247,245,240,0.12)",
                    borderRadius: "6px",
                    padding: "28px 24px",
                    height: "100%",
                  }}
                >
                  <h3 className="display" style={{ fontSize: "19px", fontWeight: 600, margin: "0 0 12px" }}>
                    {p.name}
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: 1.6, color: "#C9D4DE", margin: "0 0 18px" }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="mono"
                        style={{
                          fontSize: "11px",
                          color: palette.gold,
                          border: `1px solid rgba(212,175,106,0.4)`,
                          borderRadius: "3px",
                          padding: "3px 8px",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ maxWidth: "920px", margin: "0 auto", padding: "96px 24px" }}>
        <Reveal>
          <div className="mono" style={{ color: palette.teal, fontSize: "13px", letterSpacing: "0.08em", marginBottom: "10px" }}>
            CAPABILITIES
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display" style={{ fontSize: "36px", fontWeight: 600, margin: "0 0 48px" }}>
            Skills
          </h2>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px" }}>
          {skillGroups.map((g, i) => (
            <Reveal key={g.label} delay={i * 0.06}>
              <div>
                <div
                  className="mono"
                  style={{ fontSize: "12px", color: palette.gray, letterSpacing: "0.04em", marginBottom: "14px" }}
                >
                  {g.label.toUpperCase()}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="skill-chip"
                      style={{
                        fontSize: "13px",
                        padding: "7px 13px",
                        borderRadius: "3px",
                        background: "rgba(255,255,255,0.5)",
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section style={{ maxWidth: "920px", margin: "0 auto", padding: "0 24px 96px" }}>
        <Reveal>
          <div
            style={{
              borderTop: `1px solid ${palette.hairline}`,
              paddingTop: "40px",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div>
              <div className="display" style={{ fontSize: "19px", fontWeight: 600 }}>
                Master of Computer Applications (MCA)
              </div>
              <div style={{ fontSize: "14px", color: palette.gray, marginTop: "2px" }}>
                Birla Institute of Technology, Mesra
              </div>
            </div>
            <div className="mono" style={{ fontSize: "14px", color: palette.gray, alignSelf: "center" }}>
              2020
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <footer
        id="contact"
        style={{
          background: palette.navy,
          color: palette.paper,
          padding: "96px 24px 56px",
          textAlign: "center",
        }}
      >
        <Reveal>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
            <span className="pulse-dot" />
            <span className="mono" style={{ fontSize: "12px", letterSpacing: "0.06em", color: palette.gold }}>
              STATUS: OPEN TO NEW SYSTEMS
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="display" style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 600, margin: "0 0 20px", maxWidth: "640px", marginLeft: "auto", marginRight: "auto" }}>
            Building something reliable? Let's talk.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div style={{ display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap", marginTop: "32px", fontSize: "15px" }}>
            <a href="mailto:d9572712747@gmail.com" style={{ borderBottom: `1px solid rgba(247,245,240,0.3)`, paddingBottom: "2px" }}>
              d9572712747@gmail.com
            </a>
            <a href="tel:+919572712747" style={{ borderBottom: `1px solid rgba(247,245,240,0.3)`, paddingBottom: "2px" }}>
              +91 95727 12747
            </a>
            <a href="https://linkedin.com/in/deepak-kumar-90b8b1138" target="_blank" rel="noreferrer" style={{ borderBottom: `1px solid rgba(247,245,240,0.3)`, paddingBottom: "2px" }}>
              LinkedIn
            </a>
            <a href="https://github.com/mercecii" target="_blank" rel="noreferrer" style={{ borderBottom: `1px solid rgba(247,245,240,0.3)`, paddingBottom: "2px" }}>
              GitHub
            </a>
          </div>
        </Reveal>
        <div className="mono" style={{ fontSize: "11px", color: "rgba(247,245,240,0.4)", marginTop: "64px" }}>
          PATNA, INDIA · BUILT WITH REACT
        </div>
      </footer>
    </div>
  );
}
