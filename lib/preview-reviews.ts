import type { Review } from './types'

const previewComments: Record<string, { fr: string[]; en: string[] }> = {
  skincare: {
    fr: ['Texture agréable et facile à intégrer à une routine quotidienne.', 'Une belle découverte pour compléter simplement sa routine beauté.', 'Application agréable et format pratique pour tous les jours.', 'Une présentation soignée et une utilisation toute simple.', 'Un produit intéressant pour varier sa routine de soin.', 'J’apprécie son côté pratique et sa texture agréable.', 'Une jolie addition à une routine beauté bien organisée.', 'Facile à utiliser et agréable dans une routine quotidienne.', 'Un format pratique qui trouve facilement sa place dans la salle de bain.', 'Une expérience d’utilisation agréable et sans complication.'],
    en: ['A pleasant texture that is easy to add to a daily routine.', 'A lovely find to complete an everyday beauty routine.', 'Pleasant to apply, with a practical everyday format.', 'Thoughtful presentation and simple everyday use.', 'An interesting option to add variety to a skincare routine.', 'I like how practical it is and how pleasant the texture feels.', 'A lovely addition to a well-organized beauty routine.', 'Easy to use and pleasant as part of a daily routine.', 'A practical size that fits easily into the bathroom.', 'A pleasant, uncomplicated user experience.'],
  },
  makeup: {
    fr: ['Application facile et joli rendu pour un look soigné.', 'Un bel essentiel pour compléter son maquillage au quotidien.', 'Une texture agréable et un format facile à utiliser.', 'J’aime beaucoup la présentation et la facilité d’application.', 'Un joli produit à intégrer à sa routine maquillage.', 'Pratique pour réaliser un maquillage simple et élégant.', 'Une belle option pour compléter sa trousse beauté.', 'Facile à appliquer avec un rendu délicat.', 'Un produit agréable à utiliser au quotidien.', 'Une présentation soignée et une utilisation intuitive.'],
    en: ['Easy to apply, with a lovely finish for a polished look.', 'A lovely essential for an everyday makeup look.', 'A pleasant texture and an easy-to-use format.', 'I really like the presentation and how easy it is to apply.', 'A lovely product to add to a makeup routine.', 'Practical for creating a simple, elegant makeup look.', 'A nice option to complete a beauty bag.', 'Easy to apply with a delicate-looking finish.', 'A pleasant product for everyday use.', 'Thoughtful presentation and intuitive use.'],
  },
  fragrance: {
    fr: ['Une senteur élégante qui apporte une belle touche au quotidien.', 'Un joli parfum, parfait pour compléter sa collection.', 'Une belle présentation et un parfum agréable à découvrir.', 'Un choix élégant pour les amateurs de belles fragrances.', 'Un parfum qui trouve facilement sa place dans une collection.', 'J’apprécie son univers et la présentation du flacon.', 'Une jolie idée pour varier ses parfums au quotidien.', 'Une fragrance agréable pour une touche raffinée.', 'Un bel objet à offrir ou à ajouter à sa collection.', 'Une présentation soignée qui met bien le parfum en valeur.'],
    en: ['An elegant scent that adds a lovely touch to everyday moments.', 'A lovely fragrance to add to a collection.', 'Beautiful presentation and a fragrance worth discovering.', 'An elegant choice for fragrance lovers.', 'A scent that fits easily into a fragrance collection.', 'I like its character and the bottle presentation.', 'A lovely way to vary everyday fragrance choices.', 'A pleasant fragrance for a refined touch.', 'A beautiful item to gift or add to a collection.', 'Thoughtful presentation that showcases the fragrance nicely.'],
  },
  haircare: {
    fr: ['Un geste simple à intégrer dans sa routine capillaire.', 'Une belle addition à une routine de soin des cheveux.', 'Format pratique et utilisation facile au quotidien.', 'Une présentation agréable et une routine simplifiée.', 'Un produit intéressant pour compléter ses essentiels cheveux.', 'Facile à utiliser dans une routine capillaire régulière.', 'Une option pratique pour prendre soin de ses cheveux.', 'J’apprécie le format et la simplicité d’utilisation.', 'Une jolie découverte pour compléter sa sélection capillaire.', 'Un produit agréable à intégrer à ses habitudes.'],
    en: ['An easy step to add to a haircare routine.', 'A lovely addition to a haircare routine.', 'A practical format and easy everyday use.', 'Pleasant presentation and a simpler routine.', 'An interesting addition to haircare essentials.', 'Easy to use as part of a regular haircare routine.', 'A practical option for everyday haircare.', 'I like the format and how simple it is to use.', 'A lovely find to complete a haircare selection.', 'A pleasant product to add to everyday habits.'],
  },
  body: {
    fr: ['Une texture agréable pour un moment de soin tout en douceur.', 'Un joli essentiel pour prendre soin de soi au quotidien.', 'Une présentation soignée et une utilisation agréable.', 'Un format pratique pour compléter ses produits de soin.', 'Une belle addition à un rituel de soin personnel.', 'Facile à intégrer dans une routine bien-être.', 'Une texture plaisante et une expérience toute simple.', 'Un produit agréable pour un moment de détente.', 'J’apprécie son côté pratique et sa présentation.', 'Une jolie découverte pour compléter ses essentiels.'],
    en: ['A pleasant texture for a gentle self-care moment.', 'A lovely essential for everyday self-care.', 'Thoughtful presentation and pleasant everyday use.', 'A practical format to complete a personal care selection.', 'A lovely addition to a personal care ritual.', 'Easy to add to a wellness routine.', 'A pleasant texture and a simple experience.', 'A nice product for a relaxing moment.', 'I like how practical it is and its presentation.', 'A lovely find to complete everyday essentials.'],
  },
  'gift-sets': {
    fr: ['Une jolie sélection, idéale pour offrir ou se faire plaisir.', 'Un coffret bien présenté pour une attention pleine de douceur.', 'Une belle idée cadeau avec une sélection harmonieuse.', 'Une présentation soignée qui donne envie de l’offrir.', 'Un assortiment agréable pour découvrir plusieurs essentiels.', 'Une jolie attention pour une occasion spéciale.', 'Un coffret pratique pour faire plaisir facilement.', 'Une sélection bien pensée pour les amateurs de beauté.', 'Un bel ensemble à offrir ou à garder pour soi.', 'Une présentation élégante pour un cadeau réussi.'],
    en: ['A lovely selection, perfect for gifting or treating yourself.', 'A nicely presented set for a thoughtful gift.', 'A lovely gift idea with a harmonious selection.', 'Thoughtful presentation that makes it a pleasure to give.', 'A pleasant assortment for discovering several essentials.', 'A lovely gesture for a special occasion.', 'A practical set for making someone happy.', 'A well-considered selection for beauty lovers.', 'A beautiful set to gift or keep for yourself.', 'Elegant presentation for a thoughtful gift.'],
  },
}

