import { Coffee, GlassWater, Soup } from "lucide-react";
import type { MenuCategory } from "../content/site";

const icons = { coffee: Coffee, drinks: GlassWater, food: Soup };

export function MenuArt({ category }: { category: MenuCategory }) {
  const Icon = icons[category];
  return (
    <div className="menu-art" aria-hidden="true">
      <Icon size={88} strokeWidth={1} />
      <span>Kopi Cemeng</span>
    </div>
  );
}
