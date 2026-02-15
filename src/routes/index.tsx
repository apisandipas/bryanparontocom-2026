import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { BlogPreview } from '../components/sections/BlogPreview'
import { Contact } from '../components/sections/Contact'
import { getAllPosts } from '../lib/blog'

const getLatestPosts = createServerFn().handler(async () => {
  const posts = getAllPosts()
  // Strip content for preview — only need metadata
  return posts.slice(0, 3).map(({ content: _, ...rest }) => rest)
})

export const Route = createFileRoute('/')({
  loader: () => getLatestPosts(),
  component: HomePage,
})

function HomePage() {
  const posts = Route.useLoaderData()

  return (
    <>
      <Hero />
      <Projects />
      <BlogPreview posts={posts.map((p) => ({ ...p, content: '' }))} />
      <Contact />
    </>
  )
}
