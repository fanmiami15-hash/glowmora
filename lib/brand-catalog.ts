import type { Product } from './types'

// Nine additional demo catalogue entries per featured brand. Demo scores are explicitly labelled in the UI.
export const BRAND_CATALOG_PRODUCTS: Product[] = [
  {
    "id": "cerave-foaming-facial-cleanser-236-ml",
    "name": "Foaming Facial Cleanser 236 ml",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 13.9,
    "description": {
      "fr": "Nettoyant moussant pour peaux normales à grasses, avec céramides essentiels et niacinamide.",
      "en": "Foaming cleanser for normal to oily skin with essential ceramides and niacinamide."
    },
    "image": "https://www.cerave.com/-/media/project/loreal/brand-sites/cerave/americas/us/products/cleansers/foaming-facial-cleanser/cerave-foaming-facial-cleanser-12oz-front.jpg",
    "stock": 8,
    "isNew": true,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "cerave-sa-smoothing-cleanser-236-ml",
    "name": "SA Smoothing Cleanser 236 ml",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 15.9,
    "description": {
      "fr": "Nettoyant lissant à l’acide salicylique pour les peaux rugueuses et irrégulières.",
      "en": "Salicylic acid smoothing cleanser for rough and bumpy skin."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 15,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "cerave-moisturising-cream-454-g",
    "name": "Moisturising Cream 454 g",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 18.9,
    "description": {
      "fr": "Crème hydratante riche aux trois céramides et à l’acide hyaluronique.",
      "en": "Rich moisturising cream with three ceramides and hyaluronic acid."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 22,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "cerave-facial-moisturising-lotion-pm",
    "name": "Facial Moisturising Lotion PM",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 16.5,
    "description": {
      "fr": "Lotion visage légère pour hydrater et soutenir la barrière cutanée pendant la nuit.",
      "en": "Lightweight night facial lotion to hydrate and support the skin barrier."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 29,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "cerave-am-facial-moisturising-lotion-spf-30",
    "name": "AM Facial Moisturising Lotion SPF 30",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 17.5,
    "description": {
      "fr": "Hydratant de jour avec protection solaire SPF 30.",
      "en": "Daily moisturiser with SPF 30 sun protection."
    },
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    "stock": 36,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "cerave-resurfacing-retinol-serum",
    "name": "Resurfacing Retinol Serum",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 21.9,
    "description": {
      "fr": "Sérum au rétinol pour améliorer l’apparence des marques post-imperfections.",
      "en": "Retinol serum to improve the look of post-blemish marks."
    },
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    "stock": 10,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "cerave-eye-repair-cream",
    "name": "Eye Repair Cream",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 14.5,
    "description": {
      "fr": "Soin contour des yeux hydratant pour aider à réduire l’apparence des poches et cernes.",
      "en": "Hydrating eye cream to help reduce the look of puffiness and dark circles."
    },
    "image": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
    "stock": 17,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "cerave-healing-ointment-50-g",
    "name": "Healing Ointment 50 g",
    "brand": "CeraVe",
    "categoryId": "body",
    "price": 11.9,
    "description": {
      "fr": "Baume protecteur multi-usage pour les zones très sèches et fragilisées.",
      "en": "Multi-purpose protective balm for very dry, compromised areas."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 24,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "cerave-hydrating-hyaluronic-acid-serum",
    "name": "Hydrating Hyaluronic Acid Serum",
    "brand": "CeraVe",
    "categoryId": "skincare",
    "price": 19.9,
    "description": {
      "fr": "Sérum hydratant à l’acide hyaluronique et aux céramides.",
      "en": "Hydrating hyaluronic acid serum with ceramides."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 31,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  },
  {
    "id": "la-roche-posay-cicaplast-baume-b5-40-ml",
    "name": "Cicaplast Baume B5+ 40 ml",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 12.9,
    "description": {
      "fr": "Baume réparateur apaisant pour les peaux fragilisées et irritées.",
      "en": "Soothing repairing balm for irritated and fragile skin."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 38,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "la-roche-posay-effaclar-duo-m",
    "name": "Effaclar Duo+M",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 18.9,
    "description": {
      "fr": "Soin ciblé anti-imperfections pour les peaux à tendance acnéique.",
      "en": "Targeted anti-blemish care for acne-prone skin."
    },
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "la-roche-posay-toleriane-dermo-cleanser",
    "name": "Toleriane Dermo-Cleanser",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 15.9,
    "description": {
      "fr": "Lait nettoyant doux pour les peaux sensibles.",
      "en": "Gentle cleansing milk for sensitive skin."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "la-roche-posay-hyalu-b5-serum",
    "name": "Hyalu B5 Serum",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 34.9,
    "description": {
      "fr": "Sérum repulpant à l’acide hyaluronique et à la vitamine B5.",
      "en": "Plumping serum with hyaluronic acid and vitamin B5."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 26,
    "isNew": true,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "la-roche-posay-lipikar-baume-ap-m",
    "name": "Lipikar Baume AP+M",
    "brand": "La Roche-Posay",
    "categoryId": "body",
    "price": 22.9,
    "description": {
      "fr": "Baume relipidant pour les peaux très sèches à tendance atopique.",
      "en": "Relipidising balm for very dry, eczema-prone skin."
    },
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "la-roche-posay-effaclar-purifying-foaming-gel",
    "name": "Effaclar Purifying Foaming Gel",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 16.9,
    "description": {
      "fr": "Gel moussant purifiant pour peaux grasses et sensibles.",
      "en": "Purifying foaming gel for oily and sensitive skin."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 40,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "la-roche-posay-anthelios-oil-control-spf50",
    "name": "Anthelios Oil Control SPF50+",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 25.9,
    "description": {
      "fr": "Protection solaire SPF50+ avec fini matifiant pour peaux grasses.",
      "en": "SPF50+ sunscreen with a mattifying finish for oily skin."
    },
    "image": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
    "stock": 14,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "la-roche-posay-retinol-b3-serum",
    "name": "Retinol B3 Serum",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 38.9,
    "description": {
      "fr": "Sérum au rétinol et à la vitamine B3 pour lisser l’apparence des rides.",
      "en": "Retinol and vitamin B3 serum to smooth the look of wrinkles."
    },
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    "stock": 21,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "la-roche-posay-cicaplast-gel-b5",
    "name": "Cicaplast Gel B5",
    "brand": "La Roche-Posay",
    "categoryId": "skincare",
    "price": 13.9,
    "description": {
      "fr": "Gel réparateur à la texture légère pour les marques superficielles.",
      "en": "Lightweight repairing gel for superficial skin marks."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 28,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  },
  {
    "id": "chanel-n-5-eau-de-parfum",
    "name": "N°5 Eau de Parfum",
    "brand": "CHANEL",
    "categoryId": "fragrance",
    "price": 145,
    "description": {
      "fr": "Un parfum floral aldéhydé iconique aux notes élégantes et intemporelles.",
      "en": "An iconic floral aldehyde fragrance with timeless, elegant notes."
    },
    "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    "stock": 35,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "chanel-chance-eau-tendre-eau-de-toilette",
    "name": "Chance Eau Tendre Eau de Toilette",
    "brand": "CHANEL",
    "categoryId": "fragrance",
    "price": 125,
    "description": {
      "fr": "Une fragrance fruitée-florale douce et lumineuse.",
      "en": "A soft, luminous fruity-floral fragrance."
    },
    "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
    "stock": 9,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "chanel-bleu-de-chanel-eau-de-parfum",
    "name": "Bleu de Chanel Eau de Parfum",
    "brand": "CHANEL",
    "categoryId": "fragrance",
    "price": 139,
    "description": {
      "fr": "Un parfum aromatique boisé aux notes fraîches et profondes.",
      "en": "A woody aromatic fragrance with fresh, deep notes."
    },
    "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
    "stock": 16,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "chanel-hydra-beauty-micro-cr-me",
    "name": "Hydra Beauty Micro Crème",
    "brand": "CHANEL",
    "categoryId": "skincare",
    "price": 92,
    "description": {
      "fr": "Crème hydratante légère pour une peau souple et lumineuse.",
      "en": "Lightweight moisturising cream for supple, radiant skin."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 23,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "chanel-sublimage-la-cr-me",
    "name": "Sublimage La Crème",
    "brand": "CHANEL",
    "categoryId": "skincare",
    "price": 390,
    "description": {
      "fr": "Soin visage luxueux pour nourrir et améliorer l’éclat de la peau.",
      "en": "Luxury face cream to nourish and improve skin radiance."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 30,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "chanel-les-beiges-healthy-glow-foundation",
    "name": "Les Beiges Healthy Glow Foundation",
    "brand": "CHANEL",
    "categoryId": "makeup",
    "price": 68,
    "description": {
      "fr": "Fond de teint au fini naturel et lumineux.",
      "en": "Foundation with a natural, healthy-looking glow finish."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 37,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "chanel-rouge-allure-velvet",
    "name": "Rouge Allure Velvet",
    "brand": "CHANEL",
    "categoryId": "makeup",
    "price": 48,
    "description": {
      "fr": "Rouge à lèvres mat lumineux au confort longue durée.",
      "en": "Luminous matte lipstick with long-lasting comfort."
    },
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "stock": 11,
    "isNew": true,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "chanel-le-volume-de-chanel-mascara",
    "name": "Le Volume de Chanel Mascara",
    "brand": "CHANEL",
    "categoryId": "makeup",
    "price": 44,
    "description": {
      "fr": "Mascara volume intense pour des cils définis et étoffés.",
      "en": "Volumising mascara for defined, fuller-looking lashes."
    },
    "image": "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85",
    "stock": 18,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "chanel-chance-eau-fra-che-eau-de-parfum",
    "name": "Chance Eau Fraîche Eau de Parfum",
    "brand": "CHANEL",
    "categoryId": "fragrance",
    "price": 132,
    "description": {
      "fr": "Une composition fraîche et pétillante aux accents boisés.",
      "en": "A fresh, sparkling composition with woody accents."
    },
    "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    "stock": 25,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  },
  {
    "id": "dior-forever-skin-glow-foundation",
    "name": "Forever Skin Glow Foundation",
    "brand": "Dior",
    "categoryId": "makeup",
    "price": 59,
    "description": {
      "fr": "Fond de teint lumineux longue tenue pour un teint uniforme.",
      "en": "Long-wear radiant foundation for an even complexion."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 32,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "dior-sauvage-eau-de-parfum",
    "name": "Sauvage Eau de Parfum",
    "brand": "Dior",
    "categoryId": "fragrance",
    "price": 112,
    "description": {
      "fr": "Une fragrance masculine épicée et ambrée.",
      "en": "A spicy, ambery masculine fragrance."
    },
    "image": "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
    "stock": 39,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "dior-miss-dior-eau-de-parfum",
    "name": "Miss Dior Eau de Parfum",
    "brand": "Dior",
    "categoryId": "fragrance",
    "price": 125,
    "description": {
      "fr": "Un bouquet floral élégant autour de notes de rose.",
      "en": "An elegant floral bouquet built around rose notes."
    },
    "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
    "stock": 13,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "dior-capture-totale-le-s-rum",
    "name": "Capture Totale Le Sérum",
    "brand": "Dior",
    "categoryId": "skincare",
    "price": 145,
    "description": {
      "fr": "Sérum visage anti-âge pour une peau d’apparence plus ferme.",
      "en": "Anti-ageing face serum for firmer-looking skin."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 20,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "dior-backstage-face-body-foundation",
    "name": "Backstage Face & Body Foundation",
    "brand": "Dior",
    "categoryId": "makeup",
    "price": 48,
    "description": {
      "fr": "Fond de teint modulable au fini naturel pour le visage et le corps.",
      "en": "Buildable natural-finish foundation for face and body."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 27,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "dior-addict-lip-maximizer",
    "name": "Addict Lip Maximizer",
    "brand": "Dior",
    "categoryId": "makeup",
    "price": 43,
    "description": {
      "fr": "Gloss repulpant pour des lèvres brillantes et confortables.",
      "en": "Plumping gloss for glossy, comfortable lips."
    },
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "stock": 34,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "dior-diorshow-iconic-overcurl-mascara",
    "name": "Diorshow Iconic Overcurl Mascara",
    "brand": "Dior",
    "categoryId": "makeup",
    "price": 42,
    "description": {
      "fr": "Mascara recourbant pour un regard intensifié.",
      "en": "Curling mascara for an intensified eye look."
    },
    "image": "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85",
    "stock": 8,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "dior-j-adore-eau-de-parfum",
    "name": "J'adore Eau de Parfum",
    "brand": "Dior",
    "categoryId": "fragrance",
    "price": 128,
    "description": {
      "fr": "Un bouquet floral solaire et féminin.",
      "en": "A sunny, feminine floral bouquet."
    },
    "image": "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    "stock": 15,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "dior-rouge-dior-lipstick",
    "name": "Rouge Dior Lipstick",
    "brand": "Dior",
    "categoryId": "makeup",
    "price": 47,
    "description": {
      "fr": "Rouge à lèvres couture au fini satiné confortable.",
      "en": "Couture lipstick with a comfortable satin finish."
    },
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "stock": 22,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  },
  {
    "id": "the-ordinary-hyaluronic-acid-2-b5",
    "name": "Hyaluronic Acid 2% + B5",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 10.9,
    "description": {
      "fr": "Sérum hydratant multi-poids moléculaires à l’acide hyaluronique.",
      "en": "Multi-molecular hyaluronic acid hydrating serum."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 29,
    "isNew": true,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "the-ordinary-glycolic-acid-7-exfoliating-toner",
    "name": "Glycolic Acid 7% Exfoliating Toner",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 13.9,
    "description": {
      "fr": "Lotion exfoliante à l’acide glycolique pour améliorer l’éclat.",
      "en": "Glycolic acid exfoliating toner to improve radiance."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 36,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "the-ordinary-salicylic-acid-2-solution",
    "name": "Salicylic Acid 2% Solution",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 8.9,
    "description": {
      "fr": "Sérum exfoliant ciblé pour les peaux sujettes aux imperfections.",
      "en": "Targeted exfoliating serum for blemish-prone skin."
    },
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    "stock": 10,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "the-ordinary-natural-moisturizing-factors-ha",
    "name": "Natural Moisturizing Factors + HA",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 9.9,
    "description": {
      "fr": "Crème hydratante quotidienne qui soutient la barrière cutanée.",
      "en": "Daily moisturiser that supports the skin barrier."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 17,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "the-ordinary-caffeine-solution-5-egcg",
    "name": "Caffeine Solution 5% + EGCG",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 9.5,
    "description": {
      "fr": "Sérum contour des yeux pour réduire l’apparence des poches.",
      "en": "Eye serum to reduce the appearance of puffiness."
    },
    "image": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
    "stock": 24,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "the-ordinary-azelaic-acid-suspension-10",
    "name": "Azelaic Acid Suspension 10%",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 12.9,
    "description": {
      "fr": "Soin à l’acide azélaïque pour lisser et illuminer le teint.",
      "en": "Azelaic acid treatment to smooth and brighten the look of skin."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 31,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "the-ordinary-squalane-cleanser",
    "name": "Squalane Cleanser",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 11.9,
    "description": {
      "fr": "Nettoyant doux qui dissout le maquillage et les impuretés.",
      "en": "Gentle cleanser that dissolves makeup and impurities."
    },
    "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    "stock": 38,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "the-ordinary-multi-peptide-ha-serum",
    "name": "Multi-Peptide + HA Serum",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 19.9,
    "description": {
      "fr": "Sérum peptidique pour cibler plusieurs signes visibles du vieillissement.",
      "en": "Peptide serum targeting multiple visible signs of ageing."
    },
    "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "the-ordinary-aha-30-bha-2-peeling-solution",
    "name": "AHA 30% + BHA 2% Peeling Solution",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 10.5,
    "description": {
      "fr": "Exfoliant puissant à utiliser avec précaution et selon les instructions.",
      "en": "Strong exfoliating solution to use carefully and as directed."
    },
    "image": "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    "stock": 19,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  },
  {
    "id": "rare-beauty-positive-light-silky-touch-highlighter",
    "name": "Positive Light Silky Touch Highlighter",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 29,
    "description": {
      "fr": "Enlumineur poudre pour un éclat lumineux et modulable.",
      "en": "Powder highlighter for a radiant, buildable glow."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 26,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.1
  },
  {
    "id": "rare-beauty-liquid-touch-weightless-foundation",
    "name": "Liquid Touch Weightless Foundation",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 35,
    "description": {
      "fr": "Fond de teint léger à couvrance modulable.",
      "en": "Lightweight foundation with buildable coverage."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "rare-beauty-always-an-optimist-4-in-1-mist",
    "name": "Always an Optimist 4-in-1 Mist",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 27,
    "description": {
      "fr": "Brume fixatrice hydratante pour rafraîchir et préparer la peau.",
      "en": "Hydrating setting mist to refresh and prep the skin."
    },
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    "stock": 40,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "rare-beauty-perfect-strokes-universal-volumizing-mascara",
    "name": "Perfect Strokes Universal Volumizing Mascara",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 23,
    "description": {
      "fr": "Mascara volumisant pour des cils définis et étoffés.",
      "en": "Volumising mascara for defined, fuller-looking lashes."
    },
    "image": "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85",
    "stock": 14,
    "isNew": true,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.4
  },
  {
    "id": "rare-beauty-kind-words-matte-lipstick",
    "name": "Kind Words Matte Lipstick",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 23,
    "description": {
      "fr": "Rouge à lèvres mat confortable aux couleurs intenses.",
      "en": "Comfortable matte lipstick in rich shades."
    },
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85",
    "stock": 21,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.2
  },
  {
    "id": "rare-beauty-warm-wishes-effortless-bronzer-stick",
    "name": "Warm Wishes Effortless Bronzer Stick",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 29,
    "description": {
      "fr": "Bronzer crème facile à estomper pour réchauffer le teint.",
      "en": "Blendable cream bronzer stick to warm up the complexion."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 28,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "rare-beauty-positive-light-tinted-moisturizer",
    "name": "Positive Light Tinted Moisturizer",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 32,
    "description": {
      "fr": "Hydratant teinté léger pour unifier subtilement le teint.",
      "en": "Light tinted moisturiser for a sheer, even-looking complexion."
    },
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85",
    "stock": 35,
    "isNew": false,
    "isBestseller": false,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "rare-beauty-find-comfort-body-lotion",
    "name": "Find Comfort Body Lotion",
    "brand": "Rare Beauty",
    "categoryId": "body",
    "price": 28,
    "description": {
      "fr": "Lotion corps hydratante pour une peau douce et confortable.",
      "en": "Moisturising body lotion for soft, comfortable skin."
    },
    "image": "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    "stock": 9,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "rare-beauty-soft-pinch-luminous-powder-blush",
    "name": "Soft Pinch Luminous Powder Blush",
    "brand": "Rare Beauty",
    "categoryId": "makeup",
    "price": 27,
    "description": {
      "fr": "Blush poudre lumineux pour une touche de couleur diffuse.",
      "en": "Luminous powder blush for a soft wash of colour."
    },
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "stock": 16,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  }
]
