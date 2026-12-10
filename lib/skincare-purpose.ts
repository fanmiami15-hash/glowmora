import type { Lang, Product } from './types'

const CURATED_SKINCARE_PURPOSES: Record<string, { fr: string; en: string }> = {
  'charlotte-tilbury-dark-spot-serum': { fr: 'Aide à atténuer l’apparence des taches pigmentaires et à raviver l’éclat du teint.', en: 'Helps reduce the appearance of dark spots and revive skin radiance.' },
  'murad-dark-spot-serum': { fr: 'Sérum ciblant les taches brunes et le teint irrégulier pour une apparence plus uniforme.', en: 'A targeted serum for dark spots and uneven-looking tone.' },
  'glossier-after-baume': { fr: 'Crème riche destinée à nourrir les zones sèches et à soutenir la barrière cutanée.', en: 'A rich cream designed to nourish dry areas and support the skin barrier.' },
  'tatcha-water-cream': { fr: 'Hydratant léger qui aide à hydrater la peau et à améliorer l’apparence des pores.', en: 'A lightweight moisturizer that hydrates and helps refine the look of pores.' },
  'paulas-choice-resist': { fr: 'Crème réparatrice conçue pour hydrater et renforcer la barrière protectrice de la peau.', en: 'A repairing moisturizer designed to hydrate and support the skin barrier.' },
  'innisfree-vitc-eye-serum': { fr: 'Soin contour des yeux à la vitamine C, destiné à illuminer l’apparence du contour de l’œil.', en: 'A vitamin C eye treatment designed to brighten the look of the eye area.' },
  'laneige-bouncy-firm-serum': { fr: 'Sérum visage conçu pour améliorer l’apparence de la fermeté et de l’éclat.', en: 'A face serum designed to improve the look of firmness and radiance.' },
  'ordinary-multi-antioxidant': { fr: 'Sérum antioxydant conçu pour aider à protéger la peau des effets du stress oxydatif et raviver l’éclat.', en: 'An antioxidant serum designed to help defend against oxidative stress and boost radiance.' },
  'glow-recipe-guava-serum': { fr: 'Sérum à la vitamine C ciblant l’apparence des taches et le manque d’éclat.', en: 'A vitamin C serum targeting the look of dark spots and dullness.' },
  'tatcha-camellia-oil-cleanser': { fr: 'Huile nettoyante qui dissout le maquillage, les filtres solaires et les impuretés avant le rinçage.', en: 'A cleansing oil that dissolves makeup, sunscreen and impurities before rinsing.' },
  'glossier-futuredew': { fr: 'Soin hybride huile-sérum qui apporte un fini lumineux et nourrit la peau.', en: 'An oil-serum hybrid that nourishes skin and leaves a dewy-looking finish.' },
  'glossier-priming-rich': { fr: 'Crème riche qui hydrate les peaux en manque de confort et aide à soutenir leur barrière.', en: 'A rich moisturizer for dry-feeling skin that helps support the skin barrier.' },
  'tatcha-rice-wash': { fr: 'Nettoyant visage doux qui élimine les impuretés tout en laissant la peau confortable.', en: 'A gentle face wash that removes impurities while leaving skin comfortable.' },
  'paulas-choice-bha': { fr: 'Exfoliant sans rinçage à 2 % d’acide salicylique qui aide à désobstruer les pores et lisser leur apparence.', en: 'A 2% salicylic acid leave-on exfoliant that helps unclog pores and smooth their appearance.' },
  'tatcha-dewy-cream': { fr: 'Crème hydratante riche qui nourrit la peau et lui donne un aspect rebondi et lumineux.', en: 'A rich moisturizer that nourishes skin for a plump, dewy-looking finish.' },
  'drjart-ceramidin': { fr: 'Crème aux céramides destinée à hydrater les peaux sèches et à soutenir la barrière cutanée.', en: 'A ceramide cream designed to hydrate dry skin and support the skin barrier.' },
  'byoma-gel-cream': { fr: 'Gel-crème hydratant conçu pour apporter de l’hydratation sans sensation riche.', en: 'A hydrating gel cream designed to moisturize without a heavy feel.' },
  'laneige-lip-sleeping-mask': { fr: 'Masque de nuit pour les lèvres qui aide à les nourrir et à réduire la sensation de sécheresse.', en: 'An overnight lip mask that helps nourish lips and relieve dry-feeling lips.' },
  'supergoop-glowscreen': { fr: 'Protection solaire visage SPF 40 avec un fini lumineux. À utiliser pour protéger la peau des UV.', en: 'An SPF 40 facial sunscreen with a radiant finish, designed to protect skin from UV.' },
  'dermalogica-microfoliant': { fr: 'Exfoliant quotidien en poudre qui aide à lisser la texture et à raviver l’éclat du teint.', en: 'A daily powder exfoliant that helps smooth skin texture and brighten the look of the complexion.' },
  'biossance-eye-cream': { fr: 'Crème contour des yeux qui hydrate la zone délicate et aide à améliorer son aspect.', en: 'An eye cream that hydrates the delicate eye area and improves its appearance.' },
  'laneige-water-bank': { fr: 'Crème hydratante à l’acide hyaluronique conçue pour maintenir l’hydratation de la peau.', en: 'A hyaluronic acid moisturizer designed to maintain skin hydration.' },
  'estee-lauder-night-repair': { fr: 'Sérum de nuit multi-soin destiné à hydrater et à améliorer l’apparence de la peau au réveil.', en: 'A multi-benefit night serum designed to hydrate and improve the look of skin by morning.' },
  'fresh-rose-moisturizer': { fr: 'Crème hydratante à l’acide hyaluronique qui aide à maintenir une peau souple et confortable.', en: 'A hyaluronic acid moisturizer that helps keep skin supple and comfortable.' },
  'caudalie-vinoperfect': { fr: 'Sérum éclat ciblant l’apparence des taches pigmentaires et du teint irrégulier.', en: 'A radiance serum targeting the appearance of dark spots and uneven tone.' },
  'fenty-hydra-vizor': { fr: 'Hydratant visage SPF 30 qui combine hydratation quotidienne et protection solaire.', en: 'A daily facial moisturizer with SPF 30 sun protection.' },
  'kiehls-ultra-facial': { fr: 'Crème visage quotidienne destinée à hydrater et à maintenir le confort cutané.', en: 'A daily face cream designed to hydrate and maintain skin comfort.' },
  'kiehls-avocado-eye': { fr: 'Soin contour des yeux nourrissant qui hydrate la zone délicate du regard.', en: 'A nourishing eye treatment that hydrates the delicate eye area.' },
  'tatcha-matcha-foam': { fr: 'Nettoyant moussant qui élimine l’excès de sébum et les impuretés pour une peau nette.', en: 'A foaming cleanser that removes excess oil and impurities for a clean-feeling complexion.' },
}

export function getSkincarePurpose(product: Product, lang: Lang): string {
  return CURATED_SKINCARE_PURPOSES[product.id]?.[lang] ?? product.description[lang]
}
