import type { MenuGroup } from "../lib/defaults";
import { LandingImage } from "../lib/image";

// Frame coordinates refer to the original 1024 × 1536 menu sheets.
export function MenuPhoto({ group }: { group: MenuGroup }) {
  const { sheet, x, y, width, height } = group;
  return (
    <span className="menu-photo" aria-hidden="true" style={{ aspectRatio: width / height }}>
      <LandingImage
        src={sheet}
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
