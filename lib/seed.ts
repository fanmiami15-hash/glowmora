import type { Category, Product, Review, User } from './types'
import { LEGACY_PRODUCTS } from './legacy-products'
import { BRAND_CATALOG_PRODUCTS } from './brand-catalog'
import { TRENDING_PRODUCTS } from './trending-products'
import { SEPHORA_BESTSELLER_PRODUCTS } from './sephora-bestsellers'
import { SEPHORA_FRANCE_PRODUCTS } from './sephora-france-products'
import { GIFT_PACK_PRODUCTS } from './gift-packs'
import { TRENDING_REVIEWS } from './trending-reviews'

export const ADMIN_EMAIL = 'admin@gmail.com'
// SHA-256 of the demo admin password
export const ADMIN_PASSWORD_HASH = '4d1cd73bc38d8fd10dae8af56944787cf834207e3a71f7d68ddc852a7b5dc2c3'

export const SEED_USERS: User[] = [
  {
    id: 'admin',
    name: 'Administrateur',
    email: ADMIN_EMAIL,
    passwordHash: ADMIN_PASSWORD_HASH,
    role: 'admin',
    createdAt: '2026-01-01T09:00:00.000Z',
  },
]

export const SEED_CATEGORIES: Category[] = [
  {
    id: 'makeup',
    name: { fr: 'Maquillage', en: 'Makeup' },
    description: { fr: 'Teint, yeux, lèvres : sublimez votre beauté.', en: 'Face, eyes, lips: elevate your beauty.' },
    image: '/images/cat-makeup.png',
  },
  {
    id: 'skincare',
    name: { fr: 'Soin', en: 'Skincare' },
    description: { fr: 'Sérums, crèmes et huiles pour une peau éclatante.', en: 'Serums, creams and oils for radiant skin.' },
    image: '/images/cat-skincare.png',
  },
  {
    id: 'fragrance',
    name: { fr: 'Parfum', en: 'Fragrance' },
    description: { fr: 'Des sillages inoubliables et raffinés.', en: 'Unforgettable, refined scents.' },
    image: '/images/cat-fragrance.png',
  },
  {
    id: 'haircare',
    name: { fr: 'Cheveux', en: 'Haircare' },
    description: { fr: 'Soins réparateurs pour des cheveux sublimes.', en: 'Repairing care for beautiful hair.' },
    image: '/images/cat-haircare.png',
  },
  {
    id: 'gift-sets',
    name: { fr: 'Pack Cadeaux', en: 'Gift Sets' },
    description: { fr: 'Des coffrets beauté prêts à offrir, pour chaque occasion.', en: 'Gift-ready beauty sets for every occasion.' },
    image: 'https://www.sephora.com/productimages/sku/s2205417-main-zoom.jpg?imwidth=315',
  },
  {
    id: 'body',
    name: { fr: 'Bain & Corps', en: 'Bath & Body' },
    description: { fr: 'Rituels de douceur pour le corps.', en: 'Gentle rituals for the body.' },
    image: '/images/cat-body.png',
  },
]

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'cerave-hydrating-cleanser',
    name: 'Hydrating Cleanser 236 ml',
    brand: 'CeraVe',
    categoryId: 'skincare',
    price: 14.9,
    description: {
      fr: 'Nettoyant doux pour peaux normales à sèches. Formulé avec trois céramides essentiels et de l’acide hyaluronique pour nettoyer sans altérer la barrière protectrice de la peau.',
      en: 'A gentle cleanser for normal to dry skin, formulated with three essential ceramides and hyaluronic acid to cleanse without disrupting the skin barrier.',
    },
    image: 'https://onlinepharmacy.ie/cdn/shop/files/CeraVeHydratingCleanser236ml.webp?v=1768169734',
    stock: 18,
    isNew: true,
    isBestseller: true,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.7,
  },
  {
    id: 'la-roche-posay-anthelios-uvmune',
    name: 'Anthelios UVMune 400 Fluide Invisible SPF50+',
    brand: 'La Roche-Posay',
    categoryId: 'skincare',
    price: 24.9,
    description: {
      fr: 'Fluide solaire SPF50+ à très haute protection UVA/UVB, présenté en format 50 ml. Vérifier la version et l’étiquetage du produit reçu avant utilisation.',
      en: 'SPF50+ sunscreen fluid offering very high UVA/UVB protection, shown in a 50 ml format. Check the version and product label on the item received before use.',
    },
    image: 'https://b.cdnsbn.com/images/products/xl/27735308101-4.jpg',
    stock: 16,
    isNew: true,
    isBestseller: true,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.8,
  },
  {
    id: 'chanel-coco-mademoiselle-edp',
    name: 'Coco Mademoiselle Eau de Parfum',
    brand: 'CHANEL',
    categoryId: 'fragrance',
    price: 135,
    description: {
      fr: 'Eau de Parfum iconique aux notes fraîches et ambrées. La photo correspond au flacon Coco Mademoiselle.',
      en: 'An iconic Eau de Parfum with fresh and ambery notes. The image shows the Coco Mademoiselle bottle.',
    },
    image: 'https://www.chanel.com/images/t_one/w_0.51%2Ch_0.51%2Cc_crop/q_auto%3Agood%2Cf_auto%2Cfl_lossy%2Cdpr_1.1/w_1920/coco-mademoiselle-eau-de-parfum-spray-6-8fl-oz--packshot-default-116570-9564893216798.jpg',
    stock: 8,
    isNew: false,
    isBestseller: true,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.6,
  },
  {
    id: 'dior-addict-lip-glow-001',
    name: 'Dior Addict Lip Glow 001 Pink',
    brand: 'Dior',
    categoryId: 'makeup',
    price: 42,
    description: {
      fr: 'Baume à lèvres Dior Addict Lip Glow, teinte 001 Pink, qui révèle une couleur rosée naturelle.',
      en: 'Dior Addict Lip Glow lip balm in shade 001 Pink, designed to reveal a natural-looking rosy tint.',
    },
    image: 'https://img.pchome.com.tw/cs/items/DDBH21A900GLP7E/000001_1701763369.jpg',
    secondaryImage: 'https://a.cdnsbn.com/images/products/xl/26531780102-1.jpg',
    stock: 14,
    isNew: true,
    isBestseller: true,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.5,
  },
  {
    id: 'the-ordinary-niacinamide-zinc',
    name: 'Niacinamide 10% + Zinc 1% 30 ml',
    brand: 'The Ordinary',
    categoryId: 'skincare',
    price: 9.9,
    description: {
      fr: 'Sérum à la niacinamide 10% et au zinc 1%, conçu pour cibler l’apparence des imperfections et l’excès de sébum.',
      en: 'A serum with 10% niacinamide and 1% zinc, designed to target the appearance of blemishes and excess oil.',
    },
    image: 'https://www.mhtmultiservice.com/cdn/shop/files/0.-THE-ORDINARY-Niacinamide-10_-_-Zinc-1_-Formule-Anti-Imperfections-60-Ml-ordinary-38111633_1080x.jpg?v=1760913313',
    secondaryImage: 'https://media.ulta.com/i/ulta/2551167cm_alt01?fmt=auto&h=600&w=600',
    stock: 20,
    isNew: false,
    isBestseller: true,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.7,
  },
  {
    id: 'rare-beauty-soft-pinch-blush',
    name: 'Soft Pinch Liquid Blush',
    brand: 'Rare Beauty',
    categoryId: 'makeup',
    price: 27,
    description: {
      fr: 'Blush liquide Soft Pinch à la texture légère et pigmentée. La teinte visible sur la photo est un rose doux.',
      en: 'Soft Pinch liquid blush with a lightweight, pigmented texture. The shade shown in the product image is a soft pink.',
    },
    image: 'https://volaremakeup.com/cdn/shop/files/s2911741-main-zoom.webp?v=1760351496&width=1400',
    stock: 12,
    isNew: true,
    isBestseller: false,
    createdAt: '2026-12-01T10:00:00.000Z',
    demoRating: 4.8,
  },
  ...BRAND_CATALOG_PRODUCTS,
  ...LEGACY_PRODUCTS,
  ...TRENDING_PRODUCTS,
  ...SEPHORA_BESTSELLER_PRODUCTS,
  ...GIFT_PACK_PRODUCTS,
  ...SEPHORA_FRANCE_PRODUCTS,
]

