/**
 * Cenovnik kartice (PNG) za nove proizvode — GAGI MONT
 * ----------------------------------------------------
 * Pravi kartice 1080x1350 (Instagram 4:5) u bojama sajta. Iste slike stoje
 * na sajtu pored cenovnika i mogu direktno na Instagram / Facebook.
 *
 * Pokretanje:  node cenovnik-png.mjs
 *
 * Promena cene ili novi proizvod: izmeni niz KARTICE ispod pa pokreni
 * ponovo. Cene na sajtu su i kao tekst u index.html (sekcije #plise,
 * #paravani) — kad menjaš cenu, promeni je i tamo.
 */
import sharp from 'sharp';

const KARTICE = [
  {
    out: 'assets/images/plise-cenovnik.png',
    naslov: ['PLISE', 'ZAVESE'],
    podnaslov: { tekst: 'u više boja i dezena', y: 660, size: 38, opacity: 0.78, weight: 400 },
    cene: [
      ['BLACKOUT platno', 'potpuno zamračenje', '4.000'],
      ['HALFLIGHT platno', 'propušta meku svetlost', '3.300'],
    ],
    napomena: 'Najmanja obračunska mera: 1 m²',
  },
  {
    out: 'assets/images/paravani-cenovnik.png',
    naslov: ['PARAVANI'],
    podnaslov: { tekst: 'sa plisiranim platnom', y: 560, size: 58, opacity: 0.92, weight: 700 },
    cene: [
      ['BLACKOUT platno', 'potpuno zamračenje', '5.900'],
      ['HALFLIGHT platno', 'propušta meku svetlost', '5.300'],
    ],
    napomena: null,
  },
];

const W = 1080, H = 1350;
const INK = '#1E2226', INK2 = '#2A3035';
const ACC = '#BF5527', ACC2 = '#D9682F';
const F = 'Segoe UI, Arial, sans-serif';

// Diskretne vodoravne linije u pozadini — asocijacija na plisirano platno
let nabori = '';
for (let y = 0; y < H; y += 26) {
  nabori += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-opacity="${y % 52 === 0 ? 0.035 : 0.018}" stroke-width="1.5"/>`;
}

// Znak firme, isti kao u headeru sajta (viewBox 48x48)
const znak = (x, y, s) => `
  <g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="#fff">
    <rect x="2.6" y="2.6" width="42.8" height="42.8" rx="7" stroke-width="2.4"/>
    <circle cx="36.5" cy="13" r="3.2" fill="#fff" stroke="none"/>
    <path d="M9 25.5 14.5 17h19L38 25.5Z" fill="#fff" stroke="none"/>
    <path d="M9 25.5h29" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M12.5 25.5V37M34.5 25.5V37" stroke-width="2.6" stroke-linecap="round"/>
  </g>`;

const red = (y, naziv, opis, cena) => `
  <text x="90" y="${y}" font-family="${F}" font-size="46" font-weight="700" fill="#fff">${naziv}</text>
  <text x="90" y="${y + 46}" font-family="${F}" font-size="27" fill="#fff" fill-opacity="0.62">${opis}</text>
  <text x="990" y="${y + 4}" text-anchor="end" font-family="${F}" font-size="76" font-weight="800" fill="${ACC2}">${cena}</text>
  <text x="990" y="${y + 50}" text-anchor="end" font-family="${F}" font-size="27" font-weight="600" fill="#fff" fill-opacity="0.62">RSD po m²</text>`;

const linija = (y) => `<line x1="90" y1="${y}" x2="990" y2="${y}" stroke="#fff" stroke-opacity="0.16" stroke-width="2"/>`;

function karticaSvg(k) {
  const naslov = k.naslov.map((t, i) =>
    `<text x="84" y="${450 + i * 140}" font-family="${F}" font-size="150" font-weight="900" fill="#fff" letter-spacing="-4">${t}</text>`
  ).join('\n  ');
  const p = k.podnaslov;

  return `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${INK2}"/>
      <stop offset="1" stop-color="${INK}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  ${nabori}

  ${znak(90, 86, 1.25)}
  <text x="168" y="138" font-family="${F}" font-size="34" font-weight="800" fill="#fff" letter-spacing="1">GAGI MONT</text>

  <rect x="90" y="248" width="300" height="58" rx="29" fill="${ACC}"/>
  <text x="240" y="287" text-anchor="middle" font-family="${F}" font-size="26" font-weight="800" fill="#fff" letter-spacing="4">NOVO U PONUDI</text>

  ${naslov}
  <text x="90" y="${p.y}" font-family="${F}" font-size="${p.size}" font-weight="${p.weight}" fill="#fff" fill-opacity="${p.opacity}">${p.tekst}</text>

  ${linija(740)}
  ${red(820, ...k.cene[0])}
  ${linija(925)}
  ${red(1005, ...k.cene[1])}
  ${linija(1110)}
  ${k.napomena ? `<text x="90" y="1165" font-family="${F}" font-size="30" fill="#fff" fill-opacity="0.72">${k.napomena}</text>` : ''}

  <rect x="0" y="1222" width="${W}" height="128" fill="${ACC}"/>
  <text x="90" y="1300" font-family="${F}" font-size="42" font-weight="800" fill="#fff">065/55-22-684</text>
  <text x="990" y="1300" text-anchor="end" font-family="${F}" font-size="36" font-weight="600" fill="#fff">gagi-mont.rs</text>
</svg>`;
}

for (const k of KARTICE) {
  await sharp(Buffer.from(karticaSvg(k))).png({ compressionLevel: 9 }).toFile(k.out);
  console.log(k.out);
}
