import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import Github from "@/assets/github.svg";
import { cn, toTitleCase } from "@/lib/utils";
import { Project } from "./utils";

const MAX_TECH = 5;

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const hasDetail = !project.hideDetail;
  const caseStudyHref = `/projects/${project.slug}`;
  const externalHref = project.demo ?? project.github;
  const primaryHref = hasDetail ? caseStudyHref : externalHref ?? "#";
  const primaryExternal = !hasDetail && Boolean(externalHref);
  const shownTech = project.technologies.slice(0, MAX_TECH);
  const extraTech = project.technologies.length - shownTech.length;

  return (
    <article
      className={cn(
        "surface lift group relative flex flex-col overflow-hidden rounded-xl"
      )}
    >
      {/* Media */}
      {project.image ? (
        <Link
          href={primaryHref}
          target={primaryExternal ? "_blank" : undefined}
          className="relative block aspect-[16/10] overflow-hidden border-b border-border"
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            {project.freelance && (
              <Badge variant="primary" className="shadow">
                Freelance
              </Badge>
            )}
            <Badge className="bg-background/80 backdrop-blur">
              {toTitleCase(project.status)}
            </Badge>
          </div>
        </Link>
      ) : (
        <Link
          href={primaryHref}
          target={primaryExternal ? "_blank" : undefined}
          className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-secondary via-background to-primary/10"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12] [mask-image:radial-gradient(70%_70%_at_50%_50%,black,transparent)]" />
          <span className="font-mono text-5xl font-semibold text-primary/25 transition-transform duration-500 group-hover:scale-110">
            {"</>"}
          </span>
          <Badge className="absolute left-3 top-3 bg-background/80 backdrop-blur">
            {toTitleCase(project.status)}
          </Badge>
        </Link>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-foreground">
            <Link
              href={primaryHref}
              target={primaryExternal ? "_blank" : undefined}
              className="before:absolute before:inset-0 before:content-[''] group-hover:text-primary md:cursor-none"
            >
              {project.title}
            </Link>
          </h3>
          <span className="font-mono text-xs text-muted-foreground">
            {project.date}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {shownTech.map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
          {extraTech > 0 && (
            <Badge variant="secondary">+{extraTech}</Badge>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-sm font-medium text-foreground">
            {hasDetail ? "Case study" : project.demo ? "Live site" : "Source"}
          </span>
          <div className="flex items-center gap-3 text-muted-foreground">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                aria-label="Source on GitHub"
                className="relative z-10 transition-colors hover:text-primary md:cursor-none"
              >
                <Github className="size-4" />
              </Link>
            )}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </div>
        </div>
      </div>
    </article>
  );
}