const r = (
  id: string,
  productId: string,
  userName: string,
  rating: number,
  comment: string,
  createdAt: string,
): Review => ({ id, productId, userId: `seed-${userName}`, userName, rating, comment, createdAt, isDemo: true })

const BASE_SEED_REVIEWS: Review[] = [
  r('r1', 'cerave-hydrating-cleanser', 'Camille', 5, 'Nettoie en douceur sans laisser la peau sèche.', '2026-09-02T10:00:00.000Z'),
  r('r2', 'la-roche-posay-anthelios-uvmune', 'Sarah', 5, 'Texture légère et protection facile à appliquer.', '2026-09-20T10:00:00.000Z'),
  r('r3', 'chanel-coco-mademoiselle-edp', 'Emily', 5, 'Un parfum élégant et reconnaissable.', '2026-10-05T10:00:00.000Z'),
  r('r4', 'dior-addict-lip-glow-001', 'Inès', 5, 'Une jolie teinte rose naturelle.', '2026-10-30T10:00:00.000Z'),
  r('r5', 'the-ordinary-niacinamide-zinc', 'Léa', 5, 'Sérum facile à intégrer à ma routine.', '2026-07-14T10:00:00.000Z'),
  r('r6', 'rare-beauty-soft-pinch-blush', 'Yasmine', 5, 'Très joli rendu et bonne pigmentation.', '2026-08-01T10:00:00.000Z'),
  ...TRENDING_REVIEWS,
]

