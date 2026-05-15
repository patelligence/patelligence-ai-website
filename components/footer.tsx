import Link from "next/link";
import { Linkedin, Mail, Sparkles, Twitter, Youtube } from "lucide-react";

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "AI Workflow Automation", href: "#services" },
      { label: "Scheduling Automation", href: "#services" },
      { label: "Lead Follow-Up", href: "#services" },
      { label: "AI Chatbot", href: "#services" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Gyms & Fitness", href: "#industries" },
      { label: "Veterinary", href: "#industries" },
      { label: "Contractors", href: "#industries" },
      { label: "Med Spas", href: "#industries" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "About", href: "#about" },
      { label: "Workflows", href: "#workflows" },
      { label: "Contact", href: "#audit" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-12 border-t border-border bg-secondary/40">
      <div className="container py-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)]">
          <div>
            <Link href="#top" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                Patelligence<span className="brand-text"> AI</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted leading-relaxed">
              Practical AI workflow systems that help small and medium-sized
              businesses operate smarter — fewer missed calls, faster follow-up,
              and less manual admin.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialLink href="#" label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </SocialLink>
              <SocialLink href="#" label="Twitter">
                <Twitter className="h-4 w-4" />
              </SocialLink>
              <SocialLink href="#" label="YouTube">
                <Youtube className="h-4 w-4" />
              </SocialLink>
              <SocialLink href="mailto:hello@patelligence.ai" label="Email">
                <Mail className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Patelligence AI. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Built for businesses that want to operate smarter.
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white/[0.03] text-muted transition-all hover:border-white/20 hover:bg-white/[0.07] hover:text-foreground"
    >
      {children}
    </Link>
  );
}
