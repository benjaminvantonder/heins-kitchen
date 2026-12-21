export type CategoryId = 'fudge-boxes' | 'gift-boxes'

export interface OptionDef {
  id: string
  label: string
  note?: string
}

export interface OptionGroup {
  id: string
  label: string
  options: OptionDef[]
  defaultOptionId: string
}

export interface Product {
  slug: string
  name: string
  price: number
  category: CategoryId
  categoryLabel: string
  size?: 10 | 20 | 30
  image: string
  imageAlt: string
  /** 'photo' renders the original rectangular photograph inside a framed image box. */
  imageMode?: 'cutout' | 'photo'
  eyebrow: string
  blurb: string
  description: string
  includes?: string[]
  optionGroups?: OptionGroup[]
  tags: string[]
  badge?: string
  featured?: boolean
}

export const DELIVERY_FEE = 65
export const FREE_DELIVERY_THRESHOLD = 750

export const FUDGE_SIZE_ORDER: Record<number, string> = {
  10: '10 Packet Box',
  20: '20 Packet Box',
  30: '30 Packet Box',
}

const jamGroup: OptionGroup = {
  id: 'jam',
  label: 'Select your favourite jam',
  defaultOptionId: 'tomato',
  options: [
    { id: 'fig', label: 'Fig Jam' },
    { id: 'gooseberry', label: 'Gooseberry Jam' },
    { id: 'apricot', label: 'Apricot Jam' },
    { id: 'nightshade', label: 'Nightshade Jam', note: '(nastergal)' },
    { id: 'tomato', label: 'Tomato Jam' },
    { id: 'watermelon', label: 'Watermelon Preserve' },
  ],
}

const rusksGroup: OptionGroup = {
  id: 'rusks',
  label: 'Select your favourite type of rusk',
  defaultOptionId: 'chunky',
  options: [
    { id: 'all-bran', label: 'All Bran' },
    { id: 'chunky', label: 'Chunky Crunchy' },
    { id: 'orange', label: 'Orange Peel' },
    { id: 'buttermilk', label: 'Buttermilk' },
  ],
}

