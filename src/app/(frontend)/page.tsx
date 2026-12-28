import type { Metadata } from 'next'

import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { CollectionArchive } from '@/components/CollectionArchive'
import { brand } from '@/config/brand'

// Rota estática; é revalidada ao publicar um post (hook em Posts/hooks/revalidatePost.ts).
export const dynamic = 'force-static'
export const revalidate = 600

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })
  const { home } = brand

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: home.latestLimit,
    overrideAccess: false,
    sort: '-publishedAt',
    select: {
      title: true,
      slug: true,
      categories: true,
      heroImage: true,
      meta: true,
    },
  })

  return (
    <main data-element="agua">
      <section className="border-b border-border">
        <div className="container py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-primary">
              {home.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
              {home.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-pretty md:text-xl">
              {home.lead}
            </p>
            <div className="mt-8">
              <Link
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
                href="/posts"
              >
                {home.primaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ultimos-posts" className="py-16 md:py-20">
        <div className="container mb-8 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight" id="ultimos-posts">
            {home.latestTitle}
          </h2>
          {posts.totalDocs > posts.docs.length && (
            <Link className="text-sm font-medium text-primary hover:underline" href="/posts">
              Ver todos
            </Link>
          )}
        </div>

        {posts.docs.length > 0 ? (
          <CollectionArchive posts={posts.docs} />
        ) : (
          <p className="container text-muted-foreground">{home.empty}</p>
        )}
      </section>
    </main>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: `${brand.name}: ${brand.description}`,
    description: brand.description,
  }
}
