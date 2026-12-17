'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'heroImage' | 'meta' | 'title'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, heroImage, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}
  // Imagem de capa do post; se não houver, cai para a imagem de SEO
  const image = heroImage || metaImage

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      className={cn(
        'group border border-border rounded-xl overflow-hidden bg-card hover:cursor-pointer shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-primary/50 hover:shadow-md motion-reduce:transition-none',
        className,
      )}
      ref={card.ref}
    >
      <div aria-hidden={!image || undefined} className="relative aspect-video w-full overflow-hidden bg-muted">
        {image && typeof image === 'object' && (
          <Media
            fill
            imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
            pictureClassName="contents"
            resource={image}
            size="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        )}
      </div>
      <div className="p-4">
        {showCategories && hasCategories && (
          <div className="uppercase text-xs font-medium tracking-wider text-primary mb-3">
            {categories?.map((category, index) => {
              if (typeof category === 'object') {
                const { title: titleFromCategory } = category

                const categoryTitle = titleFromCategory || 'Untitled category'

                const isLast = index === categories.length - 1

                return (
                  <Fragment key={index}>
                    {categoryTitle}
                    {!isLast && <Fragment>, &nbsp;</Fragment>}
                  </Fragment>
                )
              }

              return null
            })}
          </div>
        )}
        {titleToUse && (
          <div className="prose">
            <h3 className="text-lg font-semibold leading-snug tracking-tight">
              <Link className="not-prose group-hover:text-primary" href={href} ref={link.ref}>
                {titleToUse}
              </Link>
            </h3>
          </div>
        )}
        {description && (
          <div className="mt-2 text-sm text-muted-foreground">
            <p>{sanitizedDescription}</p>
          </div>
        )}
      </div>
    </article>
  )
}
