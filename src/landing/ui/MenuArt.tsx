"use client";

import { ui } from "../lib/ui";
import type { MenuCategory } from "../lib/defaults";
const steam = <path d="M38 34c7-7-6-9 1-17m10 15c9-9-8-12 2-23m9 25c7-7-5-9 1-16"/>;
const illustrations = {
    coffee: (<>
      {steam}
      <path d="M29 71C4 73 3 82 33 85c25 3 51-2 50-8 0-3-6-5-18-6M12 79q4 11 35 11t35-11"/>
      <path d="M22 46q3 34 23 34t23-34M68 49c21-6 17 18-5 19m5-14c12-4 9 8-3 9M27 54q2 13 9 19m-5-18 3 9"/>
      <ellipse cx={ui.key_45} cy={ui.key_46} rx={ui.key_23} ry={ui.key_6}/>
      <path d="M26 49q19-8 38 0M40 48l5-1"/>
    </>),
    drinks: (<>
      <path d="M37 41 27 13l-11-2 1-4 14 3 11 30M61 35l10-21 9-2M64 38l9-20 7-2"/>
      <path d="M32 31q-18 2-3 7 21 6 45-1 12-5-5-6m-30 0q11-2 23 0M23 35l8 48c1 7 39 7 40 0l8-48M31 79q20 6 40 0"/>
      <path d="M26 48q12 6 24 1t26 0M30 57l3 17m1-14 1 8m25-3 7-3-3-8-7 3zM39 51l-4-7 9-3 3 6M43 72l9 3 3-9-9-3zM24 89q26 5 54 0"/>
    </>),
    food: (<>
      {steam}
      <path d="M14 55c1 11 11 23 25 26v5q12 5 24 0v-5q20-6 25-26M38 81q13 3 26 0M22 63l9 11m-4-10 11 14m-5-13 10 13m-4-12 7 9"/>
      <path d="M70 46c28 4 25 17-19 17S1 50 28 46m7-1q10-2 29 0m1 6 18-25q6-6 8 0L71 52M19 57q1-7 12-5c3-11 18-7 17 3 5-6 17-6 19 1 9-3 14-1 15 1"/>
      <path d="M32 57q6-9 12 1m7-1 5-2m-2-16 6 1M18 87q34 10 65 0"/>
    </>),
};
export function MenuArt({ category }: {
    category: MenuCategory;
}) {
    return (<svg className="menu-art" aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap={ui.key_round} strokeLinejoin={ui.key_round}>
      {illustrations[category]}
    </svg>);
}