// Clearly marked storefront preview content, never presented as verified customer feedback.
const previewComments: Record<string, { fr: string[]; en: string[] }> = {
  skincare: {
    fr: [
      'Texture agréable et facile à intégrer à une routine quotidienne.',
      'Une belle découverte pour compléter simplement sa routine beauté.',
      'Application agréable et format pratique pour tous les jours.',
      'Une présentation soignée et une utilisation toute simple.',
      'Un produit intéressant pour varier sa routine de soin.',
      'J’apprécie son côté pratique et sa texture agréable.',
      'Une jolie addition à une routine beauté bien organisée.',
      'Facile à utiliser et agréable dans une routine quotidienne.',
      'Un format pratique qui trouve facilement sa place dans la salle de bain.',
      'Une expérience d’utilisation agréable et sans complication.',
    ],
    en: [
      'A pleasant texture that is easy to add to a daily routine.',
      'A lovely find to complete an everyday beauty routine.',
      'Pleasant to apply, with a practical everyday format.',
      'Thoughtful presentation and simple everyday use.',
      'An interesting option to add variety to a skincare routine.',
      'I like how practical it is and how pleasant the texture feels.',
      'A lovely addition to a well-organized beauty routine.',
      'Easy to use and pleasant as part of a daily routine.',
      'A practical size that fits easily into the bathroom.',
      'A pleasant, uncomplicated user experience.',
    ],
  },
  makeup: {
    fr: [
      'Application facile et joli rendu pour un look soigné.',
      'Un bel essentiel pour compléter son maquillage au quotidien.',
      'Une texture agréable et un format facile à utiliser.',
      'J’aime beaucoup la présentation et la facilité d’application.',
      'Un joli produit à intégrer à sa routine maquillage.',
      'Pratique pour réaliser un maquillage simple et élégant.',
      'Une belle option pour compléter sa trousse beauté.',
      'Facile à appliquer avec un rendu délicat.',
      'Un produit agréable à utiliser au quotidien.',
      'Une présentation soignée et une utilisation intuitive.',
    ],
    en: [
      'Easy to apply, with a lovely finish for a polished look.',
      'A lovely essential for an everyday makeup look.',
      'A pleasant texture and an easy-to-use format.',
      'I really like the presentation and how easy it is to apply.',
      'A lovely product to add to a makeup routine.',
      'Practical for creating a simple, elegant makeup look.',
      'A nice option to complete a beauty bag.',
      'Easy to apply with a delicate-looking finish.',
      'A pleasant product for everyday use.',
      'Thoughtful presentation and intuitive use.',
    ],
  },
  fragrance: {
    fr: [
      'Une senteur élégante qui apporte une belle touche au quotidien.',
      'Un joli parfum, parfait pour compléter sa collection.',
      'Une belle présentation et un parfum agréable à découvrir.',
      'Un choix élégant pour les amateurs de belles fragrances.',
      'Un parfum qui trouve facilement sa place dans une collection.',
      'J’apprécie son univers et la présentation du flacon.',
      'Une jolie idée pour varier ses parfums au quotidien.',
      'Une fragrance agréable pour une touche raffinée.',
      'Un bel objet à offrir ou à ajouter à sa collection.',
      'Une présentation soignée qui met bien le parfum en valeur.',
    ],
    en: [
      'An elegant scent that adds a lovely touch to everyday moments.',
      'A lovely fragrance to add to a collection.',
      'Beautiful presentation and a fragrance worth discovering.',
      'An elegant choice for fragrance lovers.',
      'A scent that fits easily into a fragrance collection.',
      'I like its character and the bottle presentation.',
      'A lovely way to vary everyday fragrance choices.',
      'A pleasant fragrance for a refined touch.',
      'A beautiful item to gift or add to a collection.',
      'Thoughtful presentation that showcases the fragrance nicely.',
    ],
  },
  haircare: {
    fr: [
      'Un geste simple à intégrer dans sa routine capillaire.',
      'Une belle addition à une routine de soin des cheveux.',
      'Format pratique et utilisation facile au quotidien.',
      'Une présentation agréable et une routine simplifiée.',
      'Un produit intéressant pour compléter ses essentiels cheveux.',
      'Facile à utiliser dans une routine capillaire régulière.',
      'Une option pratique pour prendre soin de ses cheveux.',
      'J’apprécie le format et la simplicité d’utilisation.',
      'Une jolie découverte pour compléter sa sélection capillaire.',
      'Un produit agréable à intégrer à ses habitudes.',
    ],
    en: [
      'An easy step to add to a haircare routine.',
      'A lovely addition to a haircare routine.',
      'A practical format and easy everyday use.',
      'Pleasant presentation and a simpler routine.',
      'An interesting addition to haircare essentials.',
      'Easy to use as part of a regular haircare routine.',
      'A practical option for everyday haircare.',
      'I like the format and how simple it is to use.',
      'A lovely find to complete a haircare selection.',
      'A pleasant product to add to everyday habits.',
    ],
  },
  body: {
    fr: [
      'Une texture agréable pour un moment de soin tout en douceur.',
      'Un joli essentiel pour prendre soin de soi au quotidien.',
      'Une présentation soignée et une utilisation agréable.',
      'Un format pratique pour compléter ses produits de soin.',
      'Une belle addition à un rituel de soin personnel.',
      'Facile à intégrer dans une routine bien-être.',
      'Une texture plaisante et une expérience toute simple.',
      'Un produit agréable pour un moment de détente.',
      'J’apprécie son côté pratique et sa présentation.',
      'Une jolie découverte pour compléter ses essentiels.',
    ],
    en: [
      'A pleasant texture for a gentle self-care moment.',
      'A lovely essential for everyday self-care.',
      'Thoughtful presentation and pleasant everyday use.',
      'A practical format to complete a personal care selection.',
      'A lovely addition to a personal care ritual.',
      'Easy to add to a wellness routine.',
      'A pleasant texture and a simple experience.',
      'A nice product for a relaxing moment.',
      'I like how practical it is and its presentation.',
      'A lovely find to complete everyday essentials.',
    ],
  },
  'gift-sets': {
    fr: [
      'Une jolie sélection, idéale pour offrir ou se faire plaisir.',
      'Un coffret bien présenté pour une attention pleine de douceur.',
      'Une belle idée cadeau avec une sélection harmonieuse.',
      'Une présentation soignée qui donne envie de l’offrir.',
      'Un assortiment agréable pour découvrir plusieurs essentiels.',
      'Une jolie attention pour une occasion spéciale.',
      'Un coffret pratique pour faire plaisir facilement.',
      'Une sélection bien pensée pour les amateurs de beauté.',
      'Un bel ensemble à offrir ou à garder pour soi.',
      'Une présentation élégante pour un cadeau réussi.',
    ],
    en: [
      'A lovely selection, perfect for gifting or treating yourself.',
      'A nicely presented set for a thoughtful gift.',
      'A lovely gift idea with a harmonious selection.',
      'Thoughtful presentation that makes it a pleasure to give.',
      'A pleasant assortment for discovering several essentials.',
      'A lovely gesture for a special occasion.',
      'A practical set for making someone happy.',
      'A well-considered selection for beauty lovers.',
      'A beautiful set to gift or keep for yourself.',
      'Elegant presentation for a thoughtful gift.',
    ],
  },
}
const reviewedCounts = new Map<string, number>()
for (const review of BASE_SEED_REVIEWS) {
  reviewedCounts.set(review.productId, (reviewedCounts.get(review.productId) ?? 0) + 1)
}
const previewNames = ['Amira', 'Lina', 'Nora', 'Maya', 'Salma', 'Inès', 'Yasmine', 'Camille', 'Rania', 'Meriem']

