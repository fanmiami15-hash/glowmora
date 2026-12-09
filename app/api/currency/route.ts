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
  RU: 'RUB', IS: 'ISK', RS: 'RSD', BA: 'BAM', MK: 'MKD', AL: 'ALL', AM: 'AMD',
  AZ: 'AZN', GE: 'GEL', KZ: 'KZT', UZ: 'UZS', LK: 'LKR', NP: 'NPR', VN: 'VND',
  KH: 'KHR', MM: 'MMK', LA: 'LAK', MN: 'MNT', AF: 'AFN', IR: 'IRR', IQ: 'IQD',
  JO: 'JOD', LB: 'LBP', TN: 'TND', DZ: 'DZD', LY: 'LYD', SN: 'XOF', CI: 'XOF',
  BF: 'XOF', ML: 'XOF', NE: 'XOF', TG: 'XOF', BJ: 'XOF', CM: 'XAF', GA: 'XAF',
  CG: 'XAF', TD: 'XAF', CF: 'XAF', GQ: 'XAF', TZ: 'TZS', UG: 'UGX', RW: 'RWF',
  ET: 'ETB', ZM: 'ZMW', ZW: 'USD', AR: 'ARS', CL: 'CLP', CO: 'COP', PE: 'PEN',
  UY: 'UYU', CR: 'CRC', PA: 'USD', DO: 'DOP', GT: 'GTQ', HN: 'HNL', SV: 'USD',
  NI: 'NIO', BO: 'BOB', PY: 'PYG', RO: 'RON', MD: 'MDL', BY: 'BYN', BG: 'EUR',
  BZ: 'BZD', JM: 'JMD', TT: 'TTD', BS: 'BSD', BB: 'BBD', FJ: 'FJD', PG: 'PGK',
  MU: 'MUR', SC: 'SCR', MW: 'MWK', MZ: 'MZN', AO: 'AOA', NA: 'NAD', BW: 'BWP',
  SZ: 'SZL', LS: 'LSL', YE: 'YER', SY: 'SYP', KH: 'KHR', BN: 'BND',
}

function countryName(code: string) {
  return new Intl.DisplayNames(['fr'], { type: 'region' }).of(code) || code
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
      signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json' },
    })
    if (!response.ok) throw new Error('Exchange-rate service unavailable')
    const data = await response.json()
    if (data?.result !== 'success' || data?.base_code !== 'EUR') throw new Error('Invalid exchange-rate response')

    const rate = requestedCurrency === 'EUR' ? 1 : Number(data?.rates?.[requestedCurrency])
    const validRate = Number.isFinite(rate) && rate > 0
    const currency = validRate ? requestedCurrency : 'EUR'

    return NextResponse.json(
      {
        countryCode,
        countryName: countryName(countryCode),
        currency,
        exchangeRate: validRate ? rate : 1,
        rateDate: data?.time_last_update_utc || null,
      },
      { headers: { 'Cache-Control': 'private, no-store' } },
    )
  } catch {
    return NextResponse.json({
      countryCode,
      countryName: countryName(countryCode),
      currency: 'EUR',
      exchangeRate: 1,
      rateDate: null,
      fallback: true,
    })
  }
}
