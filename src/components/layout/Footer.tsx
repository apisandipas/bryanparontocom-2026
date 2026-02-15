import { Github } from "lucide-react";
import type { SVGProps } from "react";

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socialLinks = [
  { href: "https://github.com/apisandipas", icon: Github, label: "GitHub" },
  {
    href: "https://linkedin.com/in/bryanparonto",
    icon: LinkedinIcon,
    label: "LinkedIn",
  },
];

export function Footer() {
  return (
    <footer
      className="border-t-3 border-ef-fg-strong dark:border-efd-fg py-8 px-6
      bg-ef-bg-soft dark:bg-efd-bg-soft"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ef-fg dark:text-efd-fg font-mono">
          &copy; {new Date().getFullYear()} Bryan Paronto.{" "}
          <span className="cursive text-ef-green dark:text-efd-green">
            All rights reserved.
          </span>
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 brutal-border dark:border-efd-fg
                bg-ef-bg dark:bg-efd-bg
                text-ef-fg dark:text-efd-fg
                hover:bg-ef-green hover:text-ef-bg
                dark:hover:bg-efd-green dark:hover:text-efd-bg
                transition-all duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
