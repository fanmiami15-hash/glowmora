const escapeXml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]!)

const palettes = [
  ['#e8e0d4', '#b8a28b', '#6f6255'], ['#e5edf0', '#9bb9c4', '#52717d'],
  ['#f0e4e2', '#d4aaa7', '#986c70'], ['#e9e7dc', '#b8b99b', '#73785f'],
  ['#eee5d7', '#d0b38a', '#8b6f4f'], ['#e6e1ed', '#b6a9c9', '#76658c'],
  ['#e9e5df', '#aaa39a', '#655d56'], ['#e8e0e6', '#c6a9ba', '#8b667c'],
]

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id') || 'glowmora-product'
  const brand = escapeXml((url.searchParams.get('brand') || 'Glowmora').slice(0, 32))
  const name = escapeXml((url.searchParams.get('name') || 'Beauty essential').slice(0, 54))
  let hash = 0
  for (let index = 0; index < id.length; index++) hash = (hash * 31 + id.charCodeAt(index)) >>> 0
  const [background, body, accent] = palettes[hash % palettes.length]
  const bottle = hash % 3
  const packageShape = bottle === 0
    ? '<rect x="330" y="205" width="240" height="470" rx="42" fill="#fff" stroke="#ded8cf" stroke-width="4"/><rect x="405" y="155" width="90" height="55" rx="12" fill="#f8f6f2"/><rect x="430" y="120" width="40" height="38" rx="7" fill="#ded8cf"/>'
    : bottle === 1
      ? '<rect x="300" y="270" width="300" height="360" rx="34" fill="#fff" stroke="#ded8cf" stroke-width="4"/><rect x="355" y="225" width="190" height="48" rx="12" fill="#f8f6f2"/>'
      : '<path d="M365 170h190l-18 480q-77 42-154 0z" fill="#fff" stroke="#ded8cf" stroke-width="4"/><rect x="390" y="130" width="140" height="45" rx="10" fill="#f8f6f2"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">
    <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="#faf8f4"/></linearGradient><filter id="shadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="22"/></filter></defs>
    <rect width="900" height="900" fill="url(#bg)"/><circle cx="735" cy="175" r="155" fill="${body}" opacity=".22"/><circle cx="165" cy="730" r="190" fill="${body}" opacity=".18"/>
    <ellipse cx="450" cy="710" rx="190" ry="35" fill="#7d6e5e" opacity=".18" filter="url(#shadow)"/>
    <g>${packageShape}<rect x="350" y="350" width="200" height="215" rx="8" fill="${body}" opacity=".95"/><path d="M350 350h200v48H350z" fill="${accent}" opacity=".92"/>
      <text x="450" y="385" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="700" fill="#fff">${brand}</text>
      <text x="450" y="438" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" font-weight="600" fill="#51483f">${name.length > 25 ? name.slice(0,25) + '…' : name}</text>
      <text x="450" y="475" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3" fill="#74695e">BEAUTY CARE</text>
      <path d="M385 510h130" stroke="${accent}" stroke-width="3" opacity=".8"/>
    </g>
    <text x="450" y="820" text-anchor="middle" font-family="Georgia,serif" font-size="28" letter-spacing="7" fill="#786b5c">GLOWMORA</text>
    <text x="450" y="858" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3" fill="#8a8075">PRODUCT PREVIEW VISUAL</text>
  </svg>`
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' } })
}
