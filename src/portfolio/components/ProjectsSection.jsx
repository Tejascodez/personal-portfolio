import { useMemo, useState } from "react";
import { ArrowUpRight, Github, projectsData } from "../data";
import { useTheme } from "../theme";
import SectionTitle from "./SectionTitle";

const FILTERS = ["All", ...new Set(projectsData.map((p) => p.category))];

export default function ProjectsSection() {
  const { theme, isDark } = useTheme();
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () =>
      projectsData
        .map((project, i) => ({ ...project, index: i + 1 }))
        .filter((p) => filter === "All" || p.category === filter)
        // featured first, original order otherwise
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    [filter]
  );

  const countFor = (f) =>
    f === "All" ? projectsData.length : projectsData.filter((p) => p.category === f).length;

  return (
    <section id="projects" style={{ marginTop: 72 }}>
      <SectionTitle
        eyebrow="Selected Work"
        title="Projects that mix product thinking with engineering."
        description="AI experiments, full-stack products, and freelance builds — shipped end to end."
      />

      <div
        role="tablist"
        aria-label="Filter projects"
        style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 26 }}
      >
        {FILTERS.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className="proj-chip"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "9px 16px",
                borderRadius: 999,
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 500,
                border: `1px solid ${active ? theme.accent : theme.border}`,
                background: active ? theme.accent : "transparent",
                color: active ? "#fff" : theme.text,
                transition: "all .2s ease",
              }}
            >
              {f}
              <span
                style={{
                  fontSize: 12,
                  padding: "1px 7px",
                  borderRadius: 999,
                  background: active ? "rgba(255,255,255,0.22)" : theme.accentSoft,
                  color: active ? "#fff" : theme.accent,
                }}
              >
                {countFor(f)}
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="proj-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 20 }}
      >
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} theme={theme} isDark={isDark} />
        ))}
      </div>

      <style>
        {`
          .proj-card { transition: transform .35s ease, border-color .35s ease, box-shadow .35s ease; }
          .proj-card:hover { transform: translateY(-4px); border-color: ${theme.accent} !important; }
          .proj-card img { transition: transform .6s cubic-bezier(.2,.7,.2,1); }
          .proj-card:hover img { transform: scale(1.05); }
          .proj-card:hover .proj-arrow { transform: translate(2px, -2px); }
          .proj-arrow { transition: transform .25s ease; }
          .proj-chip:hover { border-color: ${theme.accent} !important; }
          .proj-btn { transition: background .2s ease, border-color .2s ease, color .2s ease; }
          .proj-btn-ghost:hover { border-color: ${theme.accent} !important; color: ${theme.accent} !important; }
          .proj-btn-solid:hover { filter: brightness(1.08); }

          @media (max-width: 760px) {
            .proj-grid { grid-template-columns: 1fr !important; }
            .proj-featured { grid-column: auto !important; grid-template-columns: 1fr !important; }
            .proj-featured .proj-media { aspect-ratio: 16 / 10 !important; min-height: 0 !important; }
          }
          @media (max-width: 600px) {
            .proj-body { padding: 18px !important; }
          }
          @media (prefers-reduced-motion: reduce) {
            .proj-card, .proj-card img, .proj-arrow { transition: none !important; }
            .proj-card:hover, .proj-card:hover img { transform: none !important; }
          }
        `}
      </style>
    </section>
  );
}

function ProjectCard({ project, theme, isDark }) {
  const { featured } = project;
  const primary = project.demo || project.github;

  return (
    <article
      className={`proj-card${featured ? " proj-featured" : ""}`}
      style={{
        gridColumn: featured ? "1 / -1" : "auto",
        display: "grid",
        gridTemplateColumns: featured ? "minmax(0, 1.25fr) minmax(0, 1fr)" : "1fr",
        borderRadius: 28,
        overflow: "hidden",
        border: `1px solid ${theme.border}`,
        background: theme.softCard,
        boxShadow: theme.shadow,
      }}
    >
      <a
        href={primary}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="proj-media"
        style={{
          position: "relative",
          display: "block",
          overflow: "hidden",
          aspectRatio: featured ? "auto" : "16 / 10",
          minHeight: featured ? 320 : 0,
        }}
      >
        <img
          src={project.thumb}
          alt=""
          loading="lazy"
          style={{
            position: featured ? "absolute" : "static",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.35), transparent 45%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 8 }}>
          <Badge theme={theme} isDark={isDark}>{project.category}</Badge>
          {featured ? (
            <Badge theme={theme} isDark={isDark} accent>
              ★ Featured
            </Badge>
          ) : null}
        </div>
      </a>

      <div
        className="proj-body"
        style={{
          padding: featured ? 30 : 22,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: theme.mutedStrong,
          }}
        >
          {String(project.index).padStart(2, "0")}
        </div>

        <h3
          style={{
            margin: 0,
            fontSize: featured ? "clamp(1.8rem, 3.4vw, 2.6rem)" : 26,
            lineHeight: 1,
            letterSpacing: "-0.04em",
          }}
        >
          <a
            href={primary}
            target="_blank"
            rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "flex-start", gap: 6 }}
          >
            {project.title}
            <ArrowUpRight
              className="proj-arrow"
              size={featured ? 26 : 20}
              color={theme.accent}
              style={{ flexShrink: 0 }}
            />
          </a>
        </h3>

        <p style={{ margin: 0, color: theme.muted, lineHeight: 1.7, fontSize: featured ? 17 : 15 }}>
          {project.desc}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px 14px",
            fontSize: 13,
            color: theme.text,
            opacity: 0.85,
          }}
        >
          {project.tags.map((tag) => (
            <span key={tag} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span
                style={{ width: 5, height: 5, borderRadius: 999, background: theme.accent }}
              />
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto", paddingTop: 6 }}>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="proj-btn proj-btn-solid"
              style={btnStyle(theme, true)}
            >
              Live demo <ArrowUpRight size={15} />
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="proj-btn proj-btn-ghost"
              style={btnStyle(theme, false)}
            >
              <Github size={15} /> Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function Badge({ children, theme, isDark, accent }) {
  return (
    <span
      style={{
        padding: "6px 11px",
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        background: accent ? theme.accent : isDark ? "rgba(20,16,14,0.7)" : "rgba(255,255,255,0.8)",
        color: accent ? "#fff" : theme.text,
        border: accent ? "none" : `1px solid ${theme.border}`,
      }}
    >
      {children}
    </span>
  );
}

function btnStyle(theme, solid) {
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    padding: "10px 16px",
    borderRadius: 14,
    fontSize: 14,
    fontWeight: 600,
    border: `1px solid ${solid ? theme.accent : theme.border}`,
    background: solid ? theme.accent : "transparent",
    color: solid ? "#fff" : theme.text,
  };
}