export const products: Product[] = [
  {
    slug: '10-packet-box',
    name: '10 Packet Box',
    price: 230,
    category: 'fudge-boxes',
    categoryLabel: 'Fudge Boxes',
    size: 10,
    image: '/images/products/fudge-10.png',
    imageAlt:
      'Stack of individually wrapped Hein’s Kitchen traditional South African fudge packets',
    eyebrow: 'Fudge Box',
    blurb: 'Ten wrapped packets of our traditional fudge — the everyday favourite.',
    description:
      'Handmade traditional South African fudge crafted from our 1997 family recipe using premium ingredients. Ideal for gifting or sharing.',
    includes: ['10 x individually wrapped packets of traditional South African fudge'],
    tags: ['fudge', 'box', '10 packets', 'traditional', 'share', 'everyday', 'best seller'],
    badge: 'Best Seller',
    featured: false,
  },
  {
    slug: '20-packet-box',
    name: '20 Packet Box',
    price: 440,
    category: 'fudge-boxes',
    categoryLabel: 'Fudge Boxes',
    size: 20,
    image: '/images/products/fudge-20.png',
    imageAlt:
      'Hein’s Kitchen fudge packets arranged on marble with a bowl of fudge blocks',
    eyebrow: 'Fudge Box',
    blurb: 'Twenty wrapped packets — our most popular box for sharing.',
    description:
      'Double the fudge, double the smiles. Twenty individually wrapped packets of our traditional South African fudge, handmade in small batches from our 1997 family recipe.',
    includes: ['20 x individually wrapped packets of traditional South African fudge'],
    tags: ['fudge', 'box', '20 packets', 'traditional', 'share', 'gift', 'popular'],
    badge: 'Most Popular',
    featured: false,
  },
  {
    slug: '30-packet-box',
    name: '30 Packet Box',
    price: 625,
    category: 'fudge-boxes',
    categoryLabel: 'Fudge Boxes',
    size: 30,
    image: '/images/products/fudge-30.png',
    imageAlt:
      'A generous pile of Hein’s Kitchen traditional fudge packets beside a small plant',
    eyebrow: 'Fudge Box',
    blurb: 'Thirty wrapped packets — the best value for parties and offices.',
    description:
      'Our biggest box of handmade traditional South African fudge — thirty individually wrapped packets, perfect for parties, offices, markets and serious fudge lovers.',
    includes: ['30 x individually wrapped packets of traditional South African fudge'],
    tags: ['fudge', 'box', '30 packets', 'traditional', 'party', 'office', 'bulk', 'value'],
    badge: 'Best Value',
    featured: false,
  },
  {
    slug: 'the-cookie-collection',
    name: 'The Cookie Collection',
    price: 325,
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    image: '/images/products/cookie-collection.png',
    imageAlt:
      'Kraft gift box with orange ribbon behind wrapped cookies and Hein’s Kitchen fudge packets',
    imageMode: 'photo',
    eyebrow: 'Gift Box',
    blurb: 'Three giant homemade cookies and six packets of fudge in a ribboned gift box.',
    description:
      'A thoughtful gift box of homemade treats, wrapped and ribboned by hand. The Cookie Collection pairs three generous cookies with six packets of our traditional fudge.',
    includes: [
      '1 x Giant Ginger cookie',
      '1 x Giant Cookie Wheel',
      '1 x Giant More Choc than Chip Cookie',
      '6 x Hein’s Kitchen Fudge packets',
    ],
    tags: [
      'gift',
      'box',
      'cookie',
      'cookies',
      'biscuit',
      'ginger',
      'chocolate',
      'choc chip',
      'collection',
      'hamper',
    ],
    badge: 'Best Seller',
    featured: true,
  },
  {
    slug: 'the-homemade-collection',
    name: 'The Homemade Collection',
    price: 375,
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    image: '/images/products/homemade-collection.png',
    imageAlt:
      'Ribboned kraft gift box with a jar of Ina Lessing jam, homemade rusks and Hein’s Kitchen fudge packets',
    imageMode: 'photo',
    eyebrow: 'Gift Box',
    blurb: 'Ina Lessing jam, homemade rusks and six packets of fudge — your choice of flavours.',
    description:
      'Our Homemade Collection brings the farm kitchen to your table: a jar of Ina Lessing jam, a bag of homemade rusks and six packets of Hein’s fudge, all packed in a ribboned gift box.',
    includes: [
      '1 x delicious Ina Lessing Jam (choose your favourite below)',
      '1 x delicious Ina Lessing homemade rusks (choose your favourite below)',
      '6 x Hein’s Kitchen fudge packets',
    ],
    optionGroups: [jamGroup, rusksGroup],
    tags: [
      'gift',
      'box',
      'homemade',
      'jam',
      'ina lessing',
      'rusks',
      'fig',
      'gooseberry',
      'apricot',
      'tomato',
      'collection',
      'hamper',
    ],
    badge: 'Best Seller',
    featured: true,
  },
  {
    slug: 'the-sweet-treat-collection',
    name: 'The Sweet-Treat Collection',
    price: 345,
    category: 'gift-boxes',
    categoryLabel: 'Gift Boxes',
    image: '/images/products/sweet-treat-collection.png',
    imageAlt:
      'Gift box filled with Ina Lessing cookies, Dutch waffles, nougat and Hein’s Kitchen fudge packets',
    imageMode: 'photo',
    eyebrow: 'Gift Box',
    blurb: 'Crunchie Slap, Dutch Waffles, nougat and six packets of fudge — a little of everything.',
    description:
      'A little bit of everything sweet: Ina Lessing’s Crunchie Slap and Dutch Waffles, Wedgewood Cranberry & Almond Nougat and six packets of Hein’s fudge — beautifully boxed for gifting.',
    includes: [
      '1 x Ina Lessing Crunchie Slap',
      '1 x delicious Ina Lessing Dutch Waffles',
      '1 x Wedgewood 100g Cranberry & Almond Nougat',
      '6 x Hein’s Kitchen fudge packets',
    ],
    tags: [
      'gift',
      'box',
      'sweet',
      'treat',
      'waffles',
      'nougat',
      'cranberry',
      'almond',
      'crunchy',
      'collection',
      'hamper',
    ],
    badge: 'Best Seller',
    featured: true,
  },
]

export const fudgeBoxes = products.filter((product) => product.category === 'fudge-boxes')
export const giftBoxes = products.filter((product) => product.category === 'gift-boxes')
export const bestSellers = products.filter((product) => product.featured)

export function getProduct(slug: string | undefined): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getDefaultSelections(product: Product) {
  return (product.optionGroups ?? []).map((group) => {
    const option =
      group.options.find((candidate) => candidate.id === group.defaultOptionId) ?? group.options[0]
    return {
      groupId: group.id,
      groupLabel: group.label,
      optionId: option.id,
      optionLabel: option.label,
      optionNote: option.note,
    }
  })
}

export function searchProducts(query: string): Product[] {
  const terms = query
    .toLowerCase()
    .replace(/[’']/g, '')
    .split(/\s+/)
    .filter(Boolean)

  if (terms.length === 0) return products

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.categoryLabel,
      product.description,
      ...(product.includes ?? []),
      ...(product.tags ?? []),
      ...(product.optionGroups ?? []).flatMap((group) => group.options.map((option) => option.label)),
    ]
      .join(' ')
      .toLowerCase()
      .replace(/[’']/g, '')

    return terms.every((term) => haystack.includes(term))
  })
}
