export const SITE = {
  name: "Saty's Unisex Salon",
  hours: '10:30 AM – 8:00 PM Daily',
  phoneDisplay: '088587 99223',
  phoneHref: 'tel:+918858799223',
  instagramUrl:
    'https://www.instagram.com/satysunisexsalon_naini?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==',
  instagramHandle: '@satysunisexsalon_naini',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Saty%27s+Unisex+Salon+Mewa+Lal+Bagiya+Chauraha+Naini+Prayagraj',
  shortAddress: 'Mewa Lal Bagiya Chauraha, Naini, Prayagraj',
  fullAddress:
    '14-B, Second Floor, above ICICI Bank, Mewa Lal Bagiya Chauraha, beside Indian Oil Petrol Pump, Naini, Prayagraj, Uttar Pradesh 211008',
}

export type GalleryItem = {
  type: 'photo' | 'reel'
  /** Overrides the default layout, where reels span two rows and photos span one. */
  tall?: boolean
  src: string
  alt: string
  title: string
  category: string
  href: string
}

export const GALLERY: GalleryItem[] = [
  {
    type: 'reel',
    tall: false,
    src: '/images/bridal-red.png',
    alt: 'Smiling bride in a red embroidered lehenga with gold jewellery',
    title: 'Royal Maroon Bridal Look',
    category: 'Bridal Makeup',
    href: 'https://www.instagram.com/satysunisexsalon_naini/reel/DVtb1H5ia1v',
  },
  {
    type: 'reel',
    tall: true,
    src: '/images/bridal-maroon.png',
    alt: 'Bride in a maroon velvet lehenga with green kundan jewellery and smoky eye makeup',
    title: 'Classic Red Bridal Glow',
    category: 'Bridal Makeup',
    href: 'https://www.instagram.com/satysunisexsalon_naini/reel/DR-jIHnk1I1',
  },
    {
    type: 'reel',
    tall: true,
    src: 'src: '/images/reel-magenta.png',',
    alt: 'Bride in a magenta embroidered lehenga with kundan jewellery and shimmer eye makeup',
    title: 'Royal Magenta Bridal Look',
    category: 'Bridal Makeup',
    href: 'https://instagram.com',
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/MxVTr44H/bride.jpg',
    alt: 'Close-up of a bride with smoky plum eye makeup, nath and henna-adorned hands',
    title: 'Signature Smoky Bridal Eyes',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    tall: true,
    src: 'https://i.ibb.co/pBV0qV6J/bride2.jpg',
    alt: 'Bride in a maroon velvet lehenga with chooda and kaleere, posing with a hand to her hair',
    title: 'Velvet Royale Bride',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/groom-styling.jpg',
    alt: 'Groom in a red safa and ivory sherwani with a layered pearl necklace',
    title: 'Regal Groom Styling',
    category: 'Groom Styling',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/8DMMn2mR/ipg-groom.jpg',
    alt: 'Groom styled in a tailored black tuxedo suit with satin lapels',
    title: 'Regal Groom Styling',
    category: 'Groom Styling',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/engagement-makeup.jpg',
    alt: 'Engagement makeup with lilac smoky eyes and a pastel embroidered outfit',
    title: 'Lilac Engagement Glam',
    category: 'Engagement Makeover',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    tall: true,
    src: 'https://i.ibb.co/BVkj1v7K/bride3.jpg',
    alt: 'Full-length bride in a red lehenga and veil against a carved wooden backdrop',
    title: 'Timeless Red Lehenga Look',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/CshN3MhQ/engagement2.jpg',
    alt: 'Engagement couple styled in ivory, posing before a pink floral wall',
    title: 'Engagement Couple Styling',
    category: 'Engagement Makeover',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/mens-textured-cut.jpg',
    alt: "Side profile of a men's textured haircut with a sculpted beard",
    title: 'Textured Crop & Beard Sculpt',
    category: "Men's Grooming",
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    tall: true,
    src: '/images/gallery/bridal-braid.jpg',
    alt: 'Bridal braid woven with gold paranda and fresh flowers',
    title: 'Floral Paranda Bridal Braid',
    category: 'Bridal Hair',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/V0QZdKpd/bridefront.jpg',
    alt: 'Bride in a rani-pink lehenga with an emerald kundan necklace and maang tikka',
    title: 'Rani Pink Kundan Bride',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/curls-half-up.jpg',
    alt: 'Half-up hairstyle with voluminous bronze curls and a pearl hair accessory',
    title: 'Romantic Half-Up Curls',
    category: 'Hair Styling',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    tall: true,
    src: 'https://i.ibb.co/TBVny1f4/bridefront2.jpg',
    alt: 'Bride in a magenta and multicolour heritage lehenga inside the salon',
    title: 'Heritage Lehenga Bride',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/prbFZBkL/2hair.jpg',
    alt: 'Long, glossy, straight brunette hair after a smoothening treatment',
    title: 'Glass-Silk Smoothening',
    category: 'Hair Treatment',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/bride-velvet-maroon.jpg',
    alt: 'Bride in a maroon velvet lehenga with a statement choker and red chooda',
    title: 'Maroon Velvet Elegance',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: 'https://i.ibb.co/QvQsfDm9/bride4.jpg',
    alt: 'Bride in red reflected in a round mirror inside the salon',
    title: 'Mirror Moment Bride',
    category: 'Bridal Makeup',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/salon-studio.jpg',
    alt: "Saty's styling floor with gold-framed mirrors and a globe chandelier",
    title: 'The Gold Studio',
    category: 'Inside Saty’s',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/salon-lounge.jpg',
    alt: "Black leather styling chairs and product shelves inside Saty's salon",
    title: 'The Styling Lounge',
    category: 'Inside Saty’s',
    href: SITE.instagramUrl,
  },
  {
    type: 'photo',
    src: '/images/gallery/salon-exterior.jpg',
    alt: "Illuminated Saty's Unisex Salon signboard at night",
    title: 'Find Us in Naini',
    category: 'Inside Saty’s',
    href: SITE.instagramUrl,
  },
]
