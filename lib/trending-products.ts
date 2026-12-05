import type { Product } from './types'

// Curated popular beauty products based on published 2026 search and bestseller reports.
// Images are illustrative editorial images, not guaranteed official product packshots.
export const TRENDING_PRODUCTS: Product[] = [
  {
    "id": "dr-althea-345-relief-cream",
    "name": "345 Relief Cream 50 ml",
    "brand": "Dr. Althea",
    "categoryId": "skincare",
    "price": 24.9,
    "description": {
      "fr": "Crème apaisante légère pensée pour les routines de soin quotidiennes.",
      "en": "Lightweight soothing cream designed for everyday skincare routines."
    },
    "image": "https://www.bigw.com.au/medias/sys_master/images/images/h27/h32/149788311552030.jpg",
    "stock": 12,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "the-ordinary-glycolic-acid-7-toning-solution",
    "name": "Glycolic Acid 7% Exfoliating Toner 240 ml",
    "brand": "The Ordinary",
    "categoryId": "skincare",
    "price": 13.9,
    "description": {
      "fr": "Lotion exfoliante à l’acide glycolique pour une peau d’apparence plus lisse et lumineuse.",
      "en": "Glycolic acid exfoliating toner for smoother, brighter-looking skin."
    },
    "image": "https://www.blankbeautybh.com/cdn/shop/files/e4Ufcdg37Mp3d6LJn5wgPYPZko9KQh2MxJubldKy.webp?v=1726599193&width=1946",
    "secondaryImage": "https://image-optimizer-th.production.sephora-asia.net/eyJlZGl0cyI6eyJyZXNpemUiOnt9fX0%3D/images/product_images/1_Product_769915234060-The-Ordinary-Glycolic-Acid-7-Exfoliat_009448827f48ce6811303f8ffa43979e48ab035d_1734426305.png",
    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "cosrx-advanced-snail-96-mucin-essence",
    "name": "Advanced Snail 96 Mucin Power Essence 100 ml",
    "brand": "COSRX",
    "categoryId": "skincare",
    "price": 21.9,
    "description": {
      "fr": "Essence hydratante à la mucine d’escargot pour une peau souple et confortable.",
      "en": "Hydrating snail mucin essence for soft, comfortable-looking skin."
    },
    "image": "https://nectarbeautyhub.com/cdn/shop/files/cosrx-advanced-snail-96-mucin-power-essence-100ml-8126257_1024x1024.png?v=1774023847",
    "secondaryImage": "https://static.thcdn.com/productimg/original/11401174-1325238016812216.jpg",
    "stock": 26,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "biodance-bio-collagen-real-deep-mask",
    "name": "Bio-Collagen Real Deep Mask 4-pack",
    "brand": "Biodance",
    "categoryId": "skincare",
    "price": 18.9,
    "description": {
      "fr": "Masques hydrogel au collagène pour un rituel soin nourrissant et repulpant.",
      "en": "Collagen hydrogel masks for a nourishing, plumping skincare ritual."
    },
    "image": "https://cdn.kindlife.in/images/detailed/230/Gemini_Generated_Image_ydo0edydo0edydo0.png?t=1781761627",    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "benefit-benetint",
    "name": "Benetint Rose-Tinted Lip & Cheek Stain",
    "brand": "Benefit",
    "categoryId": "makeup",
    "price": 28.9,
    "description": {
      "fr": "Teinte liquide iconique pour les lèvres et les joues, au fini frais et naturel.",
      "en": "Iconic liquid lip and cheek tint with a fresh, natural-looking finish."
    },
    "image": "https://freshbeautyco.com.au/cdn/shop/files/FBC-253606_1400x.png?v=1698110033",
    "secondaryImage": "https://static.thcdn.com/productimg/1600/1600/12434491-4694804423241955.jpg",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "armani-luminous-silk-foundation",
    "name": "Luminous Silk Foundation 30 ml",
    "brand": "Giorgio Armani Beauty",
    "categoryId": "makeup",
    "price": 58.9,
    "description": {
      "fr": "Fond de teint fluide au fini lumineux et naturel, disponible en plusieurs teintes.",
      "en": "Fluid foundation with a radiant, natural-looking finish in multiple shades."
    },
    "image": "https://kainos-img.dgn.lt/photos2_25_159163891/giorgio-armani-luminous-silk-foundation-30ml.jpg",
    "stock": 19,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "nars-light-reflecting-foundation",
    "name": "Light Reflecting Foundation 30 ml",
    "brand": "NARS",
    "categoryId": "makeup",
    "price": 52.9,
    "description": {
      "fr": "Fond de teint léger qui unifie le teint avec un fini lumineux.",
      "en": "Lightweight foundation that evens the complexion with a radiant finish."
    },
    "image": "https://i5.walmartimages.com/asr/c1d7baa0-60f3-4260-bca7-40f4699acb3e.0a6e99d52c126f41f065df4e0f633b61.jpeg",
    "stock": 26,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "summer-fridays-lip-butter-balm",
    "name": "Lip Butter Balm",
    "brand": "Summer Fridays",
    "categoryId": "makeup",
    "price": 25.9,
    "description": {
      "fr": "Baume lèvres nourrissant à la texture fondante et au fini brillant.",
      "en": "Nourishing lip balm with a buttery texture and glossy finish."
    },
    "image": "https://www.makeupsens.com/50875-thickbox_default/summer-fridays-lip-butter-balm.jpg",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "maybelline-lifter-gloss",
    "name": "Lifter Gloss",
    "brand": "Maybelline",
    "categoryId": "makeup",
    "price": 12.9,
    "description": {
      "fr": "Gloss lèvres brillant pour un effet lissant et un confort quotidien.",
      "en": "Glossy lip finish with a smoothing look and everyday comfort."
    },
    "image": "https://www.watsons.com.tr/medias/sys_master/prd-images/h15/hac/11344078503966/prd-front-1255933_1200x1200/prd-front-1255933-1200x1200.jpg",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.5
  },
  {
    "id": "medicube-zero-pore-pad-2",
    "name": "Zero Pore Pad 2.0 70 pads",
    "brand": "Medicube",
    "categoryId": "skincare",
    "price": 22.9,
    "description": {
      "fr": "Pads exfoliants pour compléter une routine ciblant l’apparence des pores.",
      "en": "Exfoliating toner pads for routines targeting the look of pores."
    },
    "image": "https://www.beautybase.com/cdn/shop/files/1739877243-07867900.jpg?v=1763397326&width=1024",
    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "hero-mighty-patch-original",
    "name": "Mighty Patch Original 24 patches",
    "brand": "Hero Cosmetics",
    "categoryId": "skincare",
    "price": 13.5,
    "description": {
      "fr": "Patch hydrocolloïde discret pour le soin localisé des imperfections.",
      "en": "Discreet hydrocolloid patches for targeted blemish care."
    },
    "image": "https://dispatch.beauty-store.ma/media/wp/2026/08/MightyPatchheroTheoriginal_1.jpg",    "stock": 26,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "maybelline-sky-high-mascara",
    "name": "Lash Sensational Sky High Mascara",
    "brand": "Maybelline",
    "categoryId": "makeup",
    "price": 14.9,
    "description": {
      "fr": "Mascara allongeant pour des cils définis et visiblement étirés.",
      "en": "Lengthening mascara for defined, visibly extended-looking lashes."
    },
    "image": "https://licilasicdn.s3.amazonaws.com/public/product_images/43863/gallery/original/932618297.jpg",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "maison-francis-kurkdjian-baccarat-rouge-540",
    "name": "Baccarat Rouge 540 Eau de Parfum",
    "brand": "Maison Francis Kurkdjian",
    "categoryId": "fragrance",
    "price": 245,
    "description": {
      "fr": "Eau de parfum ambrée et boisée au sillage distinctif.",
      "en": "Amber-woody Eau de Parfum with a distinctive trail."
    },
    "image": "https://scentira.in/cdn/shop/files/3_1218ca38-85d2-401a-9f87-5f4eb8dbf04b.png?v=1763119326&width=1470",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.9
  },
  {
    "id": "lattafa-khamrah",
    "name": "Khamrah Eau de Parfum 100 ml",
    "brand": "Lattafa",
    "categoryId": "fragrance",
    "price": 39.9,
    "description": {
      "fr": "Parfum gourmand aux accents épicés, vanillés et chaleureux.",
      "en": "Gourmand fragrance with spicy, vanilla and warm accords."
    },
    "image": "https://sekretpiekna.pl/hpeciai/be70c2b690712da86ae4c2e733fb5add/pol_pl_Lattafa-Khamrah-100-ml-EDP-184755_4.webp",
    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "prada-paradoxe",
    "name": "Paradoxe Eau de Parfum 90 ml",
    "brand": "Prada",
    "categoryId": "fragrance",
    "price": 139,
    "description": {
      "fr": "Parfum floral ambré qui associe fraîcheur et sensualité.",
      "en": "Amber floral fragrance balancing freshness and sensuality."
    },
    "image": "https://media.marionnaud.ch/medias/sys_master/prd-images/ha5/h89/12433181081630/prd-front-1321091_2000x2000/prd-front-1321091-2000x2000.jpg",
    "stock": 26,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "burberry-goddess",
    "name": "Goddess Eau de Parfum 50 ml",
    "brand": "Burberry",
    "categoryId": "fragrance",
    "price": 112,
    "description": {
      "fr": "Parfum gourmand centré sur la vanille avec des facettes aromatiques.",
      "en": "Vanilla-led gourmand fragrance with aromatic facets."
    },
    "image": "https://escentual.com/cdn/shop/files/burberry_goddess_parfum_spray_50ml_with_box_1.png?v=1729189923",
    "stock": 33,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "ysl-libre-eau-de-parfum",
    "name": "Libre Eau de Parfum 90 ml",
    "brand": "Yves Saint Laurent",
    "categoryId": "fragrance",
    "price": 132,
    "description": {
      "fr": "Parfum floral audacieux mêlant lavande et fleur d’oranger.",
      "en": "Bold floral fragrance blending lavender and orange blossom."
    },
    "image": "https://www.faces.ae/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-master-catalog/default/dwc4462a8a/product/3614272648418_main1/3614272648418_main1.jpg?sh=800&sw=800",
    "stock": 12,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "beauty-of-joseon-relief-sun",
    "name": "Relief Sun Rice + Probiotics SPF50+ 50 ml",
    "brand": "Beauty of Joseon",
    "categoryId": "skincare",
    "price": 17.9,
    "description": {
      "fr": "Crème solaire légère SPF50+ au fini confortable pour le quotidien.",
      "en": "Lightweight SPF50+ sunscreen with a comfortable everyday finish."
    },
    "image": "https://kbeauty-maroc.com/cdn/shop/files/beauty-of-joseon-relief-sun-rice-probiotics-spf50-50ml.jpg?v=1782580400&width=3840",    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "sol-de-janeiro-brazilian-bum-bum-cream",
    "name": "Brazilian Bum Bum Cream 240 ml",
    "brand": "Sol de Janeiro",
    "categoryId": "body",
    "price": 46.9,
    "description": {
      "fr": "Crème corps nourrissante au parfum gourmand et chaleureux.",
      "en": "Nourishing body cream with a warm, gourmand scent."
    },
    "image": "https://soldejaneiro.com/cdn/shop/files/01_SDJ_PPage_DTC_BB_BC_240ML_OVERHEAD_RGB_1452X1452_cb5b3d96-578a-4163-8c34-8c815fc465eb.jpg?v=1788873312&width=1200",
    "stock": 26,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "rhode-peptide-lip-treatment",
    "name": "Peptide Lip Treatment",
    "brand": "rhode",
    "categoryId": "makeup",
    "price": 22.9,
    "description": {
      "fr": "Soin lèvres nourrissant à la texture riche et brillante.",
      "en": "Nourishing lip treatment with a rich, glossy texture."
    },
    "image": "https://www.rhodeskin.com/cdn/shop/files/plt-hero-desktop-1_medium.jpg?v=1744135873",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "fenty-gloss-bomb-universal-lip-luminizer",
    "name": "Gloss Bomb Universal Lip Luminizer",
    "brand": "Fenty Beauty",
    "categoryId": "makeup",
    "price": 25.9,
    "description": {
      "fr": "Gloss iconique pour un éclat miroir et un fini confortable.",
      "en": "Iconic gloss for mirror-like shine and comfortable wear."
    },
    "image": "https://fentybeauty.com/cdn/shop/files/FB_SPR26_T2PRODUCT_ECOMM_LE-WATTAMOMENT_GB-OG_WATTABITCH_1200x1500_72DPI.jpg?format=webp&v=1769721467&width=800",
    "stock": 12,
    "isNew": true,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.8
  },
  {
    "id": "charlotte-tilbury-pillow-talk-lipstick",
    "name": "Matte Revolution Lipstick Pillow Talk",
    "brand": "Charlotte Tilbury",
    "categoryId": "makeup",
    "price": 36.9,
    "description": {
      "fr": "Rouge à lèvres nude rosé au fini velouté.",
      "en": "Rosy nude lipstick with a velvety finish."
    },
    "image": "https://images.ctfassets.net/wlke2cbybljx/6QLItVWaR3INrE5B8MMObK/26b202e539ef21b432b9336e6300c986/039_220108_PILLOW_TALK_PLUMP_P_MATTE_REV_ORIGINAL_OPEN_RJ_2402.png?fit=pad&fm=png&h=1200&q=90&w=1200",
    "stock": 19,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.7
  },
  {
    "id": "kerastase-elixir-ultime-oil",
    "name": "Elixir Ultime L’Huile Originale 75 ml",
    "brand": "Kérastase",
    "categoryId": "haircare",
    "price": 49.9,
    "description": {
      "fr": "Huile capillaire multi-usage pour apporter douceur et brillance.",
      "en": "Multi-use hair oil designed to add softness and shine."
    },
    "image": "https://www.kerastase.co.uk/dw/image/v2/AAQP_PRD/on/demandware.static/-/Sites-ker-master-catalog/en_GB/dwcc558ac0/2024/KER_00303/ELIXIR_75ml_1.webp?q=80&sfrm=jpg&sh=1200&sm=fit&sw=1200",
    "stock": 26,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  },
  {
    "id": "olaplex-no-3-hair-perfector",
    "name": "No.3 Hair Perfector 100 ml",
    "brand": "Olaplex",
    "categoryId": "haircare",
    "price": 29.9,
    "description": {
      "fr": "Soin pré-shampooing pour aider à renforcer l’apparence des cheveux abîmés.",
      "en": "Pre-shampoo treatment to help improve the look of damaged hair."
    },
    "image": "https://powderbeauty.com/cdn/shop/files/olaplex-no-3-hair-perfector-hair-care-211559.jpg?v=1734101777",
    "stock": 33,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.6
  }
]
