import { LandingImage } from "../lib/image";

// Visible photo areas in the original 1024 × 1536 menu sheets, excluding the printed text.
const frames: Record<string, [sheet: string, x: number, y: number, width: number, height: number]> = {
  "Seduh Classic": ["kopi", 46, 199, 293, 242],
  "Manual Brew": ["kopi", 65, 545, 254, 300],
  "Base Espresso": ["kopi", 57, 995, 263, 417],
  "Coffee Latte": ["latte-lokal", 688, 240, 325, 549],
  "Extra Latte": ["latte-teh", 67, 489, 900, 375],
  "Tea": ["latte-teh", 690, 902, 296, 502],
  "Lokal Menu": ["latte-lokal", 31, 905, 295, 542],
  "Makanan": ["makanan", 9, 830, 1007, 695],
  "Makanan Ringan": ["camilan", 6, 856, 1010, 647],
};

export function MenuPhoto({ label }: { label: string }) {
  const frame = frames[label];
  if (!frame) return null;
  const [sheet, x, y, width, height] = frame;
  return (
    <span className="menu-photo" aria-hidden="true" style={{ aspectRatio: width / height }}>
      <LandingImage
        src={`/assets/menu/${sheet}.png`}
        alt=""
        unoptimized={false}
        sizes="828px"
        width={1024}
        height={1536}
        style={{ width: `${102400 / width}%`, left: `${-100 * x / width}%`, top: `${-100 * y / height}%` }}
      />
    </span>
  );
}
