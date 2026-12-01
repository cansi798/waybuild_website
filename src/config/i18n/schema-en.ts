// JSON-LD für die englischen Seiten (30.11.2026, Mehrsprachigkeit). Verknüpft über die @id aus BaseLayout (#organization, #website).
// Preise nur aus config/pakete-abo.ts (über paketeEn/SOFTWARE_EN), netto, B2B. Keine Bewertungen, keine erfundenen Zahlen.
import { absolute } from '../../lib/paths';
import { KOMPLETTPAKET as K, SEITEN_MAX } from '../pakete-abo';
import { paketeEn, SOFTWARE_EN, LAUFZEIT, EINRICHTUNG_SOFTWARE } from './en';

type Typ = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';

/** Seiten-Knoten in Englisch */
export function enSeite(site: URL | undefined, typ: Typ, pfad: string, name: string, beschreibung: string) {
  const root = absolute('/', site);
  return {
    '@context': 'https://schema.org',
    '@type': typ,
    '@id': `${absolute(pfad, site)}#webpage`,
    url: absolute(pfad, site),
    name,
    description: beschreibung,
    inLanguage: 'en-GB',
    isPartOf: { '@id': `${root}#website` },
    about: { '@id': `${root}#organization` },
  };
}

const monat = (preis: number, minPreis = false) => ({
  '@type': 'UnitPriceSpecification',
  price: preis,
  ...(minPreis ? { minPrice: preis } : {}),
  priceCurrency: 'EUR',
  valueAddedTaxIncluded: false,
  unitCode: 'MON',
  unitText: 'month',
  referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
});

/** Service mit den Monatsangeboten (Websites + Software), englisch */
export function enService(site: URL | undefined, beschreibung: string) {
  const url = absolute('/en/pricing/', site);
  const offers = [
    ...paketeEn().map((p) => ({
      '@type': 'Offer',
      name: `Website subscription: ${p.name}`,
      url,
      priceCurrency: 'EUR',
      price: p.preis,
      description: `${p.fuer} ${p.liste.join(', ')}. No setup fee, up to ${SEITEN_MAX} pages. ${LAUFZEIT} Price net, plus VAT.`,
      eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
      priceSpecification: monat(p.preis),
    })),
    {
      '@type': 'Offer',
      name: SOFTWARE_EN.name,
      url,
      priceCurrency: 'EUR',
      price: K.preis,
      description: `${SOFTWARE_EN.kurz} ${SOFTWARE_EN.leistungen.join(', ')}. From ${K.preis} EUR a month net, ${EINRICHTUNG_SOFTWARE}.`,
      eligibleCustomerType: 'http://purl.org/goodrelations/v1#Business',
      priceSpecification: monat(K.preis, K.ab),
    },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Website subscription and custom web apps',
    serviceType: 'Website subscription: advice, AI-assisted website creation, hosting, maintenance and support',
    provider: { '@id': `${absolute('/', site)}#organization` },
    areaServed: [{ '@type': 'Country', name: 'Germany' }, { '@type': 'Country', name: 'Austria' }, { '@type': 'Country', name: 'Switzerland' }],
    audience: { '@type': 'BusinessAudience', name: 'Small and medium-sized businesses' },
    description: beschreibung,
    inLanguage: 'en-GB',
    offers,
  };
}