const previewNames = ['Amira', 'Lina', 'Nora', 'Maya', 'Salma', 'Inès', 'Yasmine', 'Camille', 'Rania', 'Meriem']

// Generate sample reviews only when a product's review section is opened.
// This keeps the initial storefront payload and localStorage lean.
export function getPreviewReviews(
  productId: string,
  categoryId: string | undefined,
  existingReviews: Review[] = [],
): Review[] {
  const comments = previewComments[categoryId ?? 'skincare'] ?? previewComments.skincare
  const existing = existingReviews
    .filter((review) => review.productId === productId && review.isDemo)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .slice(0, 10)
    .map((review, index) => review.commentEn
      ? review
      : { ...review, commentEn: comments.en[index % comments.en.length] })

  const remaining = Math.max(0, 10 - existing.length)
  if (!remaining) return existing
  const nameIndex = Array.from(productId).reduce((sum, char) => sum + char.charCodeAt(0), 0) % previewNames.length
  const generated = Array.from({ length: remaining }, (_, index) => {
    const reviewNumber = existing.length + index + 1
    return {
      id: 'preview-catalog-' + productId + '-' + reviewNumber,
      productId,
      userId: 'preview-catalog-user-' + productId + '-' + reviewNumber,
      userName: previewNames[(nameIndex + index) % previewNames.length],
      rating: reviewNumber % 5 === 0 ? 4 : 5,
      comment: comments.fr[(reviewNumber - 1) % comments.fr.length],
      commentEn: comments.en[(reviewNumber - 1) % comments.en.length],
      createdAt: new Date(Date.UTC(2026, 10, reviewNumber, 10 + (index % 8), 0, 0)).toISOString(),
      isDemo: true,
    } satisfies Review
  })

  return [...existing, ...generated].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}
