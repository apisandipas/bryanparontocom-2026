import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getAllPosts } from "../lib/blog";
import { GlassCard } from "../components/ui/GlassCard";

const shadowColors: Array<"green" | "blue" | "aqua" | "orange" | "purple"> = [
  "green",
  "blue",
  "aqua",
  "orange",
  "purple",
];

const getallPosts = createServerFn().handler(async () => {
  return getAllPosts().map(({ content: _, ...rest }) => rest);
});

export const Route = createFileRoute("/blog/")({
  loader: () => getallPosts(),
  component: BlogList,
});

function BlogList() {
  const posts = Route.useLoaderData();

  return (
    <div className="min-h-screen pt-36 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h1
          className="text-4xl md:text-5xl font-bold mb-2
          text-ef-fg-strong dark:text-efd-fg-strong
          not-italic"
        >
          Blog
        </h1>
        <p className="cursive text-ef-blue dark:text-efd-blue mb-12">
          thoughts, tutorials, and notes
        </p>
        {posts.length === 0 ? (
          <p className="text-ef-fg dark:text-efd-fg font-mono">
            No posts yet. Check back soon!
          </p>
        ) : (
          <div className="flex flex-col gap-8">
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="no-underline"
              >
                <GlassCard
                  as="article"
                  shadow={shadowColors[i % shadowColors.length]}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                    <h2
                      className="text-xl font-semibold not-italic
                      text-ef-fg-strong dark:text-efd-fg-strong"
                    >
                      {post.title}
                    </h2>
                    <time className="text-xs font-mono text-ef-fg dark:text-efd-fg shrink-0">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <p className="text-sm leading-relaxed text-ef-fg dark:text-efd-fg">
                    {post.excerpt}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 font-mono font-semibold
                            bg-ef-bg dark:bg-efd-bg
                            border-2 border-ef-fg-strong dark:border-efd-fg
                            text-ef-fg-strong dark:text-efd-fg"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
