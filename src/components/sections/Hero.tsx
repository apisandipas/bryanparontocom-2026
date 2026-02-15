import { ArrowRight, BookOpen, Terminal } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16
      bg-ef-bg dark:bg-efd-bg"
    >
      {/* Decorative corner blocks */}
      <div
        className="absolute top-20 left-8 w-16 h-16 bg-ef-green dark:bg-efd-green
        brutal-border dark:border-efd-fg rotate-12 hidden lg:block"
      />
      <div
        className="absolute bottom-20 right-12 w-12 h-12 bg-ef-orange dark:bg-efd-orange
        brutal-border dark:border-efd-fg -rotate-6 hidden lg:block"
      />
      <div
        className="absolute top-40 right-20 w-8 h-8 bg-ef-aqua dark:bg-efd-aqua
        brutal-border dark:border-efd-fg rotate-45 hidden lg:block"
      />
      <div
        className="absolute bottom-40 left-16 w-10 h-10 bg-ef-purple dark:bg-efd-purple
        brutal-border dark:border-efd-fg -rotate-12 hidden lg:block"
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Terminal-style intro */}
        <div
          className="brutal-border dark:border-efd-fg brutal-shadow-lg
          dark:shadow-[6px_6px_0px_var(--color-efd-fg)]
          bg-ef-bg-soft dark:bg-efd-bg-soft p-8 md:p-12"
        >
          <div className="flex items-center gap-2 mb-6 text-ef-fg dark:text-efd-fg text-sm">
            <Terminal className="w-4 h-4" />
            <span className="font-mono">~/about_me</span>
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold tracking-tight mb-2
            text-ef-fg-strong dark:text-efd-fg-strong"
          >
            Bryan Paronto
          </h1>
          <p
            className="text-xl md:text-2xl mb-3 cursive
            text-ef-green dark:text-efd-green"
          >
            Senior Software Engineer &amp; Consultant
          </p>
          <p
            className="text-base md:text-lg mb-10 leading-relaxed
            text-ef-fg dark:text-efd-fg"
          >
            Crafting full-stack systems and pixel-perfect interfaces.
            Linux tinkerer, Emacs hacker, and relentless customizer of
            everything.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button as="a" href="#projects" variant="primary">
              View Projects <ArrowRight className="w-4 h-4" />
            </Button>
            <Link to="/blog">
              <Button variant="secondary" as="button">
                <BookOpen className="w-4 h-4" /> Read Blog
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
