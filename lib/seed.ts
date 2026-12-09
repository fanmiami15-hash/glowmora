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

const PRODUCT_ENRICHMENT: Record<string, Partial<Product>> = {
  'cerave-hydrating-cleanser': {
    size: '236 ml',
    secondaryImage: 'https://africa.cerave.com/en/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/English/New-Product-Images/CeraVe-Hygiene-Corps-Creme-Lavante-236ml-002.jpg',
    galleryImages: [
      { src: 'https://africa.cerave.com/en/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/English/Product/Hydrating_Cleanser_on_Face_4.jpg', alt: { fr: 'Application de la crème lavante hydratante', en: 'Applying the hydrating cleanser' }, label: { fr: 'Conseil d’utilisation', en: 'How to use' } },
      { src: 'https://africa.cerave.com/en/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/English/New-Product-Images/Picture1.png', alt: { fr: 'Présentation du nettoyant CeraVe', en: 'CeraVe cleanser product visual' }, label: { fr: 'Présentation', en: 'Product view' } },
    ],
    skinTypes: ['dry', 'sensitive'],
    countryOfOrigin: 'États-Unis (à confirmer sur l’emballage)',
    ingredientsINCI: 'AQUA/WATER, GLYCERIN, CETEARYL ALCOHOL, PHENOXYETHANOL, STEARYL ALCOHOL, CETYL ALCOHOL, PEG-40 STEARATE, BEHENTRIMONIUM METHOSULFATE, GLYCERYL STEARATE, POLYSORBATE 20, ETHYLHEXYLGLYCERIN, POTASSIUM PHOSPHATE, DISODIUM EDTA, DIPOTASSIUM PHOSPHATE, SODIUM LAUROYL LACTYLATE, CERAMIDE NP, CERAMIDE AP, PHYTOSPHINGOSINE, CHOLESTEROL, SODIUM HYALURONATE, XANTHAN GUM, CARBOMER, TOCOPHEROL, CERAMIDE EOP.',
    howToUse: { fr: 'Utiliser matin et soir. Appliquer sur les mains mouillées, masser délicatement le visage puis rincer abondamment.', en: 'Use morning and evening. Apply to wet hands, gently massage over the face, then rinse thoroughly.' },
    ingredientsNote: { fr: 'La formule peut varier selon le pays et le lot. Vérifiez toujours la liste INCI imprimée sur votre emballage.', en: 'Formulas may vary by country and batch. Always check the INCI list printed on your package.' },
  },
  'cerave-foaming-facial-cleanser-236-ml': {
    size: '236 ml',
    secondaryImage: 'https://africa.cerave.com/fr/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/French/New-Product-Images/CeraVe-Hygiene-Visage-Gel-Moussant-Purifiant-236ml-2.jpg',
    galleryImages: [
      { src: 'https://africa.cerave.com/fr/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/French/New-Product-Images/CeraVe-Hygiene-Visage-Gel-Moussant-Purifiant-236ml-4.jpg', alt: { fr: 'Visuel des trois céramides essentiels', en: 'Three essential ceramides visual' }, label: { fr: 'Actifs clés', en: 'Key ingredients' } },
      { src: 'https://africa.cerave.com/fr/-/media/Project/Loreal/BrandSites/CeraVe/Master/AfricaHub/French/New-Product-Images/CeraVe-Hygiene-Visage-Gel-Moussant-Purifiant-236ml-6.jpg', alt: { fr: 'Texture gel moussante du nettoyant', en: 'Foaming gel cleanser texture' }, label: { fr: 'Texture', en: 'Texture' } },
    ],
    skinTypes: ['oily', 'combination', 'sensitive'],
    ingredientsINCI: 'AQUA/WATER, GLYCERIN, COCO-BETAINE, PROPYLENE GLYCOL, SODIUM COCOYL GLYCINATE, PEG-120 METHYL GLUCOSE DIOLEATE, SODIUM CHLORIDE, ACRYLATES COPOLYMER, CITRIC ACID, CAPRYLOYL GLYCINE, CAPRYLYL GLYCOL, SODIUM HYDROXIDE, NIACINAMIDE, DISODIUM EDTA, SODIUM HYALURONATE, SODIUM LAUROYL LACTYLATE, CERAMIDE NP, PHENOXYETHANOL, CERAMIDE AP, PHYTOSPHINGOSINE, CHOLESTEROL, XANTHAN GUM, CARBOMER, ETHYLHEXYLGLYCERIN, CERAMIDE EOP.',
    howToUse: { fr: 'Utiliser matin et soir sur peau humidifiée. Faire mousser délicatement puis rincer à l’eau.', en: 'Use morning and evening on damp skin. Gently lather, then rinse with water.' },
    ingredientsNote: { fr: 'La formule peut varier selon le pays et le lot. Vérifiez toujours la liste INCI imprimée sur votre emballage.', en: 'Formulas may vary by country and batch. Always check the INCI list printed on your package.' },
  },
  'chanel-coco-mademoiselle-edp': {
    countryOfOrigin: 'France',
    ingredientsINCI: 'ALCOHOL, PARFUM (FRAGRANCE), AQUA (WATER), LINALOOL, POGOSTEMON CABLIN OIL, LINALYL ACETATE, TETRAMETHYL ACETYLOCTAHYDRONAPHTHALENES, LIMONENE, CITRUS AURANTIUM BERGAMIA PEEL OIL, CITRUS AURANTIUM PEEL OIL, TRIMETHYLBENZENEPROPANOL, BENZYL SALICYLATE, BUTYL METHOXYDIBENZOYLMETHANE, GERANYL ACETATE, CITRONELLOL, GERANIOL, HEXYL CINNAMAL, PINENE, COUMARIN, VANILLIN, ROSE KETONES, SANTALOL, ROSE FLOWER OIL/EXTRACT, CITRAL, BETA-CARYOPHYLLENE, HEXADECANOLACTONE, TERPINOLENE, TERPINEOL, BENZYL BENZOATE, DIMETHYL PHENETHYL ACETATE, ALPHA-TERPINENE, SANTALUM ALBUM OIL, JASMINE OIL/EXTRACT, BENZALDEHYDE, BENZYL ALCOHOL, CI 14700 (RED 4), CI 19140 (YELLOW 5), CI 42090 (BLUE 1), PS000042B',
    ingredientsNote: { fr: 'Composition publiée par CHANEL pour Coco Mademoiselle Eau de Parfum. La formule et les colorants peuvent varier selon la référence et le lot : vérifier l’emballage reçu.', en: 'Ingredient list published by CHANEL for Coco Mademoiselle Eau de Parfum. Formula and colorants may vary by reference and batch; check the received packaging.' },
  },
  'the-ordinary-niacinamide-zinc': {
    countryOfOrigin: 'Canada (indiqué par Boots ; à vérifier sur l’emballage reçu)',
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'AQUA (WATER), NIACINAMIDE, PENTYLENE GLYCOL, ZINC PCA, DIMETHYL ISOSORBIDE, TAMARINDUS INDICA SEED GUM, XANTHAN GUM, ISOCETETH-20, ETHOXYDIGLYCOL, PHENOXYETHANOL, CHLORPHENESIN.',
    ingredientsNote: { fr: 'Liste publiée par The Ordinary. La marque précise que la formule peut être actualisée et varier selon le lieu et la date d’achat ; vérifier l’emballage.', en: 'List published by The Ordinary. The brand notes that formulas may be updated and vary by purchase location and date; check the packaging.' },
    howToUse: { fr: 'Appliquer quelques gouttes sur le visage propre et sec, matin et soir, avant les crèmes plus riches. Éviter le contour des yeux. En cas d’irritation, arrêter l’utilisation.', en: 'Apply a few drops to clean, dry skin morning and evening, before heavier creams. Avoid the eye area. Discontinue if irritation occurs.' },
  },
  'cerave-facial-moisturising-lotion-pm': {
    size: '52 ml',
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'AQUA/WATER/EAU, GLYCERIN, CAPRYLIC/CAPRIC TRIGLYCERIDE, NIACINAMIDE, CETEARYL ALCOHOL, POTASSIUM PHOSPHATE, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, CARBOMER, DIMETHICONE, CETEARETH-20, BEHENTRIMONIUM METHOSULFATE, SODIUM LAUROYL LACTYLATE, SODIUM HYALURONATE, CHOLESTEROL, PHENOXYETHANOL, DISODIUM EDTA, DIPOTASSIUM PHOSPHATE, CAPRYLYL GLYCOL, PHYTOSPHINGOSINE, XANTHAN GUM, POLYGLYCERYL-3 DIISOSTEARATE, ETHYLHEXYLGLYCERIN.',
    howToUse: { fr: 'Appliquer généreusement le soir sur le visage et le cou, ou selon les conseils de votre professionnel de santé.', en: 'Apply liberally to the face and neck at night, or as directed by your healthcare professional.' },
    ingredientsNote: { fr: 'La formule peut varier selon le pays et le lot. Vérifiez toujours la liste INCI imprimée sur votre emballage.', en: 'Formulas may vary by country and batch. Always check the INCI list printed on your package.' },
  },

  'cerave-sa-smoothing-cleanser-236-ml': {
    size: '236 ml',
    countryOfOrigin: 'France (indiqué par Boots pour la référence 236 ml)',
    skinTypes: ['dry'],
    ingredientsINCI: 'AQUA/WATER, SODIUM LAUROYL SARCOSINATE, COCAMIDOPROPYL HYDROXYSULTAINE, GLYCERIN, NIACINAMIDE, GLUCONOLACTONE, SODIUM METHYL COCOYL TAURATE, PEG-150 PENTAERYTHRITYL TETRASTEARATE, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, CARBOMER, CALCIUM GLUCONATE, SALICYLIC ACID, SODIUM BENZOATE, SODIUM LAUROYL LACTYLATE, CHOLESTEROL, PHENOXYETHANOL, DISODIUM EDTA, TETRASODIUM EDTA, HYDROLYZED HYALURONIC ACID, PHYTOSPHINGOSINE, XANTHAN GUM, ETHYLHEXYLGLYCERIN.',
    howToUse: { fr: 'Appliquer sur peau humide, masser doucement puis rincer abondamment. Éviter le contact direct avec les yeux.', en: 'Apply to wet skin, massage gently, then rinse thoroughly. Avoid direct contact with eyes.' },
    ingredientsNote: { fr: 'Liste publiée par CeraVe pour le nettoyant SA 236 ml ; l’emballage reçu reste la référence en cas de mise à jour de formule.', en: 'Ingredient list published by CeraVe for the 236 ml SA cleanser; the received package remains the reference if the formula is updated.' },
  },
  'cerave-moisturising-cream-454-g': {
    size: '454 g',
    skinTypes: ['dry'],
    ingredientsINCI: 'AQUA / WATER / EAU, GLYCERIN, CETEARYL ALCOHOL, CAPRYLIC/CAPRIC TRIGLYCERIDE, CETYL ALCOHOL, CETEARETH-20, PETROLATUM, POTASSIUM PHOSPHATE, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, CARBOMER, DIMETHICONE, BEHENTRIMONIUM METHOSULFATE, SODIUM LAUROYL LACTYLATE, SODIUM HYALURONATE, CHOLESTEROL, PHENOXYETHANOL, DISODIUM EDTA, DIPOTASSIUM PHOSPHATE, TOCOPHEROL, PHYTOSPHINGOSINE, XANTHAN GUM, ETHYLHEXYLGLYCERIN.',
    ingredientsNote: { fr: 'Liste publiée par CeraVe pour Moisturising Cream. La page officielle indique une crème destinée aux peaux sèches ; les formules peuvent varier selon le marché et le lot, vérifier l’emballage reçu.', en: 'Ingredient list published by CeraVe for Moisturising Cream. The official page describes it for dry skin; formulas may vary by market and batch, so check the received packaging.' },
    howToUse: { fr: 'Appliquer généreusement sur le visage et le corps aussi souvent que nécessaire.', en: 'Apply generously to face and body as often as needed.' },
  },
  'cerave-am-facial-moisturising-lotion-spf-30': {
    skinTypes: ['dry'],
    ingredientsNote: { fr: 'La formule SPF 30 publiée par CeraVe aux États-Unis comprend des filtres solaires actifs et une liste d’ingrédients distincte. La référence régionale exacte de ce produit doit être confirmée sur l’emballage avant de publier une INCI unique.', en: 'The SPF 30 formula published by CeraVe in the United States includes active sunscreen filters and a separate ingredient list. The exact regional version of this product must be confirmed on the packaging before publishing a single INCI list.' },
    howToUse: { fr: 'Pour la version SPF 30 américaine : appliquer généreusement 15 minutes avant l’exposition au soleil et renouveler au moins toutes les deux heures. Vérifier les consignes de la version reçue.', en: 'For the US SPF 30 version: apply generously 15 minutes before sun exposure and reapply at least every two hours. Check directions for the version received.' },
  },
  'cerave-resurfacing-retinol-serum': {
    skinTypes: ['sensitive'],
    ingredientsINCI: 'AQUA/WATER, PROPANEDIOL, DIMETHICONE, CETEARYL ETHYLHEXANOATE, NIACINAMIDE, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, DIPOTASSIUM GLYCYRRHIZATE, HYDROGENATED LECITHIN, POTASSIUM PHOSPHATE, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, CARBOMER, CETEARYL ALCOHOL, BEHENTRIMONIUM METHOSULFATE, DIMETHICONOL, LECITHIN, SODIUM CITRATE, RETINOL, SODIUM HYALURONATE, SODIUM LAUROYL LACTYLATE, CHOLESTEROL, PHENOXYETHANOL, ALCOHOL, ISOPROPYL MYRISTATE, CAPRYLYL GLYCOL, CITRIC ACID, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, PENTYLENE GLYCOL, PHYTOSPHINGOSINE, XANTHAN GUM, POLYSORBATE 20, ETHYLHEXYLGLYCERIN.',
    ingredientsNote: { fr: 'Liste publiée par CeraVe Afrique pour Resurfacing Retinol Serum. La marque le décrit comme adapté aux peaux sensibles ; vérifier la liste de l’emballage reçu car les formules régionales peuvent varier.', en: 'Ingredient list published by CeraVe Africa for Resurfacing Retinol Serum. The brand describes it as suitable for sensitive skin; check the received package because regional formulas may vary.' },
    howToUse: { fr: 'Appliquer une petite quantité le soir, commencer une fois par semaine puis augmenter progressivement selon la tolérance. Utiliser une protection solaire le jour.', en: 'Apply a small amount in the evening, starting once weekly and gradually increasing as tolerated. Use sun protection during the day.' },
  },
  'cerave-eye-repair-cream': {
    ingredientsINCI: 'AQUA / WATER / EAU, NIACINAMIDE, CETYL ALCOHOL, CAPRYLIC/CAPRIC TRIGLYCERIDE, GLYCERIN, PROPANEDIOL, ISONONYL ISONONANOATE, JOJOBA ESTERS, PEG-20 METHYL GLUCOSE SESQUISTEARATE, CETEARYL ALCOHOL, DIMETHICONE, METHYL GLUCOSE SESQUISTEARATE, ASPARAGOPSIS ARMATA EXTRACT, CERAMIDE NP, CERAMIDE AP, POTASSIUM SORBATE, CERAMIDE EOP, SORBITOL, CARBOMER, ZINC CITRATE, BEHENTRIMONIUM METHOSULFATE, TRIETHANOLAMINE, ALOE BARBADENSIS LEAF EXTRACT, SODIUM LAUROYL LACTYLATE, SODIUM HYDROXIDE, EQUISETUM ARVENSE EXTRACT, SODIUM HYALURONATE, CHOLESTEROL, PHENOXYETHANOL, PRUNUS AMYGDALUS DULCIS OIL / SWEET ALMOND OIL, TOCOPHEROL, ASCOPHYLLUM NODOSUM EXTRACT, LAURETH-4, HYDROGENATED VEGETABLE OIL, TETRASODIUM EDTA, MALTODEXTRIN, PHYTOSPHINGOSINE, XANTHAN GUM, BUTYLENE GLYCOL, ETHYLHEXYLGLYCERIN, CHRYSANTHELLUM INDICUM EXTRACT.',
    ingredientsNote: { fr: 'Liste publiée sur la page officielle CeraVe US pour Eye Repair Cream. La marque peut actualiser ses formules ; vérifier l’emballage reçu.', en: 'List published on CeraVe US official page for Eye Repair Cream. The brand may update formulas; check the received packaging.' },
    howToUse: { fr: 'Déposer de petites touches autour du contour des yeux puis lisser délicatement jusqu’à absorption. Utiliser une à deux fois par jour.', en: 'Apply small dots around the eye area and gently smooth until absorbed. Use once or twice daily.' },
  },
  'la-roche-posay-cicaplast-baume-b5-40-ml': {
    size: '40 ml',
    countryOfOrigin: 'France (indiqué sur l’étiquette DailyMed de la référence 40 ml)',
    skinTypes: ['dry', 'sensitive'],
    ingredientsINCI: 'AQUA, HYDROGENATED POLYISOBUTENE, DIMETHICONE, GLYCERIN, BUTYROSPERMUM PARKII BUTTER, PANTHENOL, PROPANEDIOL, BUTYLENE GLYCOL, ALUMINUM STARCH OCTENYLSUCCINATE, CETYL PEG/PPG-10/1 DIMETHICONE, TRIHYDROXYSTEARIN, ZINC GLUCONATE, MADECASSOSIDE, TRIBIOMA, MANGANESE GLUCONATE, SILICA, ALUMINUM HYDROXIDE, MAGNESIUM SULFATE, DISODIUM EDTA, COPPER GLUCONATE, CAPRYLOYL GLYCINE, CITRIC ACID, ACETYLATED GLYCOL STEARATE, POLYGLYCERYL-4 ISOSTEARATE, TOCOPHEROL, PENTAERYTHRITYL TETRA-DI-T-BUTYL HYDROXYHYDROCINNAMATE, CI 77891 / TITANIUM DIOXIDE.',
    ingredientsNote: { fr: 'Pays de fabrication et liste issus de l’étiquette 40 ml reproduite dans DailyMed. Une autre version ou un autre lot peut avoir une formule différente : vérifier le produit reçu.', en: 'Country of manufacture and ingredients transcribed from the 40 ml label reproduced in DailyMed. Another version or batch may have a different formula; check the received product.' },
    howToUse: { fr: 'Appliquer sur peau propre et sèche deux fois par jour. Appliquer sur le visage, le corps et les lèvres ; éviter le contour des yeux.', en: 'Apply to clean, dry skin twice daily. Apply to face, body and lips; avoid the eye contour.' },
  },
  'cerave-hydrating-hyaluronic-acid-serum': {
    skinTypes: ['dry'],
    ingredientsINCI: 'AQUA / WATER, GLYCERIN, CETEARYL ETHYLHEXANOATE, DIMETHICONE, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, SODIUM HYALURONATE, PANTHENOL, CERAMIDE NP, CERAMIDE AP, CERAMIDE EOP, CARBOMER, CETEARYL ALCOHOL, BEHENTRIMONIUM METHOSULFATE, SODIUM HYDROXIDE, SODIUM LAUROYL LACTYLATE, CHOLESTEROL, PHENOXYETHANOL, DISODIUM EDTA, ISOPROPYL MYRISTATE, CAPRYLYL GLYCOL, CITRIC ACID, XANTHAN GUM, PHYTOSPHINGOSINE, ETHYLHEXYLGLYCERIN.',
    ingredientsNote: { fr: 'Liste publiée par CeraVe pour Hydrating Hyaluronic Acid Serum. La page officielle le destine aux peaux normales à sèches. Les formules peuvent être actualisées ; vérifier l’emballage reçu.', en: 'List published by CeraVe for Hydrating Hyaluronic Acid Serum. The official page describes it for normal to dry skin. Formulas may be updated; check the received packaging.' },
    howToUse: { fr: 'Appliquer uniformément sur le visage et le cou chaque jour. Peut être utilisé seul ou sous une crème hydratante.', en: 'Apply evenly to face and neck daily. Can be used alone or under a moisturizer.' },
  },
  'la-roche-posay-effaclar-duo-m': {
    size: '40 ml',
    skinTypes: ['oily', 'sensitive'],
    ingredientsINCI: 'AQUA / WATER / EAU, GLYCERIN, DIMETHICONE, ISOCETYL STEARATE, NIACINAMIDE, ISOPROPYL LAUROYL SARCOSINATE, SILICA, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, ORYZA SATIVA STARCH / RICE STARCH, PUNICA GRANATUM PERICARP EXTRACT, POTASSIUM CETYL PHOSPHATE, SORBITAN OLEATE, ZINC PCA, GLYCERYL STEARATE SE, ISOHEXADECANE, SODIUM HYDROXIDE, MYRISTYL MYRISTATE, 2-OLEAMIDO-1,3-OCTADECANEDIOL, MANNOSE, POLOXAMER 338, PROPANEDIOL, HYDROXYETHOXYPHENYL BUTANONE, CAPRYLOYL SALICYLIC ACID, CAPRYLYL GLYCOL, VITREOSCILLA FERMENT, CITRIC ACID, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, MALTODEXTRIN, XANTHAN GUM, PENTYLENE GLYCOL, POLYSORBATE 80, ACRYLAMIDE/SODIUM ACRYLOYLDIMETHYLTAURATE COPOLYMER, SALICYLIC ACID, PIROCTONE OLAMINE, PARFUM / FRAGRANCE.',
    ingredientsNote: { fr: 'Liste et conseils publiés par La Roche-Posay pour Effaclar Duo+M 40 ml. La marque le formule pour les peaux grasses à tendance acnéique et indique qu’il convient aussi aux peaux sensibles. Vérifier l’emballage reçu.', en: 'Ingredient list and directions published by La Roche-Posay for Effaclar Duo+M 40 ml. The brand formulates it for oily, acne-prone skin and says it is also suitable for sensitive skin. Check the received packaging.' },
    howToUse: { fr: 'Appliquer une petite quantité sur l’ensemble du visage matin et/ou soir après le nettoyage. Éviter le contour des yeux.', en: 'Apply a small amount to the whole face morning and/or evening after cleansing. Avoid the eye contour.' },
  },
  'la-roche-posay-toleriane-dermo-cleanser': {
    skinTypes: ['dry', 'sensitive'],
    ingredientsINCI: 'AQUA / WATER, ETHYLHEXYL PALMITATE, GLYCERIN, DIPROPYLENE GLYCOL, CARBOMER, SODIUM HYDROXIDE, CAPRYL GLYCOL / CAPRYLYL GLYCOL, ETHYLHEXYLGLYCERIN.',
    ingredientsNote: { fr: 'Liste publiée par La Roche-Posay pour Toleriane Dermo-Cleanser. La marque le destine aux peaux sèches intolérantes et sensibles ; vérifier l’emballage reçu.', en: 'List published by La Roche-Posay for Toleriane Dermo-Cleanser. The brand describes it for dry intolerant and sensitive skin; check the received packaging.' },
    howToUse: { fr: 'Appliquer du bout des doigts en mouvements circulaires légers, puis sécher délicatement. Le rinçage est facultatif ; le produit peut être retiré avec un coton ou un mouchoir.', en: 'Apply with fingertips using light circular motions, then pat dry gently. Rinsing is optional; the product can be removed with cotton or a tissue.' },
  },
  'la-roche-posay-hyalu-b5-serum': {
    skinTypes: ['sensitive'],
    ingredientsINCI: 'AQUA / WATER, GLYCERIN, ALCOHOL DENAT, PROPYLENE GLYCOL, PANTHENOL, PENTYLENE GLYCOL, DIMETHICONE, PEG-6 CAPRYLIC/CAPRIC GLYCERIDES, PPG-6-DECYLTETRADECETH-30, GLYCERYL ISOSTEARATE, MADECASSOSIDE, SODIUM HYALURONATE, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, DISODIUM EDTA, HYDROLYZED HYALURONIC ACID, CAPRYLYL GLYCOL, CITRIC ACID, XANTHAN GUM, BUTYLENE GLYCOL, TOCOPHEROL, PHENOXYETHANOL, PARFUM / FRAGRANCE.',
    ingredientsNote: { fr: 'Liste publiée par La Roche-Posay pour Hyalu B5 Sérum. La gamme est présentée pour les peaux sensibles ; les formules peuvent évoluer, vérifier l’emballage reçu.', en: 'List published by La Roche-Posay for Hyalu B5 Serum. The range is presented for sensitive skin; formulas may change, so check the received packaging.' },
    howToUse: { fr: 'Appliquer 3 à 4 gouttes matin et soir sur le visage, le cou et le décolleté propres, avant la crème.', en: 'Apply 3 to 4 drops morning and evening to clean face, neck and décolleté before moisturizer.' },
  },
  'la-roche-posay-lipikar-baume-ap-m': {
    skinTypes: ['dry', 'sensitive'],
    ingredientsINCI: 'AQUA / WATER, BUTYROSPERMUM PARKII BUTTER / SHEA BUTTER, GLYCERIN, DIMETHICONE, NIACINAMIDE, CETEARYL ALCOHOL, BRASSICA CAMPESTRIS SEED OIL / RAPESEED SEED OIL, GLYCERYL STEARATE, AMMONIUM POLYACRYLOYLDIMETHYL TAURATE, PEG-100 STEARATE, PROPANEDIOL, OPHIOPOGON JAPONICUS ROOT EXTRACT, PEG-20 METHYL GLUCOSE SESQUISTEARATE, SORBITAN TRISTEARATE, DIMETHICONOL, SODIUM CHLORIDE, MANNOSE, COCO-BETAINE, DISODIUM EDTA, CAPRYLOYL GLYCINE, CAPRYLYL GLYCOL, VITREOSCILLA FERMENT, CITRIC ACID, MALTODEXTRIN, XANTHAN GUM, TOCOPHEROL, PENTAERYTHRITYL TETRA-DI-T-BUTYL HYDROXYHYDROCINNAMATE.',
    ingredientsNote: { fr: 'Liste publiée par La Roche-Posay pour Lipikar Baume AP+M. La marque le destine aux peaux très sèches, à tendance eczéma ou allergique ; vérifier l’emballage reçu.', en: 'List published by La Roche-Posay for Lipikar Baume AP+M. The brand describes it for very dry, eczema-prone or allergy-prone skin; check the received packaging.' },
    howToUse: { fr: 'Appliquer une fois par jour sur le visage et le corps.', en: 'Apply once daily to face and body.' },
  },
  'sephora-fr-double-serum-30-ml-5': {
    size: '30 ml',
    ingredientsINCI: 'AQUA/WATER/EAU, SQUALANE, HEXYL LAURATE, GLYCERIN, PENTYLENE GLYCOL, PROPANEDIOL, SILYBUM MARIANUM SEED OIL, BUTYLENE GLYCOL, ETHYLENE/PROPYLENE/STYRENE COPOLYMER, PARFUM/FRAGRANCE, FRUCTOSE, TROMETHAMINE, CARBOMER, HYDROXYACETOPHENONE, AVENA SATIVA (OAT) KERNEL EXTRACT, ESCIN, TOCOPHERYL ACETATE, ETHYLHEXYLGLYCERIN, ALOE BARBADENSIS LEAF JUICE POWDER, SODIUM ACETYLATED HYALURONATE, THEOBROMA CACAO (COCOA) EXTRACT, CAPRYLIC/CAPRIC TRIGLYCERIDE, AESCULUS HIPPOCASTANUM (HORSE CHESTNUT) EXTRACT, LEONTOPODIUM ALPINUM FLOWER/LEAF EXTRACT, DISODIUM EDTA, MALTODEXTRIN, XANTHAN GUM, BUTYLENE/ETHYLENE/STYRENE COPOLYMER, CURCUMA LONGA (TURMERIC) ROOT EXTRACT, PERSEA GRATISSIMA (AVOCADO) OIL UNSAPONIFIABLES.',
    ingredientsNote: { fr: 'Liste publiée sur la page officielle Clarins pour Double Serum. La formule peut évoluer selon les éditions et marchés ; vérifier l’emballage du flacon reçu.', en: 'List published on the official Clarins Double Serum page. Formula may change across editions and markets; check the received bottle.' },
  },
  'sephora-fr-advanced-night-repair-30-ml-8': {
    size: '30 ml',
    ingredientsINCI: 'WATER/AQUA/EAU, BIFIDA FERMENT LYSATE, PEG-8, PROPANEDIOL, BIS-PEG-18 METHYL ETHER DIMETHYL SILANE, METHYL GLUCETH-20, GLYCERETH-26, PEG-75, BUTYLENE GLYCOL, ADANSONIA DIGITATA SEED EXTRACT, TRIPEPTIDE-32, SODIUM HYALURONATE, YEAST EXTRACT/FAEX/EXTRAIT DE LEVURE, LACTOBACILLUS FERMENT, COLA ACUMINATA SEED EXTRACT, ANTHEMIS NOBILIS (CHAMOMILE) FLOWER EXTRACT, HYDROLYZED ALGIN, PANTETHINE, CAFFEINE, LECITHIN, SODIUM RNA, BISABOLOL, SQUALANE, GLYCERIN, OLETH-3 PHOSPHATE, CAPRYLYL GLYCOL, OLETH-3, OLETH-5, CHOLETH-24, PINENE, HYDROGENATED LECITHIN, JOJOBA WAX PEG-120 ESTERS, CETETH-24, TOCOPHERYL ACETATE, CARBOMER, TRIETHANOLAMINE, TETRASODIUM EDTA, BHT, XANTHAN GUM, POTASSIUM SORBATE, DISODIUM EDTA, PHENOXYETHANOL, CI 14700, CI 19140.',
    ingredientsNote: { fr: 'Liste publiée par Estée Lauder pour Advanced Night Repair. La référence du catalogue est en 30 ml ; la formule peut être mise à jour, vérifier l’emballage reçu.', en: 'List published by Estée Lauder for Advanced Night Repair. The catalogue reference is 30 ml; formulas may be updated, so check the received packaging.' },
  },
  'sephora-fr-take-the-day-off-125-ml-4': {
    size: '125 ml',
    countryOfOrigin: 'Japon (indiqué par Boots pour le baume 125 ml)',
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'ETHYLHEXYL PALMITATE, CARTHAMUS TINCTORIUS (SAFFLOWER) SEED OIL, CAPRYLIC/CAPRIC TRIGLYCERIDE, SORBETH-30 TETRAOLEATE, POLYETHYLENE, PEG-5 GLYCERYL TRIISOSTEARATE, WATER/AQUA/EAU, TOCOPHEROL, PHENOXYETHANOL.',
    howToUse: { fr: 'Sur peau sèche, masser le baume du bout des doigts pour dissoudre le maquillage, puis rincer à l’eau tiède et sécher délicatement.', en: 'Massage the balm over dry skin with fingertips to dissolve makeup, then rinse with warm water and pat dry.' },
    ingredientsNote: { fr: 'Liste et pays d’origine indiqués par Boots pour Take The Day Off Cleansing Balm 125 ml. Vérifier l’emballage reçu, car les formules peuvent varier.', en: 'Ingredients and country of origin listed by Boots for Take The Day Off Cleansing Balm 125 ml. Check the received packaging because formulas may vary.' },
  },
  'sephora-fr-centella-cleansing-oil-180-ml-3': {
    size: '180 ml',
    countryOfOrigin: 'Corée du Sud (indiqué par Erborian)',
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'HELIANTHUS ANNUUS (SUNFLOWER) SEED OIL, ETHYLHEXYL STEARATE, CAPRYLIC/CAPRIC TRIGLYCERIDE, PEG-20 GLYCERYL TRIISOSTEARATE, PRUNUS AMYGDALUS DULCIS (SWEET ALMOND) OIL, PEG-7 GLYCERYL COCOATE, CENTELLA ASIATICA EXTRACT, GLYCINE SOJA (SOYBEAN) OIL, OLUS OIL/VEGETABLE OIL, BISABOLOL, TOCOPHEROL, PARFUM/FRAGRANCE.',
    howToUse: { fr: 'Masser délicatement sur visage sec, émulsionner avec un peu d’eau puis rincer abondamment. Utiliser le soir comme première étape du double nettoyage.', en: 'Gently massage onto dry face, emulsify with a little water, then rinse thoroughly. Use in the evening as the first step of double cleansing.' },
    ingredientsNote: { fr: 'Liste INCI et indications de peau publiées sur le site officiel Erborian pour la version 180 ml. La marque met régulièrement à jour ses formules : vérifier l’emballage.', en: 'INCI and skin suitability published on Erborian’s official site for the 180 ml version. The brand regularly updates formulas; check the packaging.' },
  },
  'sephora-fr-moisture-surge-50-ml-7': {
    size: '50 ml',
    countryOfOrigin: 'Royaume-Uni (indiqué par Boots pour Moisture Surge 100H 50 ml)',
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'WATER/AQUA/EAU, DIMETHICONE, BUTYLENE GLYCOL, GLYCERIN, TRISILOXANE, TREHALOSE, SUCROSE, AMMONIUM ACRYLOYLDIMETHYLTAURATE/VP COPOLYMER, HYDROXYETHYL UREA, CAMELLIA SINENSIS (GREEN TEA) LEAF EXTRACT, SILYBUM MARIANUM (LADY’S THISTLE) EXTRACT, BETULA ALBA (BIRCH) BARK EXTRACT, SACCHAROMYCES LYSATE EXTRACT, ALOE BARBADENSIS LEAF WATER, ALOE BARBADENSIS LEAF EXTRACT, THERMUS THERMOPHILLUS FERMENT, CAFFEINE, SORBITOL, PALMITOYL HEXAPEPTIDE-12, SODIUM HYALURONATE, CAPRYLYL GLYCOL, OLETH-10, SODIUM POLYASPARTATE, ALOE BARBADENSIS LEAF POLYSACCHARIDES, LACTOBACILLUS FERMENT LYSATE, SACCHARIDE ISOMERATE, HYDROGENATED LECITHIN, TOCOPHERYL ACETATE, ACRYLATES/C10-30 ALKYL ACRYLATE CROSSPOLYMER, GLYCERYL POLYMETHACRYLATE, TROMETHAMINE, PEG-8, HEXYLENE GLYCOL, MAGNESIUM ASCORBYL PHOSPHATE, CITRIC ACID, BHT, DISODIUM EDTA, SODIUM CITRATE, POTASSIUM SORBATE, SODIUM BENZOATE, PHENOXYETHANOL, CI 14700, CI 19140.',
    howToUse: { fr: 'Appliquer sur le visage et le cou matin et soir, après le sérum. Peut aussi s’utiliser en masque pendant 5 minutes.', en: 'Apply to face and neck morning and evening after serum. It can also be used as a 5-minute mask.' },
    ingredientsNote: { fr: 'Liste correspondant à la formule UK/EU publiée par Boots pour le format 50 ml (ILN48715). Les formules Clinique peuvent varier selon le marché ; vérifier l’emballage reçu.', en: 'List matches the UK/EU formula published by Boots for the 50 ml size (ILN48715). Clinique formulas may vary by market; check the received packaging.' },
  },
  'the-ordinary-salicylic-acid-2-solution': {
    skinTypes: ['oily'],
    ingredientsINCI: 'AQUA (WATER), SACCHARIDE ISOMERATE, COCAMIDOPROPYL DIMETHYLAMINE, SALICYLIC ACID, HYDROXYETHYLCELLULOSE, POLYSORBATE 20, CITRIC ACID, SODIUM CITRATE, SODIUM HYDROXIDE, PHENOXYETHANOL, CHLORPHENESIN.',
    ingredientsNote: { fr: 'Liste publiée par The Ordinary pour la Solution à l’Acide Salicylique 2 %. La marque indique que les formules peuvent évoluer selon la région et la date d’achat ; vérifier l’emballage reçu.', en: 'List published by The Ordinary for Salicylic Acid 2% Solution. The brand notes formulas may change by region and purchase date; check the received packaging.' },
    howToUse: { fr: 'Utiliser le soir après le nettoyage, avant la crème hydratante. Commencer progressivement et éviter de l’associer dans la même routine à d’autres acides ou rétinoïdes. Utiliser une protection solaire le jour.', en: 'Use in the evening after cleansing and before moisturizer. Start gradually and avoid combining in the same routine with other acids or retinoids. Use sun protection during the day.' },
  },
  'the-ordinary-squalane-cleanser': {
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'SQUALANE, AQUA (WATER), COCO-CAPRYLATE/CAPRATE, GLYCERIN, SUCROSE STEARATE, ETHYL MACADAMIATE, CAPRYLIC/CAPRIC TRIGLYCERIDE, HYDROGENATED STARCH HYDROLYSATE, SUCROSE LAURATE, POLYACRYLATE CROSSPOLYMER-6, ISO CETETH-20, SODIUM POLYACRYLATE, TOCOPHEROL, HYDROXYMETHOXYPHENYL DECANONE, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, MALIC ACID, ETHYLHEXYLGLYCERIN, CHLORPHENESIN.',
    ingredientsNote: { fr: 'Liste publiée par The Ordinary pour le Nettoyant au Squalane. La formule peut varier selon la région et la date d’achat ; vérifier l’emballage reçu.', en: 'List published by The Ordinary for Squalane Cleanser. Formula may vary by region and purchase date; check the received packaging.' },
    howToUse: { fr: 'Faire chauffer une petite quantité entre les mains sèches jusqu’à obtenir une texture huileuse. Masser sur le visage sec puis rincer à l’eau tiède.', en: 'Warm a small amount between dry hands until it becomes an oil-like texture. Massage onto dry face, then rinse with lukewarm water.' },
  },
  'the-ordinary-natural-moisturizing-factors-ha': {
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'AQUA (WATER), CAPRYLIC/CAPRIC TRIGLYCERIDE, CETYL ALCOHOL, PROPANEDIOL, STEARYL ALCOHOL, GLYCERIN, SODIUM HYALURONATE, ARGININE, ASPARTIC ACID, GLYCINE, ALANINE, SERINE, VALINE, ISOLEUCINE, PROLINE, THREONINE, HISTIDINE, PHENYLALANINE, GLUCOSE, MALTOSE, FRUCTOSE, TREHALOSE, SODIUM PCA, PCA, SODIUM LACTATE, UREA, ALLANTOIN, LINOLEIC ACID, OLEIC ACID, PHYTOSTERYL CANOLA GLYCERIDES, PALMITIC ACID, STEARIC ACID, LECITHIN, TRIOLEIN, TOCOPHEROL, CARBOMER, ISO CETETH-20, POLYSORBATE 60, SODIUM CHLORIDE, CITRIC ACID, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, PENTYLENE GLYCOL, TRIETHANOLAMINE, SODIUM HYDROXIDE, PHENOXYETHANOL, CHLORPHENESIN.',
    ingredientsNote: { fr: 'Liste publiée par The Ordinary pour Facteurs Naturels d’Hydratation + HA. La formule peut varier selon la région et la date d’achat ; vérifier l’emballage reçu.', en: 'List published by The Ordinary for Natural Moisturizing Factors + HA. Formula may vary by region and purchase date; check the received packaging.' },
    howToUse: { fr: 'Appliquer après les sérums, matin et soir, comme dernière étape hydratante de la routine.', en: 'Apply after serums, morning and evening, as the moisturizing step of the routine.' },
  },
  'the-ordinary-multi-peptide-ha-serum': {
    skinTypes: ['oily', 'dry', 'sensitive', 'combination'],
    ingredientsINCI: 'AQUA (WATER), GLYCERIN, LACTOCOCCUS FERMENT LYSATE, ACETYL HEXAPEPTIDE-8, PENTAPEPTIDE-18, PALMITOYL TRIPEPTIDE-1, PALMITOYL TETRAPEPTIDE-7, PALMITOYL TRIPEPTIDE-38, DIPEPTIDE DIAMINOBUTYROYL BENZYLAMIDE DIACETATE, ACETYLARGINYLTRYPTOPHYL DIPHENYLGLYCINE, SODIUM HYALURONATE CROSSPOLYMER, SODIUM HYALURONATE, ALLANTOIN, GLYCINE, ALANINE, SERINE, VALINE, ISOLEUCINE, PROLINE, THREONINE, HISTIDINE, PHENYLALANINE, ARGININE, ASPARTIC ACID, TREHALOSE, FRUCTOSE, GLUCOSE, MALTOSE, UREA, SODIUM PCA, PCA, SODIUM LACTATE, CITRIC ACID, HYDROXYPROPYL CYCLODEXTRIN, SODIUM CHLORIDE, SODIUM HYDROXIDE, BUTYLENE GLYCOL, PENTYLENE GLYCOL, ACACIA SENEGAL GUM, XANTHAN GUM, CARBOMER, POLYSORBATE 20, PPG-26-BUTETH-26, PEG-40 HYDROGENATED CASTOR OIL, TRISODIUM ETHYLENEDIAMINE DISUCCINATE, ETHOXYDIGLYCOL, SODIUM BENZOATE, CAPRYLYL GLYCOL, ETHYLHEXYLGLYCERIN, PHENOXYETHANOL, CHLORPHENESIN.',
    ingredientsNote: { fr: 'Liste publiée par The Ordinary pour Multi-Peptide + HA Serum. La formule peut varier selon la région et la date d’achat ; vérifier l’emballage reçu.', en: 'List published by The Ordinary for Multi-Peptide + HA Serum. Formula may vary by region and purchase date; check the received packaging.' },
    howToUse: { fr: 'Appliquer quelques gouttes après le nettoyage et le tonique, avant les crèmes hydratantes. Peut être utilisé matin et soir.', en: 'Apply a few drops after cleansing and toning, before moisturizers. Can be used morning and evening.' },
  },
}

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
].map((product) => {
  const enriched = { ...product, ...PRODUCT_ENRICHMENT[product.id] }
  // Do not expose partial origin, skin-type or INCI updates on product pages.
  const hasCompleteMetadata = Boolean(
    enriched.countryOfOrigin && enriched.skinTypes?.length && enriched.ingredientsINCI,
  )
  if (hasCompleteMetadata) return enriched
  const { countryOfOrigin: _origin, skinTypes: _skinTypes, ingredientsINCI: _inci, ...withoutPartialMetadata } = enriched
  return withoutPartialMetadata
})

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

export const SEED_REVIEWS: Review[] = BASE_SEED_REVIEWS
