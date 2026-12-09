import type { Lang } from './types'

export const FAQ: Record<Lang, { q: string; a: string }[]> = {
  fr: [
    { q: 'Quels sont les délais de livraison ?', a: 'Les commandes sont expédiées sous 24h et livrées en 2 à 4 jours ouvrés en France métropolitaine. La livraison est offerte dès 50 $.' },
    { q: 'Les produits sont-ils authentiques ?', a: 'Oui, tous nos produits proviennent directement des marques ou de distributeurs agréés. Leur authenticité est garantie à 100 %.' },
    { q: 'Puis-je retourner un produit ?', a: 'Vous disposez de 30 jours pour retourner un produit non ouvert. Le retour est gratuit et le remboursement intervient sous 5 jours.' },
    { q: 'Le paiement est-il sécurisé ?', a: 'Les paiements sont traités par Stripe, leader mondial du paiement en ligne. Vos données bancaires sont chiffrées et ne sont jamais conservées.' },
    { q: 'Où trouver ma facture ?', a: 'Une facture est générée automatiquement après chaque paiement. Vous pouvez la consulter et la télécharger en PDF depuis votre espace « Mon compte ».' },
  ],
  en: [
    { q: 'What are the delivery times?', a: 'Orders ship within 24h and arrive in 2 to 4 business days in mainland France. Shipping is free on orders over $50.' },
    { q: 'Are the products authentic?', a: 'Yes, all our products come directly from the brands or authorized distributors. Authenticity is 100% guaranteed.' },
    { q: 'Can I return a product?', a: 'You have 30 days to return an unopened product. Returns are free and refunds are issued within 5 days.' },
    { q: 'Is payment secure?', a: 'Payments are processed by Stripe, the global leader in online payments. Your card data is encrypted and never stored.' },
    { q: 'Where can I find my invoice?', a: 'An invoice is automatically generated after every payment. You can view it and download it as a PDF from your “My account” area.' },
  ],
}

