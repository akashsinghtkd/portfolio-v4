import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { personalInfo, skillGroups } from "@/lib/data";
import s from "./about-me.module.css";

const description =
  "Who Akash Singh is, what he has built, what he is strongest at and what he is like to work with. " +
  "Senior Full Stack Developer and Tech Lead, 7 years, 50+ applications shipped across seven countries.";

export const metadata: Metadata = {
  title: "About me",
  description,
  alternates: { canonical: "/about-me" },
  openGraph: {
    type: "profile",
    title: `About ${personalInfo.name}`,
    description,
    url: "/about-me",
    images: [{ url: "/akash-singh-portrait.jpg", width: 1096, height: 1370, alt: personalInfo.name }],
  },
};

const facts = [
  { k: "Role", v: "Senior Full Stack Developer & Tech Lead" },
  { k: "Experience", v: "7 years in production software" },
  { k: "Based in", v: "Lucknow, India. Remote across time zones" },
  { k: "Right now", v: "Independent, running my studio Softora" },
];

const journey = [
  {
    when: "March 2020",
    title: "First job, first clients",
    place: "Web Developer · WebTechHive Technologies, Lucknow",
    text:
      "Websites and CMS builds for 20+ clients in PHP, JavaScript and MySQL. I wrote WordPress themes " +
      "and plugins from scratch instead of buying them, and connected booking, payment and CRM APIs. " +
      "This is where I learned to finish things.",
  },
  {
    when: "June 2021",
    title: "Bigger products, overseas clients",
    place: "Software Engineer · Jamtech Technologies, Lucknow",
    text:
      "Moved to full applications in Laravel, Node.js, React and Vue: marketplaces, CRMs and " +
      "e-commerce platforms for companies in Singapore, Australia, Italy, Germany and North America.",
  },
  {
    when: "2021 to 2026",
    title: "From developer to tech lead",
    place: "Senior Software Engineer · Jamtech Technologies",
    text:
      "Lead developer on 50+ applications and 30+ CMS platforms. I planned sprints, reviewed code, " +
      "mentored the team and spoke with clients directly. Team delivery speed went up 20%, and " +
      "deployments went from hours to under 10 minutes.",
  },
  {
    when: "The last two years",
    title: "AI inside real products",
    place: "OpenAI and Claude APIs · RAG · automation",
    text:
      "Chatbots, natural-language search over product and knowledge-base data, and document " +
      "automation, built into products that were already live. It removed about 40% of manual " +
      "content and support work.",
  },
  {
    when: "December 2026",
    title: "On my own",
    place: "Independent · Softora",
    text:
      "I left full-time employment to build directly with founders and businesses. I am open to the " +
      "right long-term project, as a senior engineer, a tech lead or a technical partner.",
    now: true,
  },
];

const strengths = [
  {
    title: "Building a whole product myself",
    proof: "50+ applications shipped",
    text: "Frontend, backend, database, payments, server and deployment. I do not need a team around me to get a first version live.",
  },
  {
    title: "Leading developers",
    proof: "Team delivery up 20%",
    text: "Planning the work, splitting it fairly, reviewing code and helping juniors get better while several projects run at once.",
  },
  {
    title: "Making slow systems fast",
    proof: "Page loads up to 45% faster",
    text: "Query optimization, indexing and Redis caching on high-traffic pages. Also 1M+ record migrations that run without timing out.",
  },
  {
    title: "Servers and deployment",
    proof: "Deploys in under 10 minutes",
    text: "I set up and harden the Linux servers I deploy to, with Git-based CI/CD so a release is a routine event, not a risky one.",
  },
  {
    title: "AI that earns its place",
    proof: "About 40% less manual work",
    text: "LLM features judged by what they save, not by how they demo: chatbots, retrieval-augmented search, OCR and workflow automation.",
  },
  {
    title: "E-commerce",
    proof: "30+ storefronts and CMS platforms",
    text: "Shopify and Shopify Plus, WooCommerce and custom Laravel stores. B2B pricing tiers, D2C flows, payments and multi-currency.",
  },
  {
    title: "Talking to the people who pay",
    proof: "Clients in seven countries",
    text: "I gather requirements myself, turn business goals into scope and timelines, and explain trade-offs in plain language.",
  },
];

const team = [
  {
    title: "A first version without a big team",
    text: "I can take an idea from a blank repository to a live product with real users, on my own if needed.",
  },
  {
    title: "Decisions sized to the stage",
    text: "Simple architecture early, room to scale later. I have seen what breaks at volume and what never needed building.",
  },
  {
    title: "A team when it is time",
    text: "I have led and mentored developers for years, so the first hires get structure, reviews and a clear way of working.",
  },
  {
    title: "A partner you can talk to",
    text: "No jargon wall. I will tell you what something costs, how long it takes and what I would do instead.",
  },
];

const interests = [
  {
    title: "Coding",
    text: "It is my job, and it is also what I do when nobody is paying me. This portfolio, with its 3D scene and working terminal, was built for fun.",
  },
  {
    title: "Electronics",
    text: "I like knowing how a device works under the cover, not only the software that runs on it.",
  },
  {
    title: "Athletics",
    text: "Sport is a big part of my life and athletics is the one I love most. It keeps me disciplined and competitive in a healthy way.",
  },
  {
    title: "New technology",
    text: "I try new tools early, keep the ones that prove useful and drop the rest. That is how AI ended up in my daily work.",
  },
];

