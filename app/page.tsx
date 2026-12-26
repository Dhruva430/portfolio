import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Boxes,
  Code2,
  Database,
  Github as GithubIcon,
  MapPin,
  Server,
  SquareTerminal,
  Workflow,
} from "lucide-react";

import { GITHUB_URL, LINKEDIN_URL, MAIL_ADDRESS } from "@/data/constants";
import Linkedin from "@/assets/linkedin.svg";
import Github from "@/assets/github.svg";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArchDiagram } from "@/components/arch-diagram";
import { cn } from "@/lib/utils";
import { getProjects, type Project } from "./projects/utils";
import ProjectCard from "./projects/project-card";
import { getBlogs } from "./blog/utils";

export const metadata = {
  title: "Dhruva Kushwaha — Backend Engineer",
};

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
const availability = [
  ["open to", "Backend Engineer · Full Stack Engineer"],
  ["based in", "India — open to remote or relocation"],
  ["notice", "available in 15 days"],
];

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.45] [mask-image:radial-gradient(ellipse_75%_55%_at_40%_0%,black,transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        {/* copy */}
        <div className="rise order-1">
          <p className="font-mono text-sm text-primary">Backend Engineer</p>

          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1] tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:whitespace-nowrap">
            Dhruva Kushwaha
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            I co-founded{" "}
            <Link
              href="/projects/finalist"
              className="text-foreground underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
            >
              Finalist
            </Link>
            , an esports platform now run by 1,300+ teams and 48 organizers, and
            I&apos;m currently a full-stack engineer on contract at Levaras
            Software.
          </p>

          <dl className="mt-7 space-y-1.5 border-l-2 border-primary/40 pl-4 font-mono text-sm">
            {availability.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-0.5 sm:flex-row sm:gap-2">
                <dt className="w-24 shrink-0 text-muted-foreground">{k}</dt>
                <dd className="text-foreground">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href="/projects">View my work</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/resume.pdf" download>
                Résumé
              </a>
            </Button>
            <div className="flex h-11 items-center gap-4 border-l border-border pl-4">
              <a
                href={GITHUB_URL}
                aria-label="GitHub"
                className="text-muted-foreground transition-colors hover:text-primary md:cursor-none"
              >
                <Github className="size-5" />
              </a>
              <a
                href={LINKEDIN_URL}
                aria-label="LinkedIn"
                className="text-muted-foreground transition-colors hover:text-primary md:cursor-none"
              >
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* portrait */}
        <div className="rise order-2" style={{ animationDelay: "0.1s" }}>
          <div className="relative mx-auto max-w-[260px] sm:max-w-[290px] lg:ml-auto lg:mr-0 lg:max-w-[320px]">
            <div className="absolute -inset-3 -z-10 rounded-[1.6rem] bg-primary/10 blur-2xl" />
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src="/profile.webp"
                alt="Dhruva Kushwaha"
                width={720}
                height={840}
                priority
                className="aspect-[4/5] w-full scale-[1.28] object-cover object-[center_42%]"
              />
            </div>
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg border border-border bg-background/85 px-2.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur">
              <MapPin className="size-3.5 text-primary" />
              India · open to relocation
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Section shell                                                      */
/* ------------------------------------------------------------------ */
function Section({
  id,
  title,
  lead,
  children,
  alt,
}: {
  id?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      className={alt ? "border-b border-border bg-page-background/50" : "border-b border-border"}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl text-foreground sm:text-4xl">
            {title}
          </h2>
          {lead && <p className="mt-3 text-muted-foreground">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Finalist — case study centerpiece                                  */
/* ------------------------------------------------------------------ */
const finalistStats = [
  ["1,300+", "teams on Finalist"],
  ["135", "scrims run"],
  ["40", "tournaments run"],
  ["48", "organizers"],
];

const archHighlights = [
  {
    h: "Transactional outbox → SSE",
    p: "The API never calls the bot directly. A Postgres trigger writes to a comms_outbox table in the same transaction, and pg_notify streams events to the Discord bot — at-least-once, crash-safe.",
  },
  {
    h: "One engine, six formats",
    p: "BR point tables, round-robin, single/double elimination, Swiss and gauntlet sit behind a pure, testable Draw function that plans but never writes.",
  },
  {
    h: "Self-healing by design",
    p: "Advisory-lock lifecycle sweeps recover cleanly after downtime, and results freeze at approval time to end scoring disputes.",
  },
];

/* A product screenshot floating on a soft gradient, zooming gently on hover. */
function ScreenshotFrame({
  src,
  alt,
  href,
  caption,
  className,
}: {
  src: string;
  alt: string;
  href?: string;
  caption?: string;
  className?: string;
}) {
  const frame = (
    <div className="relative w-full overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/50 transition-transform duration-500 ease-out group-hover/shot:scale-[1.045]">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="w-full object-cover object-top"
      />
    </div>
  );
  return (
    <div
      className={cn(
        "group/shot relative flex h-full min-h-[280px] items-center justify-center overflow-hidden bg-gradient-to-br from-page-background via-background to-primary/10 p-6 sm:p-8",
        className
      )}
    >
      <div className="pointer-events-none absolute -right-14 -top-14 size-56 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12] [mask-image:radial-gradient(70%_70%_at_50%_30%,black,transparent)]" />
      {href ? (
        <Link href={href} className="relative w-full md:cursor-none">
          {frame}
        </Link>
      ) : (
        frame
      )}
      {caption && (
        <span className="absolute bottom-3 left-6 font-mono text-[0.7rem] text-muted-foreground">
          {caption}
        </span>
      )}
    </div>
  );
}

function FinalistCaseStudy({ project }: { project: Project }) {
  return (
    <div className="surface overflow-hidden rounded-2xl">
      <div className="lg:grid lg:grid-cols-2">
        {project.image && (
          <ScreenshotFrame
            href={`/projects/${project.slug}`}
            src={project.image}
            alt="Finalist organizer dashboard"
            caption="finalist.live · organizer dashboard"
            className="border-b border-border lg:border-b-0 lg:border-r"
          />
        )}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-xs text-primary">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
            flagship · co-founder · live in production
          </div>
          <h3 className="mt-3 font-display text-2xl text-foreground">
            {project.title}
          </h3>
          <p className="mt-1 text-muted-foreground">{project.tagline}</p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            A scrim &amp; tournament manager for Indian esports — it replaces the
            spreadsheet-and-Discord scramble with automated registrations, slot
            lists, secure room-ID delivery and live point tables.
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
            {finalistStats.map(([v, l]) => (
              <div key={l} className="bg-card p-3">
                <dt className="font-mono text-2xl font-semibold text-primary">
                  {v}
                </dt>
                <dd className="mt-0.5 text-[0.7rem] leading-tight text-muted-foreground">
                  {l}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            <Button size="sm" asChild>
              <Link href={`/projects/${project.slug}`}>Read the case study</Link>
            </Button>
            {project.demo && (
              <Button size="sm" variant="outline" asChild>
                <a href={project.demo} target="_blank" rel="noopener noreferrer">
                  finalist.live
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            )}
            {project.github && (
              <Button size="sm" variant="outline" asChild>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Source on GitHub"
                >
                  <GithubIcon className="size-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Shape of the system */}
      <div className="border-t border-border p-6 sm:p-8">
        <p className="font-mono text-xs text-muted-foreground">
          shape of the system
        </p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="rounded-xl border border-border bg-background/40 p-4">
            <ArchDiagram />
          </div>
          <ul className="space-y-5">
            {archHighlights.map((a) => (
              <li key={a.h}>
                <h4 className="font-medium text-foreground">{a.h}</h4>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {a.p}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function HaulDriveCase({ project }: { project: Project }) {
  return (
    <div className="surface mt-8 overflow-hidden rounded-2xl lg:grid lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-8 lg:order-2">
        <div className="flex items-center gap-2 font-mono text-xs text-primary">
          <span className="size-1.5 rounded-full bg-primary" />
          contract · backend redesign
        </div>
        <h3 className="mt-3 font-display text-2xl text-foreground">
          HaulDrive
        </h3>
        <p className="mt-1 text-muted-foreground">{project.tagline}</p>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          A fleet-management &amp; compliance platform for UK HGV operators. I
          redesigned the backend architecture and rebuilt the frontend in
          Next.js — jobs, maintenance planning, driver timesheets, holidays and a
          central RBAC system.
        </p>
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 7).map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {project.demo && (
            <Button size="sm" variant="outline" asChild>
              <a href={project.demo} target="_blank" rel="noopener noreferrer">
                Visit site
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
      {project.image && (
        <ScreenshotFrame
          href={project.demo}
          src={project.image}
          alt="HaulDrive fleet dashboard"
          caption="hauldrive.com · fleet dashboard"
          className="border-t border-border lg:order-1 lg:border-r lg:border-t-0"
        />
      )}
    </div>
  );
}

async function CaseStudies() {
  const all = await getProjects();
  const finalist = all.find((p) => p.slug === "finalist");
  const hauldrive = all.find((p) => p.slug === "hauldrive");
  if (!finalist) return null;
  return (
    <Section
      id="case-studies"
      title="Case studies"
      lead="The two systems I've shipped the most into — a platform I co-founded, and a backend I rebuilt on contract."
    >
      <FinalistCaseStudy project={finalist} />
      {hauldrive && <HaulDriveCase project={hauldrive} />}
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Selected work (remaining featured projects)                        */
/* ------------------------------------------------------------------ */
async function Work() {
  const all = await getProjects();
  const rest = all
    .filter(
      (p) =>
        p.featured &&
        !p.freelance &&
        p.slug !== "finalist" &&
        p.slug !== "hauldrive"
    )
    .slice(0, 6);
  if (rest.length === 0) return null;
  return (
    <Section
      id="work"
      title="More projects"
      lead="Side projects and tools — including a programming language I built from scratch."
      alt
    >
      <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
      <div className="mt-10">
        <Button variant="outline" asChild>
          <Link href="/projects">
            All projects
            <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Experience timeline                                                */
/* ------------------------------------------------------------------ */
const experiences = [
  {
    role: "Co-founder & Full Stack Engineer",
    company: "Finalist",
    period: "Aug 2025 — Present",
    location: "Remote",
    points: [
      "Co-founded an esports scrim & tournament platform with Discord-native operations; live with 1,300+ teams, 135 scrims and 40 tournaments run.",
      "Designed the PostgreSQL schema and sqlc data layer, using bounded transactions and advisory-lock lifecycle sweeps for correctness under concurrency.",
      "Built the Go (Gin) API, a transactional-outbox → SSE pipeline to a discord.py bot, and a competition engine supporting six tournament formats.",
    ],
    tech: ["Go", "PostgreSQL", "sqlc", "Redis", "Next.js", "discord.py"],
  },
  {
    role: "Full Stack Engineer — Contract",
    company: "Levaras Software",
    period: "2026 — Present",
    location: "Remote",
    points: [
      "Delivering Shopify storefronts and Next.js applications end to end for clients.",
      "Owning work from implementation through client feedback to production launch.",
    ],
    tech: ["Shopify", "Liquid", "Next.js", "TypeScript"],
  },
  {
    role: "Full Stack / Backend Engineer — Contract",
    company: "HaulDrive",
    period: "Dec 2025 — Apr 2026",
    location: "Remote · London, U.K.",
    points: [
      "Redesigned the backend architecture and system design of a fleet-management platform for scale and maintainability.",
      "Rebuilt the frontend in Next.js and implemented Jobs, Maintenance Planner, Driver and Holiday workflows, plus a central RBAC system.",
    ],
    tech: ["Go", "Gin", "PostgreSQL", "Next.js", "RabbitMQ", "AWS"],
  },
  {
    role: "Independent Engineer",
    company: "Chai Lang",
    period: "Mar 2025 — Present",
    location: "Open source",
    points: [
      "Building an experimental, Hindi-flavored programming language in Go for the desi coder.",
      "Wrote a custom lexer, parser and compiler targeting WebAssembly for in-browser execution, with a React playground.",
    ],
    tech: ["Go", "WebAssembly", "Compilers", "React"],
  },
];

function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      lead="Shipping production systems across a startup I co-founded and client contracts."
    >
      <ol className="relative border-l border-border">
        {experiences.map((exp) => {
          const isPresent = /present/i.test(exp.period);
          return (
          <li key={`${exp.company}-${exp.role}`} className="ml-6 pb-10 last:pb-0">
            <span className="absolute -left-[5px] mt-2 size-2.5">
              {isPresent && (
                <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
              )}
              <span
                className={cn(
                  "relative block size-2.5 rounded-full border border-background bg-primary",
                  isPresent && "animate-pulse"
                )}
              />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-medium text-foreground">
                {exp.role}{" "}
                <span className="text-muted-foreground">· {exp.company}</span>
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {exp.period}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">
              {exp.location}
            </p>
            <ul className="mt-3 space-y-2">
              {exp.points.map((p) => (
                <li
                  key={p}
                  className="flex gap-2.5 text-sm leading-6 text-muted-foreground"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */
const stack = [
  { icon: SquareTerminal, label: "Languages", items: ["Go", "TypeScript", "Python", "Rust", "SQL"] },
  { icon: Server, label: "Backend", items: ["Gin", "REST", "WebSockets", "NestJS", "Express"] },
  { icon: Database, label: "Data", items: ["PostgreSQL", "Redis", "sqlc", "pgx", "MongoDB"] },
  { icon: Boxes, label: "Infra", items: ["Docker", "GitHub Actions", "Traefik", "AWS", "Linux"] },
  { icon: Workflow, label: "Architecture", items: ["System design", "RBAC", "Event-driven", "Outbox"] },
  { icon: Code2, label: "Frontend", items: ["Next.js", "React", "TanStack Query", "Tailwind"] },
];

function Skills() {
  return (
    <Section
      title="Toolkit"
      lead="Backend first — API design, data modeling and event-driven services — and the frontend when a feature needs it."
      alt
    >
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((g) => (
          <div key={g.label}>
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
              <g.icon className="size-4 text-primary" />
              <h3 className="text-sm font-medium text-foreground">{g.label}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <Badge key={i} variant="secondary">
                  {i}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Freelance                                                          */
/* ------------------------------------------------------------------ */
async function Freelance() {
  const all = await getProjects();
  const freelance = all.filter((p) => p.freelance);
  if (freelance.length === 0) return null;
  return (
    <Section
      title="Freelance & client work"
      lead="Websites and products I've designed and shipped for clients."
    >
      <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {freelance.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Writing                                                            */
/* ------------------------------------------------------------------ */
async function Writing() {
  const blogs = await getBlogs();
  const posts = blogs
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
    .slice(0, 4);
  if (posts.length === 0) return null;
  return (
    <Section title="Writing" lead="Notes on the patterns I reach for — RBAC, the transactional outbox, realtime dispatch." alt>
      <ul className="divide-y divide-border border-y border-border">
        {posts.map((post) => (
          <li key={post.title}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between md:cursor-none"
            >
              <div className="max-w-2xl">
                <h3 className="font-medium text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {post.description}
                </p>
              </div>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {post.pubDate.toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                })}{" "}
                · {post.readingTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Button variant="outline" asChild>
          <Link href="/blog">
            All posts
            <ArrowUpRight className="size-4" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact                                                            */
/* ------------------------------------------------------------------ */
function Contact() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-sm text-primary">available in 15 days</p>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Looking for a Backend Engineer or Full Stack role.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Based in India, open to remote or relocation. If you&apos;re building
            something that needs reliable backends, I&apos;d like to hear about
            it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${MAIL_ADDRESS}`}>{MAIL_ADDRESS}</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact form</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <CaseStudies />
      <Work />
      <Experience />
      <Skills />
      <Freelance />
      <Writing />
      <Contact />
    </>
  );
}
