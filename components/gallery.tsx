          'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Play, X } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'
import { SectionHeading } from '@/components/section-heading'
import { GALLERY, SITE, type GalleryItem } from '@/lib/site'
import { cn } from '@/lib/utils'

function GalleryCard({
  item,
  onOpenPhoto,
}: {
  item: GalleryItem
  onOpenPhoto: (item: GalleryItem) => void
}) {
  const isReel = item.type === 'reel'

  const innerContent = (
    <>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      {isReel && (
        <>
          <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/50 text-foreground backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-primary-foreground">
            <Instagram className="size-4" aria-hidden="true" />
          </span>
          <span className="absolute left-3 top-3 rounded-full bg-background/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
            Reel
          </span>
          <span
            className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/40 bg-background/30 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold/90"
            aria-hidden="true"
          >
            <Play className="ml-0.5 size-5 fill-foreground text-foreground group-hover:fill-primary-foreground group-hover:text-primary-foreground" />
          </span>
        </>
      )}

      <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-left">
        <span className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">{item.category}</span>
          <span className="font-serif text-sm leading-snug text-foreground md:text-base">{item.title}</span>
        </span>
        {isReel && (
          <ArrowUpRight
            className="size-4 shrink-0 translate-y-1 text-gold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  )

  return (
    <li className={cn((item.tall ?? isReel) ? 'row-span-2' : 'row-span-1')}>
      {isReel ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.title} — view reel on Instagram`}
          className="group relative block h-full overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenPhoto(item)}
          aria-label={`Open ${item.title} photo`}
          className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          {innerContent}
        </button>
      )}
    </li>
  )
}

export function Gallery() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null)

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="gallery-title"
            eyebrow="Lookbook"
            title="Transformation"
            accent="Gallery"
            description="A curated showcase of styles crafted at Saty's. Tap any photo to view full screen or watch our bridal reels on Instagram."
          />
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#d6249f]/40 bg-background/70 px-4 py-2 text-sm font-semibold backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:border-[#fd5949]"
          >
            <Instagram className="size-5" aria-hidden="true" />
            <span className="bg-gradient-to-r from-[#feda75] via-[#fa7e1e] via-[#d6249f] to-[#962fbf] bg-clip-text text-transparent">
              {SITE.instagramHandle}
            </span>
          </a>
        </div>

        <ul className="mt-12 grid auto-rows-[170px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-3 md:gap-4 lg:auto-rows-[240px]">
          {GALLERY.map((item) => (
            <GalleryCard key={item.src} item={item} onOpenPhoto={setActivePhoto} />
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/50 px-7 py-3.5 text-sm font-medium text-gold-soft transition-all hover:bg-gold hover:text-primary-foreground"
          >
            <Instagram className="size-4" aria-hidden="true" />
            View More on Instagram
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold/40 bg-background shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-sm hover:text-gold"
            >
              <X className="size-5" />
            </button>
            <div className="relative h-[75vh] w-full">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