// Ten sample ratings/comments per catalogue product. Every generated entry is marked isDemo.
const GENERATED_PREVIEW_REVIEWS: Review[] = SEED_PRODUCTS.flatMap((product) => {
  const existingCount = reviewedCounts.get(product.id) ?? 0
  const remaining = Math.max(0, 10 - existingCount)
  if (!remaining) return []
  const comments = previewComments[product.categoryId] ?? previewComments.skincare
  const nameIndex = Array.from(product.id).reduce((sum, char) => sum + char.charCodeAt(0), 0) % previewNames.length
  return Array.from({ length: remaining }, (_, index) => {
    const reviewNumber = existingCount + index + 1
    const name = previewNames[(nameIndex + index) % previewNames.length]
    const date = new Date(Date.UTC(2026, 10, 20 + (index % 10), 10 + (index % 8), 0, 0)).toISOString()
    return {
      id: 'preview-catalog-' + product.id + '-' + reviewNumber,
      productId: product.id,
      userId: 'preview-catalog-user-' + product.id + '-' + reviewNumber,
      userName: name,
      rating: index % 5 === 2 ? 4 : 5,
      comment: comments.fr[(reviewNumber - 1) % comments.fr.length],
      commentEn: comments.en[(reviewNumber - 1) % comments.en.length],
      createdAt: date,
      isDemo: true,
    }
  })
})

export const SEED_REVIEWS: Review[] = [...BASE_SEED_REVIEWS, ...GENERATED_PREVIEW_REVIEWS]
