import SceneMount from "@/components/SceneMount";
import { Hud, Interlude, Reel, ScrubText, SmoothScroll } from "@/components/Motion";
import Effects, { Playground } from "@/components/Effects";
import Terminal from "@/components/Terminal";
import ContactForm from "@/components/Contact";
import {
  experiences,
  navLinks,
  personalInfo,
  projects,
  services,
  skillGroups,
  whyReasons,
} from "@/lib/data";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);
const scenes = [
  { id: "top", name: "Arrival" },
  { id: "about", name: "The developer" },
  { id: "projects", name: "The work" },
  { id: "experience", name: "The record" },
  { id: "skills", name: "The tools" },
  { id: "services", name: "The offer" },
  { id: "contact", name: "The call" },
];
const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="label">
      <span>{n}</span>
      {children}
    </p>
  );
}

/**
 * Server Component. Every section is rendered into the initial HTML so search
 * engines, LLM crawlers and link previews read the full page without running
 * JavaScript. The 3D scene (SceneMount) and motion are layered on top.
 */
export default function Home() {
  return (
    <>
      <SceneMount />
      <SmoothScroll />
      <Hud scenes={scenes} />
      <Effects />

      <header className="nav">
        <a href="#top" className="nav-mark" aria-label={`${personalInfo.name} — top of page`}>
          AS
        </a>
        <nav aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href={personalInfo.resume} download className="nav-cv">
            CV
          </a>
        </nav>
      </header>

      <main id="main">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section id="top" className="hero">
          <p className="hero-gloss">
            Live 3D — it follows your cursor.
            <br />
            Click it · scroll and its screen follows the story
          </p>

          <div className="hero-body">
            <p className="hero-kicker">
              {personalInfo.title} — {personalInfo.location}
            </p>
            <h1>
              <span className="rise">
                <span>{personalInfo.firstName}</span>
              </span>
              <span className="rise">
                <span>{personalInfo.lastName}</span>
              </span>
            </h1>
            <div className="hero-row">
              <p className="hero-tag">
                {personalInfo.tagline} <span>{personalInfo.subtitle}</span>
              </p>
              <div className="hero-cta">
                <a href="#projects" className="btn btn-solid">
                  See the work
                </a>
                <a href={personalInfo.resume} download className="btn">
                  Download CV
                </a>
              </div>
            </div>
          </div>

          <p className="hero-foot">
            <span className="dot" /> {personalInfo.availability}
            <span className="hero-scroll">Scroll — the screen follows along</span>
          </p>
        </section>

        {/* ── About ──────────────────────────────────────────── */}
        <section id="about" className="panel">
          <div className="wrap">
            <Label n="01">About</Label>
            <ScrubText className="lead" text={personalInfo.aboutLead} />
            <div className="about-grid">
              <p>{personalInfo.bio}</p>
              <p>{personalInfo.bioSecondary}</p>
            </div>
            <dl className="stats">
              {personalInfo.stats.map((s) => (
                <div key={s.label}>
                  <dd>{s.value}</dd>
                  <dt>{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Work ───────────────────────────────────────────── */}
        <Interlude
          side
          lines={["Fifty products.", "Seven countries.", "All of them live."]}
          note="Singapore · Malaysia · Australia · Germany · Italy · North America · India"
        />

        <section id="projects">
          <Reel>
            <div className="wrap reel-head">
              <Label n="02">Selected work</Label>
              <h2>Running in production.</h2>
            </div>
            <ol className="reel-track">
              {featured.map((p, i) => (
                <li key={p.title} className="slide">
                  <span className="slide-n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="work-meta">
                    {p.subtitle} · {p.region}
                  </p>
                  <h3>
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.title}
                        <span className="arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <p className="slide-desc">{p.description}</p>
                  <p className="work-meta">
                    {p.role} — {p.technologies.join(" / ")}
                  </p>
                </li>
              ))}
              <li className="slide slide-end">
                <h3>
                  And {rest.length} more,
                  <br />
                  just below.
                </h3>
              </li>
            </ol>
          </Reel>

          <div className="panel"><div className="wrap">

            <h3 className="sub sub-first">Also shipped</h3>
            <ul className="index">
              {rest.map((p) => (
                <li key={p.title}>
                  <strong>{p.title}</strong>
                  <span>{p.subtitle}</span>
                  <span>{p.region}</span>
                  <span>{p.technologies.slice(0, 3).join(" / ")}</span>
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {host(p.url)} ↗
                    </a>
                  ) : (
                    <span className="muted">internal</span>
                  )}
                </li>
              ))}
            </ul>
          </div></div>
        </section>

        {/* ── Experience (CRT) ───────────────────────────────── */}
        <section id="experience" className="panel">
          <div className="wrap">
            <Label n="03">Experience</Label>
            <h2>
              {personalInfo.experience} years of logs.
              <br />
              The prompt works — type <kbd>boom</kbd>.
            </h2>

            <Terminal>
              <p className="crt-cmd" data-row>
                $ cat experience.log
              </p>
              {experiences.map((e) => (
                <article key={e.company}>
                  <h3 className="crt-head" data-row>
                    [{e.period}] {e.title} @ {e.company}
                    {e.current && <em> ● live</em>}
                  </h3>
                  <p className="crt-out" data-row>
                    {e.location} — {e.summary}
                  </p>
                  <ul>
                    {e.description.map((d) => (
                      <li key={d} data-row>
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </Terminal>
          </div>
        </section>

        <Interlude
          side
          lines={["Fast is", "a feature."]}
          note="45% faster page loads · deploys in under 10 minutes · 1M+ rows migrated without a timeout"
        />

        {/* ── Skills ─────────────────────────────────────────── */}
        <section id="skills" className="panel">
          <div className="wrap">
            <Label n="04">Stack</Label>
            <h2>What I reach for.</h2>
            <dl className="stack">
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <dt>
                    {g.category}
                    <small>{g.summary}</small>
                  </dt>
                  <dd>{g.skills.join("  ·  ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Services + why ─────────────────────────────────── */}
        <section id="services" className="panel">
          <div className="wrap">
            <Label n="05">Working together</Label>
            <h2>What you can hand me.</h2>
            <ul className="services">
              {services.map((s) => (
                <li key={s.title}>
                  <span>{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                </li>
              ))}
            </ul>

            <h3 className="sub">And why it tends to go well</h3>
            <ul className="why">
              {whyReasons.map((r) => (
                <li key={r.title}>
                  <h4>{r.title}</h4>
                  <p>{r.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Contact ─────────────────────────────────── */}
        <section id="contact" className="contact">
          <div className="wrap">
            <Label n="06">Contact</Label>
            <h2 className="contact-h">
              Got a problem
              <br />
              worth solving?
            </h2>
            <div className="contact-grid">
              <div>
                <p className="contact-note">
                  {personalInfo.availability}. Hiring, or have a project that needs a senior
                  pair of hands? Tell me about it.
                </p>
                <ul className="contact-list">
                  <li>
                    <span>Email</span>
                    <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                  </li>
                  <li>
                    <span>Phone</span>
                    <a href={personalInfo.phoneHref}>{personalInfo.phone}</a>
                  </li>
                  <li>
                    <span>WhatsApp</span>
                    <a href={personalInfo.whatsapp} target="_blank" rel="noopener noreferrer">
                      Message me ↗
                    </a>
                  </li>
                  <li>
                    <span>Elsewhere</span>
                    <span>
                      <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                      {" · "}
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                      {" · "}
                      <a href={personalInfo.resume} download>
                        CV
                      </a>
                    </span>
                  </li>
                </ul>
              </div>
              <ContactForm />
            </div>
          </div>

          <div className="outro" id="play">
            <Playground />
          </div>

          <footer className="foot">
            <span>
              © {new Date().getFullYear()} {personalInfo.name}
            </span>
            <span>{personalInfo.location}</span>
            <a href="#top">Replay from the start ↑</a>
          </footer>
        </section>
      </main>
    </>
  );
}
