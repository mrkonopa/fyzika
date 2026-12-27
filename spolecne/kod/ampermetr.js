// Ručkový ampérmetr s nulou uprostřed. Kladný proud přitéká levou svorkou a vychýlí ručičku doprava.
import {
  Group, Mesh, MeshStandardMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry, CylinderGeometry, CanvasTexture, SRGBColorSpace,
} from 'three';

export const DORAZ = 10, UHEL_DILKU = 6; // konec stupnice v dílcích, stupňů na dílek
export const PRISTROJ = { sirka: 5.4, vyska: 5.1, celo: -2.1, dole: -1.4 }, SVORKA = { x: 2.32, y: 0.75 };
const OKNO_V = 2.35, RUCKA = { y: 1.42, delka: 1.62, oblouk: 1.5 };

export function ampermetr(rodic, pridej, barvy) {
  const latka = (color, dalsi = {}) => new MeshStandardMaterial({ color, roughness: 0.6, ...dalsi });
  const { sirka: S, vyska: V, celo: Z, dole } = PRISTROJ;
  const skrin = pridej(rodic, new BoxGeometry(S, V, 0.9), latka(barvy.pristroj, { roughness: 0.55 }));
  skrin.position.set(0, dole + V / 2, Z - 0.45);
  const PX = 220, SW = S - 0.4, SH = OKNO_V, obraz = document.createElement('canvas');
  obraz.width = SW * PX; obraz.height = SH * PX;
  const stupnice = new CanvasTexture(obraz); stupnice.colorSpace = SRGBColorSpace; stupnice.anisotropy = 8;
  const okno = new Mesh(new PlaneGeometry(SW, SH), new MeshBasicMaterial({ map: stupnice, toneMapped: false }));
  const OKNO_Y = dole + V - 0.18 - SH / 2; okno.position.set(0, OKNO_Y, Z + 0.006); rodic.add(okno);
  function prekresli() {
    const c = obraz.getContext('2d'), kx = obraz.width / 2, ky = (OKNO_Y + SH / 2 - RUCKA.y) * PX, r = RUCKA.oblouk * PX;
    c.fillStyle = '#fff'; c.fillRect(0, 0, obraz.width, obraz.height);
    c.strokeStyle = c.fillStyle = barvy.inkoust; c.lineCap = 'butt'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 0.03 * PX; c.beginPath(); c.arc(kx, ky, r, (-90 - DORAZ * UHEL_DILKU) * Math.PI / 180, (-90 + DORAZ * UHEL_DILKU) * Math.PI / 180); c.stroke();
    for (let i = -DORAZ; i <= DORAZ; i++) {
      const f = (i * UHEL_DILKU * Math.PI) / 180, velky = i % 5 === 0, a = r - (velky ? 0.2 : 0.11) * PX;
      c.lineWidth = (velky ? 0.035 : 0.02) * PX;
      c.beginPath(); c.moveTo(kx + a * Math.sin(f), ky - a * Math.cos(f)); c.lineTo(kx + r * Math.sin(f), ky - r * Math.cos(f)); c.stroke();
      if (velky) { c.font = `600 ${0.36 * PX}px Lexend, sans-serif`; c.fillText(Math.abs(i), kx + (r + 0.27 * PX) * Math.sin(f), ky - (r + 0.27 * PX) * Math.cos(f)); }
    }
    c.font = `700 ${0.42 * PX}px Lexend, sans-serif`; c.fillText('A', obraz.width - 0.45 * PX, obraz.height - 0.42 * PX);
    c.lineWidth = 0.03 * PX; c.beginPath(); c.arc(obraz.width - 0.45 * PX, obraz.height - 0.44 * PX, 0.32 * PX, 0, 7); c.stroke();
    stupnice.needsUpdate = true;
  }
  prekresli();
  const rucka = new Group(); rucka.position.set(0, RUCKA.y, Z + 0.07); rodic.add(rucka);
  const jehla = new Mesh(new BoxGeometry(0.06, RUCKA.delka, 0.02), new MeshBasicMaterial({ color: barvy.rucka, toneMapped: false })); jehla.position.y = RUCKA.delka / 2; rucka.add(jehla);
  const cep = pridej(rucka, new CylinderGeometry(0.13, 0.13, 0.08, 32), latka(barvy.pristroj)); cep.rotation.x = Math.PI / 2;
  const kov = latka(0xc9ced3, { roughness: 0.3, metalness: 0.8 });
  for (const s of [-1, 1]) { const m = pridej(rodic, new CylinderGeometry(0.14, 0.14, 0.3, 24), kov); m.rotation.x = Math.PI / 2; m.position.set(s * SVORKA.x, SVORKA.y, Z + 0.1); }
  return {
    prekresli,
    ukaz(dilky) { rucka.rotation.z = (-Math.max(-DORAZ - 0.6, Math.min(DORAZ + 0.6, dilky)) * UHEL_DILKU * Math.PI) / 180; },
    uhel: () => -rucka.rotation.z,
  };
}
