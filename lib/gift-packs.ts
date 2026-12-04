import type { Product } from './types'

// Official Sephora gift-set selections; each image points to its distinct Sephora SKU packshot.
const GIFT_PACK_DATA = [
  { id: "gift-pack-marc-jacobs-mini-daisy", name: "Pack Cadeaux — Daisy Duo", brand: "Marc Jacobs Beauty", price: 87, sku: 2930618, fr: "Un duo floral Daisy en format classique et voyage, une idée cadeau élégante pour les amatrices de parfums.", en: "A floral Daisy duo in full and travel sizes, an elegant gift for fragrance lovers." },
  { id: "gift-pack-marc-jacobs-daisy-travel", name: "Pack Cadeaux — Daisy Signature", brand: "Marc Jacobs Beauty", price: 90, sku: 3017407, fr: "Un coffret Daisy Eau de Toilette avec son vaporisateur de voyage assorti pour emporter son parfum partout.", en: "A Daisy Eau de Toilette gift set with a matching travel spray for fragrance on the go." },
  { id: "gift-pack-valentino-born-in-roma", name: "Pack Cadeaux — Born in Roma", brand: "Valentino", price: 150, sku: 3002409, fr: "Un coffret floral Born in Roma avec un format généreux et un vaporisateur miniature assorti.", en: "A floral Born in Roma set with a full-size fragrance and a matching travel spray." },
  { id: "gift-pack-sol-bum-bum", name: "Pack Cadeaux — Brazilian Bum Bum", brand: "Sol de Janeiro", price: 34, sku: 2205417, fr: "Un rituel corps en trois essentiels dans le parfum iconique Cheirosa 62.", en: "A three-piece body ritual in the iconic Cheirosa 62 scent." },
  { id: "gift-pack-armani-acqua-di-gio", name: "Pack Cadeaux — Acqua di Giò", brand: "Armani Beauty", price: 100, sku: 2972446, fr: "Un duo parfum frais Acqua di Giò, avec un flacon et un format pratique à emporter.", en: "A fresh Acqua di Giò fragrance duo with a bottle and a convenient travel size." },
  { id: "gift-pack-burberry-goddess", name: "Pack Cadeaux — Burberry Goddess", brand: "BURBERRY", price: 118, sku: 3009495, fr: "Le parfum Burberry Goddess accompagné de son format voyage, présenté dans un coffret prêt à offrir.", en: "Burberry Goddess fragrance paired with a travel spray in a gift-ready set." },
  { id: "gift-pack-gucci-flora", name: "Pack Cadeaux — Gucci Flora", brand: "Gucci", price: 118, sku: 2946184, fr: "Un duo floral Gucci Flora Gorgeous Gardenia, pensé pour offrir une signature parfumée lumineuse.", en: "A floral Gucci Flora Gorgeous Gardenia duo for gifting a bright signature scent." },
  { id: "gift-pack-viori-hair-ritual", name: "Pack Cadeaux — Rituel Cheveux", brand: "Viori", price: 38.49, sku: 2593895, fr: "Un coffret capillaire avec shampooing, après-shampooing solides et supports en bambou.", en: "A haircare set with shampoo and conditioner bars plus bamboo holders." },
  { id: "gift-pack-sol-beija-flor", name: "Pack Cadeaux — Beija Flor", brand: "Sol de Janeiro", price: 34, sku: 2701357, fr: "Un rituel corps Beija Flor en format découverte, idéal pour une parenthèse parfumée et hydratante.", en: "A Beija Flor body ritual in discovery sizes, ideal for a fragrant, hydrating treat." },
  { id: "gift-pack-good-girl-blush", name: "Pack Cadeaux — Good Girl Blush", brand: "Carolina Herrera", price: 112, sku: 3001385, fr: "Un coffret Good Girl Blush avec son parfum et son format nomade assorti.", en: "A Good Girl Blush gift set with the fragrance and a matching travel size." },
  { id: "gift-pack-givenchy-lip-care", name: "Pack Cadeaux — Givenchy Lip Care", brand: "Givenchy", price: 65, sku: 3022233, fr: "Un duo lèvres Givenchy réunissant une huile gloss Perfecto et le baume Le Rouge Hydra.", en: "A Givenchy lip duo pairing Perfecto lip oil gloss with Le Rouge Hydra balm." },
  { id: "gift-pack-mario-eyeshadow", name: "Pack Cadeaux — Mario Eyes", brand: "MAKEUP BY MARIO", price: 35, sku: 3019429, fr: "Un duo d’ombres à paupières crème aux finis mat et lumineux pour créer plusieurs looks.", en: "A cream eyeshadow duo with matte and shimmer finishes for versatile looks." },
  { id: "gift-pack-mario-lip-trio", name: "Pack Cadeaux — Mario Lips", brand: "MAKEUP BY MARIO", price: 30, sku: 3019445, fr: "Trois crayons lèvres mini dans des teintes faciles à associer pour dessiner et définir les lèvres.", en: "Three mini lip pencils in easy-to-pair shades to define and shape the lips." },
  { id: "gift-pack-merit-signature-lip", name: "Pack Cadeaux — MERIT Signature Lip", brand: "MERIT", price: 50, sku: 3003183, fr: "Un trio de rouges à lèvres Signature dans plusieurs finis, pour varier les looks au quotidien.", en: "A trio of Signature Lip colors in different finishes for everyday versatility." },
  { id: "gift-pack-mph-lip-ciggy", name: "Pack Cadeaux — Lip Ciggy Trio", brand: "m.ph by Mary Phillips", price: 55, sku: 3025046, fr: "Trois teintes Lip Ciggy dans un coffret compact, entre baume et rouge à lèvres.", en: "Three Lip Ciggy shades in a compact set, combining the feel of balm and lipstick." },
  { id: "gift-pack-merit-eye-cheek", name: "Pack Cadeaux — MERIT Glow", brand: "MERIT", price: 54, sku: 3003191, fr: "Un assortiment de quatre essentiels yeux et joues pour un maquillage doux et lumineux.", en: "A four-piece eye and cheek edit for a soft, glowing makeup look." },
  { id: "gift-pack-rare-violet-faves", name: "Pack Cadeaux — Rare Beauty Violet", brand: "Rare Beauty", price: 34, sku: 3014594, fr: "Trois mini essentiels Rare Beauty pour les joues, l’éclat et les lèvres, faciles à emporter.", en: "Three Rare Beauty minis for cheeks, glow and lips, ready to take anywhere." },
  { id: "gift-pack-innbeauty-latte-lips", name: "Pack Cadeaux — Latte Lips", brand: "INNBEAUTY PROJECT", price: 25, sku: 2802403, fr: "Un duo d’huiles-gloss à lèvres en teintes inspirées du latte pour un fini brillant.", en: "A duo of lip oil-gloss hybrids in latte-inspired shades for a glossy finish." },
  { id: "gift-pack-patrick-ta-headlines", name: "Pack Cadeaux — Patrick Ta Blush", brand: "PATRICK TA", price: 52, sku: 3018603, fr: "Un duo blush crème et poudre accompagné d’un baume lèvres dans des teintes gourmandes.", en: "A cream-and-powder blush duo paired with a lip balm in warm, gourmand shades." },
  { id: "gift-pack-laneige-glassy-lips", name: "Pack Cadeaux — LANEIGE Glassy Lips", brand: "LANEIGE", price: 26, sku: 3025400, fr: "Trois mini sérums lèvres teintés aux peptides pour un fini brillant et des lèvres hydratées.", en: "Three mini peptide-infused tinted lip serums for glossy color and hydrated-looking lips." },
] as const

export const GIFT_PACK_PRODUCTS: Product[] = GIFT_PACK_DATA.map((pack) => ({
  id: pack.id,
  name: pack.name,
  brand: pack.brand,
  categoryId: 'gift-sets',
  price: pack.price,
  description: { fr: pack.fr, en: pack.en },
  image: `https://www.sephora.com/productimages/sku/s${pack.sku}-main-zoom.jpg?imwidth=2000`,
  stock: 12,
  isNew: true,
  isBestseller: false,
  createdAt: '2026-12-03T12:00:00.000Z',
}))
