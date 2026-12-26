import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Boxes,
  Code2,
  Database,
  Download,
  Server,
  SquareTerminal,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
};

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:py-28">
      {/* Intro — portrait + bio */}
      <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-xl border border-border">
            <Image
              src="/profile.webp"
              alt="Dhruva Kushwaha"
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover"
              priority
            />
          </div>
          <dl className="mt-5 space-y-2 font-mono text-sm">
            {[
              ["role", "Backend Engineer"],
              ["based", "India · remote-friendly"],
              ["now", "Co-founder @ Finalist"],
              ["status", "open to roles"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-2">
                <dt className="w-14 shrink-0 text-muted-foreground">{k}</dt>
                <dd className="text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h1 className="font-display text-4xl leading-tight text-foreground sm:text-5xl">
            I care most about the parts of a system you can&apos;t see.
          </h1>
          <div className="mt-8 space-y-5 text-lg leading-8 text-muted-foreground">
            <p>
              I&apos;m a backend engineer, comfortable across the full stack. I
              graduated in 2025 and have been building production systems since —
              most notably{" "}
              <Link
                href="/projects/finalist"
                className="text-foreground underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
              >
                Finalist
              </Link>
              , an esports scrim and tournament platform I co-founded that now
              serves thousands of players and organizers.
            </p>
            <p>
              My home is the backend: API design, relational data modeling, and
              keeping things correct when many things happen at once. On Finalist
              that meant a 98-table PostgreSQL schema, advisory-lock slot
              claiming, bounded transactions, and a transactional-outbox pipeline
              feeding a Discord bot. I reach for Go and PostgreSQL by default, and
              I&apos;m happy owning the Next.js frontend when a feature needs to
              ship end to end.
            </p>
            <p>
              I&apos;ve also shipped as a contractor — rebuilding HaulDrive&apos;s
              backend architecture, and delivering Shopify and Next.js projects at
              Levaras Software. Outside client work I build in the open: Chai Lang,
              an experimental Hindi-flavored programming language written in Go
              that compiles to WebAssembly. I&apos;m a long-time Linux user, and
              I&apos;m currently looking for a junior-to-mid backend or full-stack
              role on a product-focused team.
            </p>
          </div>

          {/* Principles */}
          <h2 className="mt-14 font-display text-2xl text-foreground">
            How I work
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title}>
                <h3 className="font-medium text-foreground">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <h2 className="mt-20 font-display text-2xl text-foreground">Toolkit</h2>
      <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.category}>
            <div className="mb-3 flex items-center gap-2 border-b border-border pb-2">
              <s.icon className="size-4 text-primary" />
              <h3 className="text-sm font-medium text-foreground">
                {s.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {s.technologies.map((t) => (
                <Badge key={t} variant="secondary">
                  {t}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-20 rounded-xl border border-border bg-page-background/50 p-8 sm:p-10">
        <h2 className="font-display text-2xl text-foreground sm:text-3xl">
          Open to backend &amp; full-stack roles
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          If you&apos;re building something that needs reliable backends,
          I&apos;d love to talk.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="/contact">Get in touch</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="/resume.pdf" download>
              <Download className="size-4" />
              Resume
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

const skills = [
  {
    category: "Languages",
    icon: SquareTerminal,
    technologies: ["Go", "TypeScript", "Python", "Rust", "SQL", "JavaScript"],
  },
  {
    category: "Backend",
    icon: Server,
    technologies: ["Gin", "Express", "NestJS", "FastAPI", "WebSockets", "REST"],
  },
  {
    category: "Data",
    icon: Database,
    technologies: ["PostgreSQL", "Redis", "sqlc", "pgx", "MongoDB", "MySQL"],
  },
  {
    category: "Infra & DevOps",
    icon: Boxes,
    technologies: ["Docker", "GitHub Actions", "Linux", "AWS", "Traefik", "CI/CD"],
  },
  {
    category: "Architecture",
    icon: Workflow,
    technologies: ["System design", "RBAC", "Event-driven", "Microservices"],
  },
  {
    category: "Frontend",
    icon: Code2,
    technologies: ["Next.js", "React", "TanStack Query", "Tailwind", "Astro"],
  },
];

const values = [
  {
    title: "Correctness first",
    description:
      "Under concurrency, 'usually works' isn't good enough. I lean on transactions, advisory locks and clear invariants so the system behaves the same under load as it does on my laptop.",
  },
  {
    title: "Readable code",
    description:
      "Code is read far more than it's written. I optimize for the next engineer — clear names, small surfaces, and data models that explain themselves.",
  },
  {
    title: "Own the whole path",
    description:
      "Backend is my focus, but I can take a feature from schema to API to UI. Shipping end to end means fewer handoffs and faster feedback.",
  },
  {
    title: "Build in the open",
    description:
      "From Chai Lang to shared auth packages, I like building things others can learn from and reuse. Open source keeps me honest.",
  },
];
