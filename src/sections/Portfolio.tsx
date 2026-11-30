import { Arrow, ProjectArt } from "../components/Icon";
import { profile } from "../data/profile";

export function SectionHeading({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span>{number}</span> {label}
        </p>
        <h2>{title}</h2>
      </div>
      {children && <div className="section-intro">{children}</div>}
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="availability">
          <span />
          Open to software engineering opportunities
        </p>
        <p className="eyebrow hero-eyebrow">
          MATHEMATICAL THINKING. ENGINEERING PRACTICE.
        </p>
        <h1 id="hero-title">
          David{" "}
          <br />
          <span>
            Kairu<span className="accent">.</span>
          </span>
        </h1>
        <p className="hero-role">
          Software Engineering <span aria-hidden="true">/</span>
          <br /> Mathematics &amp; Computer Science{" "}
          <span aria-hidden="true">/</span> AI &amp; Systems
        </p>
        <p className="hero-description">
          An Amherst College graduate building toward reliable software,
          intelligent systems, and applications that solve practical problems.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            Explore My Work <Arrow />
          </a>
          <a className="text-link" href={profile.githubUrl}>
            View GitHub <Arrow diagonal />
          </a>
          {profile.resumeUrl && (
            <a className="text-link" href={profile.resumeUrl}>
              Résumé <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
      <div
        className="hero-diagram"
        aria-label="Abstract geometric illustration connecting mathematical thinking with engineering practice"
        role="img"
      >
        <div className="diagram-caption">
          <span>FIG. 000</span>
          <span>FROM THEORY TO PRACTICE</span>
        </div>
        <svg viewBox="0 0 520 500" fill="none" aria-hidden="true">
          <defs>
            <pattern
              id="hero-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M40 0H0V40" stroke="#a3c3ca" strokeOpacity=".08" />
            </pattern>
          </defs>
          <path fill="url(#hero-grid)" d="M0 0h520v500H0z" />
          <g stroke="#81cbd6">
            <circle cx="260" cy="250" r="182" opacity=".17" />
            <circle
              cx="260"
              cy="250"
              r="129"
              opacity=".2"
              strokeDasharray="2 7"
            />
            <ellipse
              cx="260"
              cy="250"
              rx="182"
              ry="65"
              transform="rotate(-40 260 250)"
              opacity=".6"
            />
            <ellipse
              cx="260"
              cy="250"
              rx="182"
              ry="65"
              transform="rotate(40 260 250)"
              opacity=".3"
            />
            <path d="M260 25v450M25 250h470" opacity=".18" />
            <path
              d="m260 112 120 69v138l-120 69-120-69V181l120-69Z"
              fill="#101e27"
            />
            <path
              d="m140 181 120 69 120-69M260 250v138m-120-69 120-69 120 69m-120-207v138"
              opacity=".65"
            />
            <path
              d="m200 216 60-35 60 35v69l-60 35-60-35v-69Z"
              fill="#101e27"
            />
            <path d="m200 216 60 34 60-34m-60 34v70" />
          </g>
          <g fill="#8be0e9">
            <circle cx="260" cy="112" r="4" />
            <circle cx="380" cy="319" r="4" />
            <circle cx="140" cy="319" r="4" />
            <circle cx="400" cy="133" r="3" />
            <circle cx="121" cy="367" r="3" />
          </g>
          <g fill="#97aab3" fontFamily="monospace" fontSize="10">
            <text x="273" y="43">
              IDEA
            </text>
            <text x="396" y="331">
              BUILD
            </text>
            <text x="61" y="335">
              REFINE
            </text>
            <text x="274" y="461">
              ITERATE
            </text>
          </g>
        </svg>
        <div className="diagram-footer">
          <span>LOGIC × CURIOSITY × CRAFT</span>
          <span className="accent">[ DK ]</span>
        </div>
      </div>
      <div className="hero-footnote">
        <span>
          AMHERST COLLEGE <span className="muted">/</span> CLASS OF 2025
        </span>
        <a href="#about">
          A little about how I think <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading
        number="01"
        label="ABOUT"
        title="A foundation in logic. A focus on building."
      />
      <div className="about-layout">
        <p className="large-copy">
          I’m drawn to the space where <span>clear reasoning</span> becomes{" "}
          <span>useful software.</span>
        </p>
        <div className="prose">
          <p>
            I earned a B.A. in Mathematics and Computer Science from Amherst
            College in 2025. That background informs how I approach problems:
            understand the structure, make the assumptions explicit, and test
            the result.
          </p>
          <p>
            My experience spans IT, mathematics education, and computer science
            tutoring. I’m interested in software and backend engineering,
            systems development, and reliable AI systems.
          </p>
          <p>
            Project 100 is my commitment to learning through
            implementation—building, testing, documenting, and reflecting on one
            focused project at a time.
          </p>
        </div>
      </div>
      <div className="principles">
        <div>
          <span className="mono accent">01 / REASON</span>
          <h3>Understand the problem.</h3>
          <p>Bring mathematical thinking to practical engineering questions.</p>
        </div>
        <div>
          <span className="mono accent">02 / BUILD</span>
          <h3>Make the idea concrete.</h3>
          <p>Turn concepts into focused, maintainable implementations.</p>
        </div>
        <div>
          <span className="mono accent">03 / VERIFY</span>
          <h3>Learn from the evidence.</h3>
          <p>
            Use tests, documentation, and reflection to guide the next
            iteration.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SelectedProjects() {
  return (
    <section id="projects" className="section container">
      <SectionHeading
        number="02"
        label="SELECTED WORK"
        title="Ideas in development."
      >
        <p>
          Independent explorations and a structured engineering journey. Status
          is shown as it stands.
        </p>
      </SectionHeading>
      <div className="featured-grid">
        <article className="featured-card">
          <ProjectArt kind="gideon" />
          <div className="featured-body">
            <div className="card-topline">
              <span className="mono">01 / LOCAL AI</span>
              <span className="status in-progress">Work in progress</span>
            </div>
            <h3>Gideon</h3>
            <p>
              An independent local AI assistant project exploring intelligent
              assistants and local AI systems.
            </p>
            <div className="card-bottom">
              <span>Independent exploration</span>
              <span className="mono" aria-hidden="true">
                G / 01
              </span>
            </div>
          </div>
        </article>
        <article className="featured-card">
          <ProjectArt kind="stacy" />
          <div className="featured-body">
            <div className="card-topline">
              <span className="mono">02 / FITNESS INTELLIGENCE</span>
              <span className="status in-progress">Work in progress</span>
            </div>
            <h3>Stacy</h3>
            <p>
              An adaptive fitness intelligence and strength-training coaching
              project.
            </p>
            <div className="card-bottom">
              <span>Independent exploration</span>
              <span className="mono" aria-hidden="true">
                S / 02
              </span>
            </div>
          </div>
        </article>
        <article className="featured-card curriculum-card">
          <ProjectArt kind="curriculum" />
          <div className="featured-body">
            <div className="card-topline">
              <span className="mono">03 / ENGINEERING JOURNEY</span>
              <span className="status">Curriculum</span>
            </div>
            <h3>Project 100</h3>
            <p>
              A structured curriculum of 100 practical software projects, from
              engineering foundations to advanced capstones.
            </p>
            <div className="card-bottom">
              <a className="text-link" href="#project100">
                Explore the curriculum <Arrow />
              </a>
            </div>
          </div>
        </article>
      </div>
      <p className="section-note">
        Project illustrations are original abstract artwork. Gideon and Stacy do
        not currently have verified public source or demo links here.
      </p>
    </section>
  );
}

export function Skills() {
  const groups = [
    ["Programming", "Python", "Java", "JavaScript", "SQL", "C", "C++", "Bash"],
    ["Web & databases", "React", "Flask", "PostgreSQL", "MongoDB"],
    ["Engineering tools", "Git", "Linux", "Docker", "AWS"],
  ];
  return (
    <section id="skills" className="section container">
      <SectionHeading
        number="04"
        label="TECHNICAL BACKGROUND"
        title="Tools for turning ideas into systems."
      >
        <p>
          A background across programming, web development, databases, and
          engineering tools.
        </p>
      </SectionHeading>
      <div className="skills-grid">
        {groups.map(([title, ...items], i) => (
          <div className="skill-group" key={title}>
            <span className="mono accent">0{i + 1}</span>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="learning-focus">
        <span className="eyebrow">LEARNING FOCUS</span>
        <p>
          Reliable AI systems · Backend architecture · Systems development ·
          Distributed systems
        </p>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section container">
      <SectionHeading
        number="05"
        label="EDUCATION & EXPERIENCE"
        title="A technical foundation. A human perspective."
      />
      <div className="experience-layout">
        <div className="education-card">
          <span className="mono accent">EDUCATION / 2025</span>
          <h3>Amherst College</h3>
          <p>B.A. in Mathematics and Computer Science</p>
          <div className="education-mark" aria-hidden="true">
            ∑ <span>→</span> &lt;/&gt;
          </div>
        </div>
        <div className="experience-list">
          {[
            [
              "IT experience",
              "A practical perspective on technology and the people who use it.",
            ],
            [
              "Mathematics education",
              "Experience communicating mathematical ideas.",
            ],
            [
              "Computer science tutoring",
              "Experience helping others understand computer science concepts.",
            ],
          ].map(([title, desc], i) => (
            <div key={title}>
              <span className="mono">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <p className="eyebrow">
          <span>06</span> WHAT’S NEXT
        </p>
        <div className="contact-layout">
          <div>
            <h2>
              Let’s build
              <br />
              something <span>useful.</span>
            </h2>
            <p>
              I’m open to software engineering opportunities and conversations
              about thoughtful, reliable software.
            </p>
          </div>
          <div className="contact-links">
            <a href={profile.githubUrl}>
              <span>
                <small>CONNECT & EXPLORE</small>Find me on GitHub
              </span>
              <Arrow diagonal />
            </a>
            <a href={profile.curriculumUrl}>
              <span>
                <small>FOLLOW THE JOURNEY</small>Project 100 index
              </span>
              <Arrow diagonal />
            </a>
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl}>
                LinkedIn <Arrow diagonal />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`}>
                Email <Arrow diagonal />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
