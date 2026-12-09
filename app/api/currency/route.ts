import { NextRequest, NextResponse } from 'next/server'

const COUNTRY_CURRENCY: Record<string, string> = {
  US: 'USD', CA: 'CAD', GB: 'GBP', IE: 'EUR', FR: 'EUR', DE: 'EUR', ES: 'EUR', IT: 'EUR',
  PT: 'EUR', NL: 'EUR', BE: 'EUR', AT: 'EUR', FI: 'EUR', GR: 'EUR', LU: 'EUR', SK: 'EUR',
  SI: 'EUR', EE: 'EUR', LV: 'EUR', LT: 'EUR', CY: 'EUR', MT: 'EUR', HR: 'EUR',
  MA: 'MAD', CH: 'CHF', AU: 'AUD', NZ: 'NZD', JP: 'JPY', CN: 'CNY', HK: 'HKD', SG: 'SGD',
  KR: 'KRW', IN: 'INR', AE: 'AED', SA: 'SAR', QA: 'QAR', KW: 'KWD', BH: 'BHD', OM: 'OMR',
  BR: 'BRL', MX: 'MXN', ZA: 'ZAR', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK',
  HU: 'HUF', TR: 'TRY', TH: 'THB', ID: 'IDR', MY: 'MYR', PH: 'PHP', TW: 'TWD', IL: 'ILS',
  EG: 'EGP', NG: 'NGN', KE: 'KES', GH: 'GHS', PK: 'PKR', BD: 'BDT', UA: 'UAH',
}

const COUNTRY_NAMES: Record<string, string> = {
  MA: 'Maroc', US: 'United States', CA: 'Canada', GB: 'United Kingdom', FR: 'France',
  DE: 'Germany', ES: 'Spain', IT: 'Italy', PT: 'Portugal', NL: 'Netherlands',
  BE: 'Belgium', CH: 'Switzerland', AU: 'Australia', NZ: 'New Zealand', JP: 'Japan',
  AE: 'United Arab Emirates', SA: 'Saudi Arabia', BR: 'Brazil', MX: 'Mexico',
  ZA: 'South Africa', TR: 'Türkiye', IN: 'India', SG: 'Singapore', EG: 'Egypt',
}

export async function GET(request: NextRequest) {
  const countryCode = (
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    request.headers.get('x-country-code') ||
    'FR'
  ).toUpperCase()
  const requestedCurrency = COUNTRY_CURRENCY[countryCode] || 'EUR'

  try {
    const response = await fetch('https://open.er-api.com/v6/latest/EUR', {
      next: { revalidate: 86400 },
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error('Exchange-rate service unavailable')
    const data = await response.json()
    const rate = requestedCurrency === 'EUR' ? 1 : Number(data?.rates?.[requestedCurrency])
    const validRate = Number.isFinite(rate) && rate > 0
    const currency = validRate ? requestedCurrency : 'EUR'

    return NextResponse.json(
      {
        countryCode,
        countryName: COUNTRY_NAMES[countryCode] || new Intl.DisplayNames(['fr'], { type: 'region' }).of(countryCode) || countryCode,
        currency,
        exchangeRate: validRate ? rate : 1,
        rateDate: data?.time_last_update_utc || null,
      },
      { headers: { 'Cache-Control': 'private, no-store' } },
    )
  } catch {
    return NextResponse.json({
      countryCode: 'FR',
      countryName: 'France',
      currency: 'EUR',
      exchangeRate: 1,
      rateDate: null,
      fallback: true,
    })
  }
}
