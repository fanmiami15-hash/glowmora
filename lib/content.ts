import type { Lang } from './types'

export const FAQ: Record<Lang, { q: string; a: string }[]> = {
  fr: [
    { q: 'Quels sont les délais de livraison ?', a: 'Les commandes sont expédiées sous 24h et livrées en 2 à 4 jours ouvrés en France métropolitaine. La livraison est offerte dès 60 € d’achat.' },
    { q: 'Les produits sont-ils authentiques ?', a: 'Oui, tous nos produits proviennent directement des marques ou de distributeurs agréés. Leur authenticité est garantie à 100 %.' },
    { q: 'Puis-je retourner un produit ?', a: 'Vous disposez de 30 jours pour retourner un produit non ouvert. Le retour est gratuit et le remboursement intervient sous 5 jours.' },
    { q: 'Le paiement est-il sécurisé ?', a: 'Les paiements sont traités par Stripe, leader mondial du paiement en ligne. Vos données bancaires sont chiffrées et ne sont jamais conservées.' },
    { q: 'Où trouver ma facture ?', a: 'Une facture est générée automatiquement après chaque paiement. Vous pouvez la consulter et la télécharger en PDF depuis votre espace « Mon compte ».' },
  ],
  en: [
    { q: 'What are the delivery times?', a: 'Orders ship within 24h and arrive in 2 to 4 business days in mainland France. Shipping is free on orders over €60.' },
    { q: 'Are the products authentic?', a: 'Yes, all our products come directly from the brands or authorized distributors. Authenticity is 100% guaranteed.' },
    { q: 'Can I return a product?', a: 'You have 30 days to return an unopened product. Returns are free and refunds are issued within 5 days.' },
    { q: 'Is payment secure?', a: 'Payments are processed by Stripe, the global leader in online payments. Your card data is encrypted and never stored.' },
    { q: 'Where can I find my invoice?', a: 'An invoice is automatically generated after every payment. You can view it and download it as a PDF from your “My account” area.' },
  ],
}

export const TESTIMONIALS: Record<Lang, { name: string; role: string; quote: string; rating: number }[]> = {
  fr: [
    { name: 'Camille D.', role: 'Avis illustratif · démonstration', quote: 'Une sélection impeccable et une livraison ultra rapide. Les échantillons offerts sont un vrai plus !', rating: 5 },
    { name: 'Inès B.', role: 'Avis illustratif · démonstration', quote: 'Le sérum vitamine C a transformé ma peau. Le site est élégant et tellement simple à utiliser.', rating: 5 },
    { name: 'Sofia M.', role: 'Avis illustratif · démonstration', quote: 'J’ai trouvé mon parfum signature grâce aux descriptions détaillées. Service client aux petits soins.', rating: 4 },
  ],
  en: [
    { name: 'Camille D.', role: 'Illustrative preview · demo', quote: 'An impeccable selection and super fast delivery. The free samples are a real bonus!', rating: 5 },
    { name: 'Inès B.', role: 'Illustrative preview · demo', quote: 'The vitamin C serum transformed my skin. The site is elegant and so easy to use.', rating: 5 },
    { name: 'Sofia M.', role: 'Illustrative preview · demo', quote: 'I found my signature scent thanks to the detailed descriptions. Attentive customer service.', rating: 4 },
  ],
}
