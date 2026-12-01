import { Instagram } from '@/components/instagram-icon'
import { SITE } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <p className="font-serif text-3xl">{"Saty's"}</p>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Unisex Salon</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {"Naini's premier destination for hair, skin, bridal & spa — where every visit is crafted with care."}
          </p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Saty's Unisex Salon on Instagram"
            className="mt-5 inline-flex size-10 items-center justify-center rounded-full border border-border text-gold transition-colors hover:bg-gold hover:text-primary-foreground"
          >
            <Instagram className="size-4" />
          </a>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-gold">Opening Hours</h3>
          <p className="mt-4 text-sm">Open Daily · {SITE.hours.replace(' Daily', '')}</p>
          <p className="mt-1 text-sm text-muted-foreground">Walk-ins welcome · Appointments recommended</p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-gold">Visit Us</h3>
          <address className="mt-4 text-sm not-italic leading-relaxed text-muted-foreground">{SITE.fullAddress}</address>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-gold hover:text-gold-soft"
          >
            {'9VR7+XG Prayagraj, Uttar Pradesh →'}
          </a>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.3em] text-gold">Contact</h3>
          <a href={SITE.phoneHref} className="mt-4 block text-sm hover:text-gold">
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 block text-sm text-muted-foreground hover:text-gold"
          >
            {SITE.instagramHandle}
          </a>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. All rights reserved.
      </div>
    </footer>
  )
}
