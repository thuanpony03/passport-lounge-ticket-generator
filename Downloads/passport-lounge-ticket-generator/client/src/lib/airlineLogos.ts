/**
 * Airline logo mapping — powered by soaring-symbols
 * https://github.com/anhthang/soaring-symbols
 *
 * SVG logos served via GitHub raw content CDN.
 * Asset priority per airline: logo.svg → icon.svg → logo-mono.svg
 */

const GITHUB_RAW =
  "https://raw.githubusercontent.com/anhthang/soaring-symbols/main/assets";

type AssetType = "logo" | "icon" | "logo-mono";

interface AirlineEntry {
  slug: string;
  /** Best available asset type for this airline */
  asset: AssetType;
}

/**
 * IATA code → { slug, asset } mapping.
 * Generated from soaring-symbols v0.1.0-alpha.8 airlines.json + asset inventory.
 */
const airlines: Record<string, AirlineEntry> = {
  // ── Vietnamese Airlines ───────────────────────────────────────────────────
  VJ: { slug: "vietjet-air", asset: "logo" },
  VN: { slug: "vietnam-airlines", asset: "logo" },
  QH: { slug: "bamboo-airways", asset: "logo" },
  "9G": { slug: "sun-phuquoc-airways", asset: "logo" },

  // ── Southeast Asia ────────────────────────────────────────────────────────
  AK: { slug: "airasia", asset: "logo" },
  FY: { slug: "firefly", asset: "logo" },
  GA: { slug: "garuda-indonesia", asset: "logo" },
  MH: { slug: "malaysia-airlines", asset: "logo" },
  UO: { slug: "hk-express", asset: "logo" },
  PG: { slug: "bangkok-airways", asset: "logo" },
  PR: { slug: "philippine-airlines", asset: "logo" },
  TR: { slug: "scoot", asset: "logo" },
  UB: { slug: "myanmar-national-airlines", asset: "logo" },

  // ── East Asia ─────────────────────────────────────────────────────────────
  JL: { slug: "japan-airlines", asset: "logo" },
  MM: { slug: "peach-aviation", asset: "logo" },
  MF: { slug: "xiamenair", asset: "icon" },
  OZ: { slug: "asiana-airlines", asset: "logo" },
  KE: { slug: "korean-air", asset: "logo" },
  TW: { slug: "tway-air", asset: "logo" },
  JX: { slug: "starlux-airlines", asset: "logo" },

  // ── South Asia / Middle East ──────────────────────────────────────────────
  AI: { slug: "air-india", asset: "logo" },
  QP: { slug: "akasa-air", asset: "logo" },
  "6E": { slug: "indigo", asset: "logo" },
  EK: { slug: "emirates", asset: "logo" },
  EY: { slug: "etihad-airways", asset: "logo" },
  QR: { slug: "qatar-airways", asset: "logo" },
  SV: { slug: "saudia", asset: "icon" }, // no logo.svg
  WY: { slug: "oman-air", asset: "logo" },
  KU: { slug: "kuwait-airways", asset: "logo" },
  RX: { slug: "riyadh-air", asset: "logo" },

  // ── Oceania ───────────────────────────────────────────────────────────────
  QF: { slug: "qantas", asset: "logo-mono" }, // only has mono assets
  JQ: { slug: "jetstar", asset: "logo" },
  NZ: { slug: "air-new-zealand", asset: "logo" },
  FJ: { slug: "fiji-airways", asset: "icon" }, // no logo.svg

  // ── Europe ────────────────────────────────────────────────────────────────
  AF: { slug: "air-france", asset: "logo" },
  A3: { slug: "aegean-airlines", asset: "logo" },
  AH: { slug: "air-algerie", asset: "logo" },
  AT: { slug: "royal-air-maroc", asset: "logo" },
  AV: { slug: "avianca", asset: "logo" },
  BA: { slug: "british-airways", asset: "logo" },
  BT: { slug: "airbaltic", asset: "logo" },
  EI: { slug: "aer-lingus", asset: "logo" },
  EN: { slug: "air-dolomiti", asset: "icon" }, // no logo.svg
  EW: { slug: "eurowings", asset: "logo" },
  FI: { slug: "icelandair", asset: "logo" },
  FR: { slug: "ryanair", asset: "logo" },
  IB: { slug: "iberia", asset: "logo" },
  J2: { slug: "azerbaijan-airlines", asset: "logo" },
  JU: { slug: "air-serbia", asset: "logo" },
  KL: { slug: "klm", asset: "logo" },
  LH: { slug: "lufthansa", asset: "logo" },
  LO: { slug: "lot-polish-airlines", asset: "logo" },
  LX: { slug: "swiss", asset: "logo" },
  OS: { slug: "austrian", asset: "logo" },
  RC: { slug: "atlantic-airways", asset: "logo" },
  RO: { slug: "tarom", asset: "logo" },
  SK: { slug: "scandinavian-airlines", asset: "logo" },
  SN: { slug: "brussels-airlines", asset: "logo" },
  TP: { slug: "tap-air-portugal", asset: "logo" },
  TK: { slug: "turkish-airlines", asset: "logo" },
  HV: { slug: "transavia", asset: "logo" },
  UX: { slug: "air-europa", asset: "logo" },
  VS: { slug: "virgin-atlantic", asset: "logo" },
  W6: { slug: "wizz-air", asset: "logo" },
  ZB: { slug: "air-albania", asset: "logo" },
  ZD: { slug: "ewa-air", asset: "logo" },

  // ── North America ─────────────────────────────────────────────────────────
  AC: { slug: "air-canada", asset: "logo" },
  AM: { slug: "aeromexico", asset: "logo" },
  AS: { slug: "alaska-airlines", asset: "logo" },
  TS: { slug: "air-transat", asset: "logo" },
  UA: { slug: "united-airlines", asset: "logo" },
  WN: { slug: "southwest-airlines", asset: "logo" },
  WS: { slug: "westjet", asset: "logo" },

  // ── Latin America ─────────────────────────────────────────────────────────
  AR: { slug: "aerolineas-argentinas", asset: "logo" },
  CM: { slug: "copa-airlines", asset: "logo" },
  LA: { slug: "latam-airlines", asset: "logo" },
  ZP: { slug: "paranair", asset: "logo" },

  // ── Africa ────────────────────────────────────────────────────────────────
  ET: { slug: "ethiopian-airlines", asset: "logo" },
  KQ: { slug: "kenya-airways", asset: "logo" },
  MK: { slug: "air-mauritius", asset: "logo" },

  // ── Central Asia / Others ─────────────────────────────────────────────────
  BI: { slug: "royal-brunei-airlines", asset: "logo" },
  CX: { slug: "cathay-pacific", asset: "logo" },
  KC: { slug: "air-astana", asset: "icon" }, // no logo.svg
  SQ: { slug: "singapore-airlines", asset: "logo" },
  TG: { slug: "thai-airways", asset: "icon" }, // no logo.svg
  XY: { slug: "flynas", asset: "logo" },
  VA: { slug: "virgin-australia", asset: "logo" },
};

