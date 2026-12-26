"use client";

import Link from "next/link";
import { Mail } from "lucide-react";

import Github from "@/assets/github.svg";
import Linkedin from "@/assets/linkedin.svg";
import { GITHUB_URL, LINKEDIN_URL, MAIL_ADDRESS } from "@/data/constants";

const nav = [
  { name: "Work", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Writing", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const socials = [
  { name: "GitHub", href: GITHUB_URL, icon: Github },
  { name: "LinkedIn", href: LINKEDIN_URL, icon: Linkedin },
  { name: "Email", href: `mailto:${MAIL_ADDRESS}`, icon: Mail },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display font-semibold text-foreground">
            Dhruva Kushwaha
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            © {year} · built with Next.js, deployed on Vercel
          </p>
        </div>

        <div className="flex items-center gap-6">
          <nav className="flex gap-5">
            {nav.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground md:cursor-none"
              >
                {l.name}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 border-l border-border pl-5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="text-muted-foreground transition-colors hover:text-primary md:cursor-none"
              >
                <s.icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