export default function AboutMe() {
  return (
    <>
      <header className="nav">
        <Link href="/" className="nav-mark" aria-label={`${personalInfo.name} — home`}>
          AS
        </Link>
        <nav aria-label="Primary">
          <Link href="/">Home</Link>
          <Link href="/#projects">Work</Link>
          <a href="#contact">Contact</a>
          <a href={personalInfo.resume} download className="nav-cv">
            CV
          </a>
        </nav>
      </header>

      <main id="main" className={s.page}>
        {/* ── Profile head ─────────────────────────────── */}
        <section className={s.head}>
          <div className={`wrap ${s.headGrid}`}>
            <figure className={s.photo}>
              <Image
                src="/akash-singh-portrait.jpg"
                alt={`Portrait of ${personalInfo.name}`}
                width={1096}
                height={1370}
                sizes="(max-width: 820px) 60vw, 22rem"
                preload
              />
              <figcaption>
                <span className="dot" /> {personalInfo.location}
              </figcaption>
            </figure>

            <div>
              <p className={s.kicker}>Profile</p>
              <h1 className={s.name}>{personalInfo.name}</h1>
              <p className={s.intro}>
                I build production software end to end, and I lead the people who build it with me.{" "}
                <span>
                  Seven years, 50+ applications, clients in seven countries.
                </span>
              </p>

              <dl className={s.facts}>
                {facts.map((f) => (
                  <div key={f.k}>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>

              <div className={s.cta}>
                <a href={`mailto:${personalInfo.email}`} className="btn btn-solid">
                  Email me
                </a>
                <a href={personalInfo.resume} download className="btn">
                  Download CV
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Who I am ─────────────────────────────────── */}
        <section className={s.section}>
          <div className={`wrap ${s.split}`}>
            <div>
              <p className="label">
                <span>01</span>Who I am
              </p>
              <h2 className={s.h2}>A developer who likes owning the outcome.</h2>
            </div>
            <div className={s.prose}>
              <p>
                I am a full stack developer from Lucknow. For seven years I have built and run web
                applications, e-commerce platforms and internal tools for businesses in Singapore,
                Malaysia, Australia, Germany, Italy, North America and India.
              </p>
              <p>
                Most of that time I was the person responsible for the whole thing: the
                architecture, the code, the server it runs on, the team writing it and the
                conversation with the client. I like that responsibility. I would rather own a
                result than close a ticket.
              </p>
              <p>
                My core stack is Laravel and PHP, Node.js, React, Next.js and Vue, on MySQL and
                PostgreSQL, deployed to Linux servers I set up myself. Over the last two years I
                have added AI to that list, in products people use every day.
              </p>
            </div>
          </div>
          <div className="wrap">
            <dl className="stats">
              {personalInfo.stats.map((st) => (
                <div key={st.label}>
                  <dd>{st.value}</dd>
                  <dt>{st.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Journey ──────────────────────────────────── */}
        <section className={s.section}>
          <div className="wrap">
            <p className="label">
              <span>02</span>The journey
            </p>
            <h2 className={s.h2}>How I got here.</h2>
            <ol className={s.timeline}>
              {journey.map((j) => (
                <li key={j.title} className={j.now ? s.now : undefined}>
                  <p className={s.when}>
                    {j.when}
                    {j.now && <em>Now</em>}
                  </p>
                  <div>
                    <h3>{j.title}</h3>
                    <p className={s.place}>{j.place}</p>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Strengths ────────────────────────────────── */}
        <section className={s.section}>
          <div className="wrap">
            <p className="label">
              <span>03</span>What I do best
            </p>
            <h2 className={s.h2}>Seven things I am good at, with the numbers behind them.</h2>
            <ul className={s.cards}>
              {strengths.map((c, i) => (
                <li key={c.title}>
                  <span className={s.n}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <p className={s.proof}>{c.proof}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Knowledge ────────────────────────────────── */}
        <section className={s.section}>
          <div className="wrap">
            <p className="label">
              <span>04</span>What I know
            </p>
            <h2 className={s.h2}>The tools I work with.</h2>
            <dl className={s.skills}>
              {skillGroups.map((g) => (
                <div key={g.category}>
                  <dt>{g.category}</dt>
                  <dd>
                    {g.skills.map((sk) => (
                      <span key={sk}>{sk}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Founding team ────────────────────────────── */}
        <section className={s.section}>
          <div className="wrap">
            <p className="label">
              <span>05</span>On a founding team
            </p>
            <h2 className={s.h2}>What I bring to an early-stage product.</h2>
            <ul className={s.team}>
              {team.map((t) => (
                <li key={t.title}>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Outside work ─────────────────────────────── */}
        <section className={s.section}>
          <div className="wrap">
            <p className="label">
              <span>06</span>Outside work
            </p>
            <h2 className={s.h2}>What I enjoy.</h2>
            <ul className={s.likes}>
              {interests.map((it) => (
                <li key={it.title}>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────── */}
        <section id="contact" className={`${s.section} ${s.contact}`}>
          <div className="wrap">
            <p className="label">
              <span>07</span>Contact
            </p>
            <h2 className={s.h2}>Let&rsquo;s talk about what you are building.</h2>
            <ul className={s.contactList}>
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
                <span>LinkedIn</span>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  akash-singh ↗
                </a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  akashsinghtkd ↗
                </a>
              </li>
              <li>
                <span>Work</span>
                <Link href="/#projects">See the projects →</Link>
              </li>
            </ul>
          </div>
        </section>

        <footer className="foot">
          <span>
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
          <span>{personalInfo.location}</span>
          <Link href="/">Back to the portfolio →</Link>
        </footer>
      </main>
    </>
  );
}
