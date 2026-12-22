/**
 * Generates crisp, warm, CORS-safe inline SVG data URIs for the demo Nagaland shop.
 * Because these are inline data URIs, <canvas> PNG exports always work offline without tainting.
 */
function encodeSvg(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function createShopLogoArt(initials: string): string {
  const safe = initials.slice(0, 3).toUpperCase();
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <rect width="240" height="240" rx="48" fill="#EFE9DF"/>
      <circle cx="120" cy="120" r="96" fill="#FFFFFF" stroke="#15803D" stroke-width="5"/>
      <path d="M56 146 Q92 98 120 124 Q148 92 184 146" fill="none" stroke="#15803D" stroke-width="5" stroke-linecap="round"/>
      <path d="M74 164 L166 164" stroke="#B45309" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
      <text x="120" y="104" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800" fill="#15803D" letter-spacing="2">${safe}</text>
      <text x="120" y="190" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#57534E" letter-spacing="3">NAGALAND</text>
    </svg>
  `);
}

interface ItemArtOptions {
  label: string;
  sublabel: string;
  bg: string;
  accent: string;
  badge: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function makeItemArt({ label, sublabel, bg, accent, badge }: ItemArtOptions): string {
  const safeLabel = escapeXml(label);
  const safeSublabel = escapeXml(sublabel);
  const safeBadge = escapeXml(badge);
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="320" viewBox="0 0 400 320">
      <rect width="400" height="320" fill="${bg}"/>
      <circle cx="340" cy="54" r="76" fill="#FFFFFF" opacity="0.45"/>
      <circle cx="52" cy="274" r="64" fill="#FFFFFF" opacity="0.38"/>
      <rect x="130" y="64" width="140" height="164" rx="22" fill="#FFFFFF" stroke="${accent}" stroke-width="4"/>
      <rect x="150" y="42" width="100" height="28" rx="8" fill="${accent}"/>
      <rect x="148" y="114" width="104" height="72" rx="10" fill="${bg}" stroke="${accent}" stroke-width="2" opacity="0.95"/>
      <text x="200" y="148" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="${accent}">${safeBadge}</text>
      <text x="200" y="170" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#57534E" letter-spacing="1.2">${safeSublabel}</text>
      <text x="200" y="276" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="21" font-weight="800" fill="#1F2937">${safeLabel}</text>
    </svg>
  `);
}

export const DEMO_ART = {
  shopLogo: createShopLogoArt('KH'),
  chilliPickle: makeItemArt({
    label: 'Raja Mircha Pickle',
    sublabel: 'HOME BATCH',
    bg: '#FDE8E1',
    accent: '#B45309',
    badge: 'HOT',
  }),
  nagaHoney: makeItemArt({
    label: 'Wild Forest Honey',
    sublabel: 'RAW & PURE',
    bg: '#FEF3C7',
    accent: '#A16207',
    badge: 'PURE',
  }),
  axone: makeItemArt({
    label: 'Axone (Soybean)',
    sublabel: 'SUN DRIED',
    bg: '#EFE9DF',
    accent: '#7C5A34',
    badge: 'NAGA',
  }),
  bambooShoot: makeItemArt({
    label: 'Bamboo Shoot Pickle',
    sublabel: 'FERMENTED',
    bg: '#ECFDF5',
    accent: '#15803D',
    badge: 'FRESH',
  }),
  blackRice: makeItemArt({
    label: 'Organic Black Rice',
    sublabel: 'LOCAL HARVEST',
    bg: '#F3EFEA',
    accent: '#44403C',
    badge: 'FARM',
  }),
  gingerCandy: makeItemArt({
    label: 'Naga Ginger Candy',
    sublabel: 'SMALL PACK',
    bg: '#FEF9E7',
    accent: '#9A6B16',
    badge: 'SPICY',
  }),
  cardamom: makeItemArt({
    label: 'Wild Cardamom',
    sublabel: 'WHOLE PODS',
    bg: '#EAF4EE',
    accent: '#166534',
    badge: 'HILL',
  }),
  sesameChutney: makeItemArt({
    label: 'Dry Sesame Mix',
    sublabel: 'ROASTED',
    bg: '#F5EFE6',
    accent: '#785A32',
    badge: 'TASTY',
  }),
};
