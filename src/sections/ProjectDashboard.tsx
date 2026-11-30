import { useState } from "react";
import { projects, levels, statuses } from "../data/projects";
import { filterProjects, getProgress } from "../lib/catalog";
import type { Project, ProjectStatus } from "../types/project";
import { profile } from "../data/profile";
import { Arrow } from "../components/Icon";
import { SectionHeading } from "./Portfolio";

export function ProjectDetails({ project }: { project: Project }) {
  const statusClass = project.status.toLowerCase().replaceAll(" ", "-");
  return (
    <details className={`project-row ${statusClass}`}>
      <summary>
        <span className="project-id">{project.id}</span>
        <span className="project-title">
          <strong>{project.title}</strong>
          <small>{project.category}</small>
        </span>
        <span className={`status ${statusClass}`}>{project.status}</span>
        <span className="expand-icon" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="project-detail">
        <p>{project.description}</p>
        {project.technologies.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        {project.architecture && (
          <div>
            <h4>Architecture</h4>
            <p>{project.architecture}</p>
          </div>
        )}
        {(
          [
            ["Engineering challenges", project.challenges],
            ["Technical decisions", project.decisions],
            ["Verified test results", project.testResults],
            ["Learning outcomes", project.learningOutcomes],
          ] as const
        ).map(
          ([label, items]) =>
            items.length > 0 && (
              <div key={label}>
                <h4>{label}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ),
        )}
        {project.screenshots.map((s) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading="lazy"
            width="800"
            height="450"
          />
        ))}
        {(project.repositoryUrl || project.demoUrl) && (
          <div className="actions">
            {project.repositoryUrl && (
              <a className="text-link" href={project.repositoryUrl}>
                Source code <Arrow diagonal />
              </a>
            )}
            {project.demoUrl && (
              <a className="text-link" href={project.demoUrl}>
                Live demo <Arrow diagonal />
              </a>
            )}
          </div>
        )}
        {project.status === "Planned" && (
          <p className="muted detail-note">
            Planned curriculum project. Implementation details and verified
            evidence will be added as work progresses.
          </p>
        )}
      </div>
    </details>
  );
}

export function ProjectDashboard() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState<number | "all">("all");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [page, setPage] = useState(1);
  const progress = getProgress(projects);
  const filtered = filterProjects(projects, {
    search,
    level,
    category,
    status,
  });
  const pageSize = 10;
  const pageCount = Math.ceil(filtered.length / pageSize);
  const shown = filtered.slice((page - 1) * pageSize, page * pageSize);
  const completed = projects.filter((p) => p.status === "Completed");
  function reset() {
    setSearch("");
    setLevel("all");
    setCategory("all");
    setStatus("all");
    setPage(1);
  }
  return (
    <section id="project100" className="dashboard-section">
      <div className="container">
        <SectionHeading
          number="03"
          label="PROJECT 100"
          title="One hundred projects. One deliberate journey."
        >
          <p>
            From foundations to advanced systems. A public record of what’s
            planned, what’s built, and what’s learned.
          </p>
          <a className="text-link" href={profile.curriculumUrl}>
            Read the curriculum <Arrow diagonal />
          </a>
        </SectionHeading>
        <div className="progress-overview">
          <div className="completion-stat">
            <strong>
              {progress.completed}
              <span> / {progress.total}</span>
            </strong>
            <span className="mono">PROJECTS COMPLETED</span>
          </div>
          <div className="overall-progress">
            <div>
              <span>Overall progress</span>
              <strong>{progress.percentage}%</strong>
            </div>
            <progress
              max="100"
              value={progress.percentage}
              aria-label="Overall curriculum completion"
            />
            <p>
              {progress.planned} planned <span>·</span> {progress.inProgress} in
              progress <span>·</span> {progress.implemented} implemented
            </p>
          </div>
          <p className="progress-aside">
            Progress is earned through implementation, tests, documentation,
            review, and publication.
          </p>
        </div>
        <p className="section-note">
          This portfolio is Project 000, separate from the original 100. It does
          not count toward curriculum completion.
        </p>
        <div className="level-heading">
          <h3>The engineering roadmap</h3>
          <span className="mono">10 LEVELS / 10 PROJECTS EACH</span>
        </div>
        <div className="level-grid">
          {progress.byLevel.map((item) => (
            <button
              key={item.level}
              className={
                level === item.level ? "level-card selected" : "level-card"
              }
              aria-pressed={level === item.level}
              onClick={() => {
                setLevel(level === item.level ? "all" : item.level);
                setPage(1);
              }}
            >
              <span className="level-number">
                LEVEL {String(item.level).padStart(2, "0")}
                <span>
                  {item.completed}/{item.total}
                </span>
              </span>
              <strong>{item.title}</strong>
              <span className="mini-progress" aria-hidden="true">
                <span style={{ width: `${item.percentage}%` }} />
              </span>
              <span className="sr-only">
                {item.percentage}% completed. Filter by this level.
              </span>
            </button>
          ))}
        </div>
        {completed.length > 0 && (
          <div className="completed-projects">
            <h3>Completed work</h3>
            {completed.map((project) => (
              <ProjectDetails key={project.id} project={project} />
            ))}
          </div>
        )}
        <div className="catalog-heading">
          <div>
            <p className="eyebrow">THE CATALOG</p>
            <h3>Explore the projects</h3>
          </div>
          <button className="reset-button" onClick={reset}>
            Reset filters <span aria-hidden="true">↺</span>
          </button>
        </div>
        <form
          className="filters"
          role="search"
          aria-label="Project catalog"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="search-field">
            <label htmlFor="project-search">Search projects</label>
            <div className="input-wrapper">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <circle cx="10" cy="10" r="6" />
                <path d="m15 15 5 5" />
              </svg>
              <input
                id="project-search"
                type="search"
                value={search}
                placeholder="Search by name, ID, or technology…"
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
          <div>
            <label htmlFor="level-filter">Level</label>
            <select
              id="level-filter"
              value={level}
              onChange={(e) => {
                setLevel(
                  e.target.value === "all" ? "all" : Number(e.target.value),
                );
                setPage(1);
              }}
            >
              <option value="all">All levels</option>
              {levels.map((l) => (
                <option key={l.level} value={l.level}>
                  Level {l.level}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="category-filter">Category</label>
            <select
              id="category-filter"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All categories</option>
              {levels.map((l) => (
                <option key={l.category} value={l.category}>
                  {l.category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="status-filter">Status</label>
            <select
              id="status-filter"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value as ProjectStatus | "all");
                setPage(1);
              }}
            >
              <option value="all">All statuses</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </form>
        <div className="catalog-meta">
          <p role="status" aria-live="polite">
            {filtered.length === 0
              ? "No projects found"
              : `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, filtered.length)} of ${filtered.length} projects`}
          </p>
          <span className="mono">STATUS REFLECTS VERIFIED WORK</span>
        </div>
        <div className="project-list">
          {shown.map((project) => (
            <ProjectDetails key={project.id} project={project} />
          ))}
          {filtered.length === 0 && (
            <div className="empty-state">
              <span aria-hidden="true">∅</span>
              <h4>No matching projects</h4>
              <p>Try another search or broaden your filters.</p>
              <button className="button secondary" onClick={reset}>
                Reset all filters
              </button>
            </div>
          )}
        </div>
        {pageCount > 1 && (
          <nav className="pagination" aria-label="Catalog pages">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              ← Previous
            </button>
            <span>
              Page {page} of {pageCount}
            </span>
            <button
              disabled={page === pageCount}
              onClick={() => setPage(page + 1)}
            >
              Next →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
