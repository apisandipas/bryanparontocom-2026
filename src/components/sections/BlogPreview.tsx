import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { GlassCard } from '../ui/GlassCard'
import type { BlogPost } from '../../lib/blog'

const shadowColors: Array<'blue' | 'aqua' | 'green'> = ['blue', 'aqua', 'green']

interface BlogPreviewProps {
  posts: BlogPost[]
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  if (posts.length === 0) return null

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2
          text-ef-fg-strong dark:text-efd-fg-strong">
          Latest Posts
        </h2>
        <p className="cursive text-ef-aqua dark:text-efd-aqua mb-12">
          recent writings
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.slice(0, 3).map((post, i) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="no-underline"
            >
              <GlassCard as="article" className="h-full" shadow={shadowColors[i % shadowColors.length]}>
                <time className="text-xs font-mono text-ef-fg dark:text-efd-fg">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                <h3 className="text-lg font-semibold mt-2 mb-2 not-italic
                  text-ef-fg-strong dark:text-efd-fg-strong">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed
                  text-ef-fg dark:text-efd-fg">
                  {post.excerpt}
                </p>
              </GlassCard>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold font-mono
              text-ef-green dark:text-efd-green
              border-b-3 border-ef-green dark:border-efd-green
              hover:bg-ef-green hover:text-ef-bg
              dark:hover:bg-efd-green dark:hover:text-efd-bg
              transition-all duration-200 no-underline px-1"
          >
            View all posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