/**
 * Get the SVG logo URL for an airline by IATA code.
 * Returns a raw GitHub URL pointing to the best available SVG asset,
 * or an empty string if the airline is not in soaring-symbols.
 */
export function getAirlineLogoUrl(airlineCode: string): string {
  if (!airlineCode) return "";
  const code = airlineCode.toUpperCase().trim();
  const entry = airlines[code];
  if (!entry) return "";
  return `${GITHUB_RAW}/${entry.slug}/${entry.asset}.svg`;
}

/**
 * Get all IATA codes that have a logo available.
 */
export function getAvailableAirlineCodes(): string[] {
  return Object.keys(airlines).sort();
}

/**
 * Get airline name by IATA code (for display/autocomplete).
 */
export function getAirlineName(airlineCode: string): string {
  const nameMap: Record<string, string> = {
    VJ: "VietJet Air",
    VN: "Vietnam Airlines",
    QH: "Bamboo Airways",
    "9G": "Sun PhuQuoc Airways",
    AK: "AirAsia",
    FY: "Firefly",
    GA: "Garuda Indonesia",
    MH: "Malaysia Airlines",
    UO: "HK Express",
    PG: "Bangkok Airways",
    PR: "Philippine Airlines",
    TR: "Scoot",
    UB: "Myanmar National Airlines",
    JL: "Japan Airlines",
    MM: "Peach Aviation",
    MF: "XiamenAir",
    OZ: "Asiana Airlines",
    KE: "Korean Air",
    TW: "T'way Air",
    JX: "Starlux Airlines",
    AI: "Air India",
    QP: "Akasa Air",
    "6E": "IndiGo",
    EK: "Emirates",
    EY: "Etihad Airways",
    QR: "Qatar Airways",
    SV: "Saudia",
    WY: "Oman Air",
    KU: "Kuwait Airways",
    RX: "Riyadh Air",
    QF: "Qantas",
    JQ: "Jetstar",
    NZ: "Air New Zealand",
    FJ: "Fiji Airways",
    AF: "Air France",
    A3: "Aegean Airlines",
    AH: "Air Algérie",
    AT: "Royal Air Maroc",
    AV: "Avianca",
    BA: "British Airways",
    BT: "airBaltic",
    EI: "Aer Lingus",
    EN: "Air Dolomiti",
    EW: "Eurowings",
    FI: "Icelandair",
    FR: "Ryanair",
    IB: "Iberia",
    J2: "Azerbaijan Airlines",
    JU: "Air Serbia",
    KL: "KLM",
    LH: "Lufthansa",
    LO: "LOT Polish Airlines",
    LX: "SWISS",
    RC: "Atlantic Airways",
    RO: "TAROM",
    SK: "Scandinavian Airlines",
    SN: "Brussels Airlines",
    TP: "TAP Air Portugal",
    TK: "Turkish Airlines",
    HV: "Transavia",
    UX: "Air Europa",
    VS: "Virgin Atlantic",
    W6: "Wizz Air",
    ZB: "Air Albania",
    ZD: "Ewa Air",
    AC: "Air Canada",
    AM: "Aeroméxico",
    AS: "Alaska Airlines",
    TS: "Air Transat",
    UA: "United Airlines",
    WN: "Southwest Airlines",
    WS: "WestJet",
    AR: "Aerolíneas Argentinas",
    CM: "Copa Airlines",
    LA: "LATAM Airlines",
    ZP: "Paranair",
    ET: "Ethiopian Airlines",
    KQ: "Kenya Airways",
    MK: "Air Mauritius",
    BI: "Royal Brunei Airlines",
    CX: "Cathay Pacific",
    KC: "Air Astana",
    SQ: "Singapore Airlines",
    TG: "Thai Airways",
    XY: "flynas",
    VA: "Virgin Australia",
  };
  if (!airlineCode) return "";
  return nameMap[airlineCode.toUpperCase().trim()] ?? "";
}
