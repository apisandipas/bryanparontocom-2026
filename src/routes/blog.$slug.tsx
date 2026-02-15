import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { ArrowLeft } from 'lucide-react'
import { getPostBySlug } from '../lib/blog'
import { renderMarkdown } from '../lib/markdown'

const getPost = createServerFn({ method: 'GET' })
  .inputValidator((input: string) => input)
  .handler(async ({ data: slug }) => {
    const post = getPostBySlug(slug)
    if (!post) throw new Error(`Post not found: ${slug}`)
    const html = await renderMarkdown(post.content)
    return { ...post, html }
  })

export const Route = createFileRoute('/blog/$slug')({
  loader: ({ params }) => getPost({ data: params.slug }),
  component: BlogPost,
})

function BlogPost() {
  const post = Route.useLoaderData()

  return (
    <div className="min-h-screen pt-28 pb-20 px-6">
      <article className="max-w-3xl mx-auto">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-mono font-bold mb-8
            text-ef-fg dark:text-efd-fg
            border-b-2 border-transparent
            hover:border-ef-green hover:text-ef-green
            dark:hover:border-efd-green dark:hover:text-efd-green
            transition-all duration-200 no-underline"
        >
          <ArrowLeft className="w-4 h-4" /> cd ../blog
        </Link>

        <header className="mb-10 brutal-border dark:border-efd-fg
          brutal-shadow-lg dark:shadow-[6px_6px_0px_var(--color-efd-fg)]
          bg-ef-bg-soft dark:bg-efd-bg-soft p-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 not-italic
            text-ef-fg-strong dark:text-efd-fg-strong">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4">
            <time className="text-sm font-mono text-ef-fg dark:text-efd-fg">
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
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
          </div>
        </header>

        <div
          className="prose text-ef-fg dark:text-efd-fg"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </div>
  )
}
