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
    "image": "https://skintypesolutions.com/cdn/shop/files/cerave-foaming-facial-cleanser-for-normal-to-oily-skin-cerave-8-oz-shop-at-skin-type-solutions_1680x.jpg?v=1730912638",    "stock": 8,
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
    "image": "https://www.ceravearabia.com/-/media/project/loreal/brand-sites/cerave/americas/gcc/products-v3/packshot-images-new/sa-smoothing-cleanser-lg.jpg?hash=D042B1612C1933F93D349544755C3960&rev=fd741674ff2043baa65ef987fb75017e%3Fw%3D250",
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
    "image": "https://images-its.chemistdirect.co.uk/CeraVe-Moisturising-Cream.jpg?V=8Tf%40&h=800&o=cby5IRwkJhLAr0%40r0kl1hq%24JJl8j&w=800",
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
    "image": "https://www.cerave.co.uk/skincare/moisturisers/%27/-/media/project/loreal/brand-sites/cerave/emea/uk/products/pm-facial-moisturising-lotion-52ml/pm-moisturising-lotion-52ml-1-lg.jpg?hash=1E362F5C45661ADDE91C5655C32FD7E6%27&rev=-1%3Fw%3D800",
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
    "image": "https://www.cerave.co.uk/skincare/moisturisers/%27/-/media/project/loreal/brand-sites/cerave/emea/uk/products/spf30/spf-30--08-05/spf-30-1-lg.jpg?hash=26C04E6637B774AE8BD5D991F2DFF51D%27&rev=9d3c1145d1484bb78c15ebe504b8a229%3Fw%3D800",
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
    "image": "https://www.cerave.com/skincare/facial-serums/%27/-/media/project/loreal/brand-sites/cerave/americas/us/skincare/serums/resurfacing-retinol-serum/cerave_resurfacing_retinol-serum-pump-700x875-v1.jpg?hash=C244719962BAA5AC013200D8D6CBC9AA%27&rev=5aac395445f048e487237a2fc997f882&w=800",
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
    "image": "https://asset.sephora.co.uk/img/prod/sku/623519/284691_media_swatch_0_03-03-26-08-45-03.jpg",    "stock": 17,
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
    "image": "https://allurify.pk/cdn/shop/files/CeraVe_Healing_Ointment56.webp?v=1758887488&width=3840",    "stock": 24,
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
    "image": "https://uk.lorealdermatologicalbeautypartnershop.com/on/demandware.static/-/Sites-master-ACD-GB/default/dw4bbcb22c/products/3606000560833_EN_1.jpg",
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
    "image": "https://wifna.com/cdn/shop/files/rn-image_picker_lib_temp_fef0c91b-7bdf-4307-a8eb-2e10b7c2414c.png?v=1768161302&width=1080",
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
    "image": "https://cdn11.bigcommerce.com/s-zbz0dr3ysm/images/stencil/1280x1280/products/1295/7629/1_PDP_DUO_M__33563.1730905978.png?c=1",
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
    "image": "https://www.thompsonalchemists.com/cdn/shop/files/La_Roche_Posay_Toleriane_Dermo_Milky_Cleanser_930x.webp?v=1750285234",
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
    "image": "https://www.anikashop.com.ar/product_images/l/094/3337875583626__68176_zoom.jpg",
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
    "image": "https://harpersbazaar.com.ua/images/photos/43455/w2000/940047.webp",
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
    "image": "https://cgn-mig.farmaline.be/images/F00/000/809/F00000809-p1.jpg",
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
    "image": "https://media.naheed.pk/catalog/product/cache/2f2d0cb0c5f92580479e8350be94f387/1/3/1300489-1.jpg",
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
    "image": "https://wordpress-dermamedic.s3.us-east-1.amazonaws.com/2020/09/Retinolb3_1200x.webp",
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
    "image": "https://wells.pt/on/demandware.static/-/Sites-wells-master-catalog/default/dw2d15efbc/images/wells/669/6698395-TRATAMENTO-GEL-REPARADOR-CICAPLAST-LA-ROCHE-POSAY-P-01.jpg",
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
    "image": "https://www.chanel.com/images/t_one/w_0.51%2Ch_0.51%2Cc_crop/q_auto%3Agood%2Cf_auto%2Cfl_lossy%2Cdpr_1.1/w_1240/n-5-eau-de-parfum-spray-6-8fl-oz--packshot-default-125560-8840082063390.jpg",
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
    "image": "https://www.chanel.com/images/w_0.51%2Ch_0.51%2Cc_crop/f_auto%2Cw_1920%2Ch_1920/chance-eau-tendre-eau-de-toilette-spray-3-4fl-oz--packshot-default-126320-9564890562590.jpg",    "stock": 9,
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
    "image": "https://www.chanel.com/images/w_0.51%2Ch_0.51%2Cc_crop/f_auto%2Cw_512%2Ch_512/bleu-de-chanel-eau-de-parfum-spray-1-7fl-oz--packshot-default-107350-9564891086878.jpg",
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
    "image": "https://media.ulta.com/i/ulta/2528711?h=500&w=500",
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
    "image": "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/C/CHANEL/652392/307800-media_swatch.jpg?scaleHeight=750&scaleMode=fit&scaleWidth=750",    "stock": 30,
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
    "image": "https://static.dolce.pl/hires/36/95484.jpg",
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
    "image": "https://www.chanel.com/images/w_0.40%2Ch_0.40%2Cc_crop/q_auto%3Agood%2Cf_auto%2Cfl_lossy%2Cdpr_1.1/w_1920/rouge-allure-velvet-luminous-matte-lip-colour-549-rouge-vie-0-12oz--packshot-default-151549-9570545139742.jpg",    "stock": 11,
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
    "image": "https://www.yohohongkong.com/_next/image?q=100&url=https%3A%2F%2Fstore.yohohongkong.com%2Fmkp%2Fgallery%2Fgoods%2Fimages%2F445f3923-4a87-4847-a282-43c124be248f_mkp_image.webp&w=960",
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
    "image": "https://media.ulta.com/i/ulta/2613585?fmt=auto&h=800&w=800",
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
    "image": "https://images-na.ssl-images-amazon.com/images/I/61oYEIVM64L.jpg",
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
    "image": "https://media.marionnaud.fr/medias/sys_master/prd-images/hb9/hec/12395911544862/prd-front-101371249_2000x2000/prd-front-101371249-2000x2000.png",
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
    "image": "https://escentual.com/cdn/shop/files/dior_miss_dior_eau_de_parfum_spray_150ml_-_with_box_2022.png?v=1729190064&width=1946",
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
    "image": "https://www.sephora.fr/dw/image/v2/BCVW_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/default/dwf9bae036/images/hi-res/PID_principal/PID_principal_3277/P10047142_principal.jpg?q=75",    "stock": 20,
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
    "image": "https://tr.dior.com/cdn/shop/files/Y0330000_C033000001_E01_GHC_1024x1024%402x.jpg?v=1697722446",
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
    "image": "https://a.cdnsbn.com/images/products/xl/23614480102-1.jpg",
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
    "image": "https://d3pllp7nz3wmw5.cloudfront.net/product_images/32905080102-1_XL.jpg",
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
    "image": "https://media.ulta.com/i/ulta/2636407_alt01?fmt=auto&h=600&w=600",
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
    "image": "https://apothecary.rs/27339-large_default/dior-rouge-dior-lipstick-n277-satin-finish-277-osee-35g.jpg",    "stock": 22,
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
    "image": "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/T/THE_ORDINARY/P10056750/98564-media_principal.jpg",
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
    "image": "https://static.thcdn.com/productimg/960/960/14883606-9255232040298352.jpg",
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
    "image": "https://www.lojaglamourosa.com/resources/medias/shop/products/thumbnails/shop-brand-large/shop-rt-02178-01-salicylic-acid-2-solution---30ml--1.jpg",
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
    "image": "https://static3.ezebra.pl/hpeciai/1d9579e2ee0eb35d3f19dfbe96ff0a27/pol_pm_The-Ordinary-Natural-Moisturizing-Factors-HA-krem-do-twarzy-z-kwasem-hialuronowym-100-ml-186058_6.webp",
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
    "image": "https://image-optimizer-th.production.sephora-asia.net/images/product_images/closeup_3_Product_769915195712-The-Ordinary-Caffeine-Solution-5-EGCG_018ee4aab5ff2540ca3e41c5a8a7a797b0de191d_1734426312.png",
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
    "image": "https://e7cbb2c9-bb84-4880-8504-79f06f158221.svc.edge.scw.cloud/product/204923/detailsc.jpg",    "stock": 31,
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
    "image": "https://media.douglas.de/medias/MdQkvc1221404-1-global.jpg?context=bWFzdGVyfGltYWdlc3w2MjUxM3xpbWFnZS9qcGVnfGFEWTNMMmc0TXk4Mk5ETXdOREF3TlRNME9UUXdOaTlOWkZGcmRtTXhNakl4TkRBMFh6RmZaMnh2WW1Gc0xtcHdad3wzMmYwZTkxZjFjNzk3YTZmZjhiODZhM2U4ODJhMDVjM2EwYTA4OGVlNTJmMDVhOThkYzdkODQ2NmQ5YzE3YmVm&grid=true",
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
    "image": "https://www.sephora.com/productimages/sku/s2627198-main-zoom.jpg?imwidth=2000",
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
    "image": "https://ordinary.com.ua/images/detailed/24/the-ordinary-aha-30-bha-2-peeling-solution-kyslotnyi-piling-dlia-oblychchia-30-ml-63606568880988__b2c3c36d94_y64y-fb.png",    "stock": 19,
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
    "image": "https://apimp.wizaz.pl/img/jpeg/800/1024/resize/catalog/product/9/2/92a9131e82cc49b0fd8cb81407b268fb_4904770.webp",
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
    "image": "https://prettycosmo.com/cdn/shop/products/Foundation-180W-SKU_dea7f012-138c-447a-9978-6fa44778076e.jpg?v=1696065359",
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
    "image": "https://down-id.img.susercontent.com/file/id-11134207-7qul3-lh8wk50nfsa43d",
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
    "image": "https://s2-marieclaire.glbimg.com/PbDFjML3yW8APVK5caWHN6tx2HA%3D/0x0%3A1200x1200/984x0/smart/filters%3Astrip_icc%28%29/i.s3.glbimg.com/v1/AUTH_51f0194726ca4cae994c33379977582d/internal_photos/bs/2024/8/l/zcbzhoRQWpyZXB8pXb9w/mascara-full-size-wand-2000x2000px-1000px.avif",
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
    "image": "https://www.spacenk.com/on/demandware.static/-/Sites-spacenkmastercatalog/default/dw9eba61cb/products/RARE/UK200034920_RARE_4.jpg",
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
    "image": "https://down-id.img.susercontent.com/file/id-11134207-7r98o-ln2usqg0cu7124",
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
    "image": "https://media.ulta.com/i/ulta/2647924?fmt=auto&h=1080&w=1080",    "isNew": false,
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
    "image": "https://image-optimizer-hk.production.sephora-asia.net/images/product_images/Rare_Body_Lotion1_2c6e8351e8eae772092b9d9f48e2e34dba55c6b4_1700709825.png",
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
    "image": "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494284950/qg5mv7xl81-000000000494284950_1.jpg",
    "stock": 16,
    "isNew": false,
    "isBestseller": true,
    "createdAt": "2026-12-02T10:00:00.000Z",
    "demoRating": 4.3
  }

  ,
  {
    "id": "olaplex-no-4-bond-maintenance-shampoo",
    "name": "No.4 Bond Maintenance Strengthening Shampoo 250 ml",
    "brand": "Olaplex",
    "categoryId": "haircare",
    "price": 34,
    "description": {"fr": "Shampooing fortifiant conçu pour nettoyer en douceur, hydrater et aider à réduire la casse.", "en": "Strengthening shampoo designed to gently cleanse, hydrate and help reduce breakage."},
    "image": "https://olaplex.com/cdn/shop/files/2026_No4_250ML_Product_Packshot_01_GBL_1440x1440_1.png?v=1784068303",
    "stock": 18, "isNew": true, "isBestseller": true, "createdAt": "2026-12-03T10:00:00.000Z", "demoRating": 4.7
  },
  {
    "id": "sol-de-janeiro-milky-leave-in-conditioner-cheirosa-62",
    "name": "Brazilian Joia Milky Leave-In Conditioner 210 ml",
    "brand": "Sol de Janeiro",
    "categoryId": "haircare",
    "price": 30,
    "description": {"fr": "Soin sans rinçage léger qui aide à lisser les frisottis, hydrater et protéger de la chaleur.", "en": "Lightweight leave-in treatment that helps smooth frizz, hydrate and protect from heat."},
    "image": "https://soldejaneiro.com/cdn/shop/files/01_SDJ_PPage_DTC_LEAVE-IN-CONDITIONER_C62_210ML_OVERHEAD_RGB_1452X1452_5bac0e24-62a0-4848-bf77-857c3ae2325b.jpg?v=1788858459&width=1200",
    "stock": 20, "isNew": true, "isBestseller": true, "createdAt": "2026-12-03T10:00:00.000Z", "demoRating": 4.8
  },
  {
    "id": "sol-de-janeiro-cheirosa-62-perfume-mist",
    "name": "Cheirosa 62 Perfume Mist 240 ml",
    "brand": "Sol de Janeiro",
    "categoryId": "body",
    "price": 39,
    "description": {"fr": "Brume parfumée pour le corps et les cheveux aux notes de pistache, caramel salé et vanille.", "en": "Body and hair fragrance mist with pistachio, salted caramel and vanilla notes."},
    "image": "https://soldejaneiro.com/cdn/shop/files/01_SDJ_PPage_DTC_C62_240ML_OVERHEAD_RGB_1452X1452_222bd1a6-2a46-4d97-9101-d4c20edacc6c.jpg?v=1788866500&width=1200",
    "stock": 24, "isNew": true, "isBestseller": true, "createdAt": "2026-12-03T10:00:00.000Z", "demoRating": 4.8
  },
  {
    "id": "sol-de-janeiro-brazilian-bum-bum-cream-240-ml",
    "name": "Brazilian Bum Bum Cream 240 ml",
    "brand": "Sol de Janeiro",
    "categoryId": "body",
    "price": 48,
    "description": {"fr": "Crème corps à absorption rapide qui hydrate et laisse la peau douce et lumineuse.", "en": "Fast-absorbing body cream that hydrates and leaves skin soft and radiant."},
    "image": "https://soldejaneiro.com/cdn/shop/files/01_SDJ_PPage_DTC_BB_BC_240ML_OVERHEAD_RGB_1452X1452_cb5b3d96-578a-4163-8c34-8c815fc465eb.jpg?v=1788873312&width=1200",
    "stock": 16, "isNew": false, "isBestseller": true, "createdAt": "2026-12-03T10:00:00.000Z", "demoRating": 4.9
  },
  {
    "id": "rare-beauty-find-comfort-body-fragrance-mist",
    "name": "Find Comfort Body & Hair Fragrance Mist",
    "brand": "Rare Beauty",
    "categoryId": "body",
    "price": 28,
    "description": {"fr": "Brume parfumée pour le corps et les cheveux aux notes fraîches de citron, jasmin et bois de cachemire.", "en": "Body and hair fragrance mist with fresh notes of lemon zest, jasmine and cashmere wood."},
    "image": "https://image-optimizer-hk.production.sephora-asia.net/images/product_images/Rare_Body_Lotion1_2c6e8351e8eae772092b9d9f48e2e34dba55c6b4_1700709825.png",
    "stock": 14, "isNew": true, "isBestseller": false, "createdAt": "2026-12-03T10:00:00.000Z", "demoRating": 4.5
  }
]
