import type { Product, Review } from './types'

const NAMES = ['Camille', 'Sarah', 'Inès', 'Lina', 'Emma', 'Yasmine', 'Chloé', 'Nour', 'Maya', 'Léa', 'Amira', 'Jade', 'Manon', 'Aya', 'Clara', 'Sofia']
const COPY: Record<string, { fr: string[]; en: string[] }> = {
  skincare: {
    fr: ['La texture est agréable et facile à intégrer dans ma routine.', 'Le format est pratique et le produit s’applique facilement.', 'J’aime la sensation après application, sans étape compliquée.', 'Un produit simple à utiliser au quotidien.', 'La présentation est soignée et l’utilisation est facile.', 'Je l’utilise dans ma routine et apprécie sa texture.', 'L’application est rapide et le fini me plaît.', 'Une expérience agréable pour ma routine beauté.', 'Le produit est facile à doser et à appliquer.', 'Bon format pour compléter une routine de soin.'],
    en: ['The texture feels pleasant and fits easily into my routine.', 'The size is practical and the product is easy to apply.', 'I like how it feels after application; no complicated steps.', 'A simple product to use every day.', 'The presentation is neat and it is easy to use.', 'I have added it to my routine and enjoy the texture.', 'Application is quick and I like the finish.', 'A pleasant addition to my beauty routine.', 'It is easy to dispense and apply.', 'A useful size for a skincare routine.'],
  },
  makeup: {
    fr: ['La texture est agréable et le produit est facile à appliquer.', 'Le rendu est joli et facile à travailler.', 'Le format est pratique pour la trousse beauté.', 'J’apprécie la facilité d’application.', 'La présentation est élégante et l’utilisation simple.', 'Une belle addition à ma routine maquillage.', 'Le produit se travaille facilement.', 'J’aime le fini obtenu après application.', 'Pratique à utiliser au quotidien.', 'La texture me plaît et le format est facile à emporter.'],
    en: ['The texture is pleasant and easy to apply.', 'The finish looks lovely and is easy to work with.', 'The size is handy for a makeup bag.', 'I appreciate how easy it is to apply.', 'The presentation is elegant and simple to use.', 'A nice addition to my makeup routine.', 'The product is easy to blend.', 'I like the finish after application.', 'Practical for everyday use.', 'I like the texture and the portable size.'],
  },
  fragrance: {
    fr: ['Une présentation élégante et un parfum agréable à découvrir.', 'Le flacon est joli et facile à présenter.', 'Une belle idée pour compléter une collection parfum.', 'J’apprécie cette expérience olfactive.', 'Le format est pratique et la présentation soignée.', 'Un parfum que j’aime porter selon mes envies.', 'La présentation du flacon est très réussie.', 'Une belle découverte dans ma sélection.', 'J’aime son caractère et son univers.', 'Le produit est présenté avec beaucoup de soin.'],
    en: ['An elegant presentation and a lovely fragrance to discover.', 'The bottle looks beautiful on display.', 'A nice addition to a fragrance collection.', 'I enjoy this fragrance experience.', 'The size is practical and the presentation is polished.', 'A fragrance I enjoy wearing when it suits my mood.', 'The bottle presentation is very well done.', 'A lovely discovery in my selection.', 'I like its character and overall feel.', 'The product is presented with care.'],
  },
  haircare: {
    fr: ['Le produit est facile à intégrer dans ma routine capillaire.', 'La texture est agréable et l’application simple.', 'Le format est pratique dans la salle de bain.', 'Une étape facile à ajouter à ma routine.', 'J’apprécie la facilité d’utilisation.', 'La présentation est soignée et le format pratique.', 'Le produit s’utilise facilement.', 'Une expérience agréable pour ma routine cheveux.', 'Le dosage est simple et le format pratique.', 'J’aime la simplicité de son utilisation.'],
    en: ['It is easy to add to my haircare routine.', 'The texture is pleasant and application is simple.', 'The size is practical for the bathroom.', 'An easy step to add to my routine.', 'I appreciate how easy it is to use.', 'The presentation is neat and the size is practical.', 'The product is straightforward to use.', 'A pleasant experience for my hair routine.', 'It is easy to dispense and the size is handy.', 'I like how simple it is to use.'],
  },
  body: {
    fr: ['La texture est agréable et facile à appliquer.', 'Le format est pratique pour une utilisation régulière.', 'Une étape agréable dans ma routine corps.', 'J’apprécie la présentation et la facilité d’utilisation.', 'Le produit s’applique facilement.', 'Une expérience simple et agréable.', 'Le format trouve facilement sa place dans ma salle de bain.', 'La texture me plaît beaucoup.', 'Facile à utiliser au quotidien.', 'Un produit pratique pour compléter ma routine.'],
    en: ['The texture is pleasant and easy to apply.', 'The size is practical for regular use.', 'A pleasant step in my body-care routine.', 'I like the presentation and ease of use.', 'The product applies easily.', 'A simple and pleasant experience.', 'The size fits easily in my bathroom.', 'I really like the texture.', 'Easy to use every day.', 'A practical addition to my routine.'],
  },
  gifts: {
    fr: ['Une présentation soignée qui convient bien pour offrir.', 'Un assortiment agréable à découvrir.', 'Le coffret est joliment présenté.', 'Une idée cadeau pratique et élégante.', 'J’aime la sélection proposée dans ce coffret.', 'Le format est idéal pour découvrir plusieurs produits.', 'Une belle présentation pour une occasion spéciale.', 'Le coffret est facile à offrir.', 'Une sélection qui donne envie de découvrir.', 'Un ensemble présenté avec soin.'],
    en: ['A polished presentation that works well as a gift.', 'A lovely assortment to discover.', 'The set is beautifully presented.', 'A practical and elegant gift idea.', 'I like the selection included in this set.', 'A good way to discover several products.', 'A lovely presentation for a special occasion.', 'The set is easy to gift.', 'A selection that invites discovery.', 'A carefully presented set.'],
  },
}
const RATING_FLOOR_COUNTS = [0, 1, 2, 3, 4]

function hash(value: string) {
  let result = 2166136261
  for (let i = 0; i < value.length; i++) result = Math.imul(result ^ value.charCodeAt(i), 16777619)
  return result >>> 0
}

export function createDemoReviews(products: Product[]): Review[] {
  return products.flatMap((product) => {
    const category = product.categoryId === 'skincare' ? 'skincare'
      : product.categoryId === 'makeup' ? 'makeup'
      : product.categoryId === 'fragrance' ? 'fragrance'
      : product.categoryId === 'haircare' ? 'haircare'
      : product.categoryId === 'gift-sets' ? 'gifts' : 'body'
    const copy = COPY[category]
    const seed = hash(product.id)
    const lowerRatingCount = RATING_FLOOR_COUNTS[seed % RATING_FLOOR_COUNTS.length]
    return Array.from({ length: 7 }, (_, index) => {
      const offset = (seed + index * 7) >>> 0
      const name = NAMES[(seed + index) % NAMES.length]
      const sentenceIndex = (seed % copy.fr.length + index) % copy.fr.length
      const rating = index < lowerRatingCount ? 4 : 5
      const day = 1 + ((offset + index * 3) % 26)
      return {
        id: 'demo-' + product.id + '-' + (index + 1),
        productId: product.id,
        userId: 'demo-' + product.id + '-' + (index + 1),
        userName: name,
        rating,
        comment: copy.fr[sentenceIndex],
        commentEn: copy.en[sentenceIndex],
        createdAt: new Date(Date.UTC(2026, 10, day, 10 + index, 0, 0)).toISOString(),
        isDemo: true,
      }
    })
  })
}
