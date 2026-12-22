"use client";

import { useLandingContent } from "../lib/content";
import { ui } from "../lib/ui";
export function CartScene() {
    const { copy: pageCopy } = useLandingContent();
    return (<svg className="cart-scene" role="img" aria-label={pageCopy.label_ilustrasi_gerobak_angkringan_di_bawah_cahaya_} preserveAspectRatio={ui.key_xmidymid_slice} viewBox="0 0 560 400" width="560" height="400">
      <defs>
        <linearGradient id="sky" x2={ui.key_0} y2={ui.key_1}>
          <stop stopColor={ui.key_29352f}/><stop offset={ui.key_1} stopColor={ui.key_997351}/>
        </linearGradient>
        <linearGradient id="sunset" x2={ui.key_0} y2={ui.key_1}>
          <stop stopColor={ui.key_ae5743}/><stop offset={ui.key_42} stopColor={ui.key_ffc27c}/>
        </linearGradient>
        <linearGradient id="cloth" x2={ui.key_0} y2={ui.key_1}>
          <stop stopColor={ui.key_db9960}/><stop offset={ui.key_1} stopColor={ui.key_a95738}/>
        </linearGradient>
        <radialGradient id="lamp">
          <stop stopColor={ui.key_ffdc8d} stopOpacity={ui.key_68}/><stop offset={ui.key_1} stopColor={ui.key_ffbd72} stopOpacity={ui.key_0}/>
        </radialGradient>
        <g id="palm" fill="#242b23">
          <path d="M0 0Q33-94 32-198Q39-121 13 0Z"/>
          <path d="M32-195q-34-61-90-4 37-22 56-10l3-6 1 7 17 7q-58-14-67 50 20-31 34-30l4-8 1 6 29-9q-46 19-26 68 2-33 18-46l2-10 3 4 16-17q23 15 36 54 5-38-23-53l16 3 3-6 2 7q23 4 44 38-7-53-57-51 24-18 70-1-46-39-82-4 9-28 37-42-39 5-47 48-11-40-51-45 28 8 51 48"/>
        </g>
        <g id="light">
          <circle r={ui.key_58} fill="url(#lamp)"/>
          <path d="M0-40V-4" stroke="#36281b" strokeWidth="2"/>
          <circle r={ui.key_5} cy={ui.key_3} fill="#fff0ae"/>
          <path d="M-13 1h26L4-6h-8" fill="#583828"/>
        </g>
        <g id="bench">
          <path d="M0 0h100v8H0zM6 8h8L9 49H1zm80 0h8l5 41h-8zM10 27h80v4H10" fill="#35251d"/>
          <path d="M0 0h100M9 9l-5 34m84-34 5 34" stroke="#c58750" strokeWidth="2"/>
        </g>
        <g id="spokes" stroke="#aa774c"><path d="M-38 0h76M0-38v76M-27-27l54 54m-54 0 54-54"/></g>
        <g id="jar">
          <rect width="15" height="22" rx={ui.key_3} fill="#e5ae66" stroke="#54321f" strokeWidth="2"/>
          <path d="M0 0h15" stroke="#402c20" strokeWidth="4"/>
          <path d="M4 4v12" stroke="#ffe1a4" strokeWidth="2"/>
        </g>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency={ui.key_64} numOctaves={ui.key_3} stitchTiles={ui.key_stitch}/></filter>
      </defs>
      <path fill="url(#sky)" d="M0 0h560v400H0z"/>
      <path className="cart-sunset" fill="url(#sunset)" opacity={ui.key_0} d="M0 0h560v400H0z"/>
      <circle className="cart-moon" cx={ui.key_384} cy={ui.key_92} r={ui.key_46} fill="#efcf94"/>
      <path className="cart-stars" fill="#e5cca4" d="M68 79h2v2h-2zm72-38h2v2h-2zm112 46h3v3h-3zm38-53h2v2h-2zm177 25h2v2h-2zm-263-5h1v2h-1zm129 0h1v2h-1zm-141 15h2v2h-2z"/>
      <path className="cart-clouds" fill="#e8be8c" opacity={ui.key_34} d="M288 104q32-10 66-4l62 4zm73 11q84-12 113 0zM59 91q78-10 118 0z"/>
      <path fill="#434431" d="M0 143q68 36 131 5t77-31q20-5 71 27l84 31 91-40 106 36v153H0"/>
      <path fill="#303628" d="M0 152q63 30 102 30t107 11q38 12 86-10l92-28q38-16 67 11l106 17v145H0"/>
      <g className="cart-palms">
        <use href="#palm" transform={ui.key_translate_15_305_scale_9}/>
        <use href="#palm" transform={ui.key_translate_95_304_scale_55_55}/>
        <use href="#palm" transform={ui.key_translate_545_316_scale_1_1_1_08}/>
        <use href="#palm" transform={ui.key_translate_475_320_scale_6_63}/>
      </g>
      <path fill="#1b211a" d="M0 250q18-44 45-20 31-50 63 2 39-24 64-10l212 29q26-68 63-25 27-34 65-6 16-37 48-32v212H0"/>
      <path fill="#553b28" d="M0 314q248-23 560-5v91H0"/>
      <ellipse cx={ui.key_289} cy={ui.key_339} rx={ui.key_257} ry={ui.key_53} fill="#765033"/>
      <path stroke="#c18a52" opacity={ui.key_55} d="M38 349h98m-42 14h79m107-3h107m-282-10h88m-32 1h143m-167 20h181m-31 9h66m-33-13h59m47-14h99m-62-25h87"/>
      <g className="cart-body">
        <ellipse cx={ui.key_283} cy={ui.key_343} rx={ui.key_194} ry={ui.key_11} fill="#34271e"/>
        <g fill="#38261a">
          <path d="M144 149h261v97H144z"/>
          <path fill="#87603b" d="M156 169h239v71H156z"/>
          <path d="M151 167h249v6H151zm0 38h249v4H151z"/>
          <use className="cart-lamp" href="#light" x={ui.key_204} y={ui.key_184}/><use className="cart-lamp" href="#light" x={ui.key_337} y={ui.key_184}/>
          <path d="M153 241h235v63H153zM164 295h10l-4 49h-9zm-57-52h328v10H107z"/>
          <path fill="#ae6940" d="M159 257h221v40H159z"/>
          <path stroke="#7e422a" strokeWidth="2" d="M161 267h219m-219 10h219m-219 10h219"/>
          <path d="M139 149h10v94h-10zm253 0h10v94h-10zm-129 10h9v81h-9z"/>
          <path stroke="#d69250" strokeWidth="2" d="M141 168v74m254-74v74m-129-74v69M106 243h330m-276 14h220"/>
          <path fill="url(#cloth)" d="M102 161l37-51h255l42 51z"/>
          <path fill="#ecc183" d="M113 161l34-51h25l-26 51zm65 0 19-51h27l-13 51zm67 0 4-51h30l4 51zm71 0-11-51h27l20 51zm66 0-25-51h26l34 51z"/>
          <path fill="#8b442b" d="M102 159h334v7l-334 2z"/>
          <path stroke="#422718" strokeWidth="5" d="M133 110h267"/>
          <use href="#jar" x={ui.key_160} y={ui.key_219}/><use href="#jar" x={ui.key_178} y={ui.key_219}/><use href="#jar" x={ui.key_196} y={ui.key_219}/>
          <path d="M222 242q-7-28 14-28t14 28m-24-31h20l-9-5zM250 225l9-6-9 16M282 240l15-18 15 18 16-16 17 16 14-19 16 19"/>
          <path fill="none" stroke="#f9cc84" strokeWidth="2" className="cart-steam" d="M236 201q-6-6 0-11t0-12"/>
          <path fill="none" stroke="#f9cc84" strokeWidth="2" d="M295 238l6-9m19 9 8-9m25 9 7-11"/>
          <circle cx={ui.key_335} cy={ui.key_303} r={ui.key_45} fill="#221d17"/>
          <circle cx={ui.key_335} cy={ui.key_303} r={ui.key_37} fill="#4b3425" stroke="#c88a53" strokeWidth="2"/>
          <g transform={ui.key_translate_335_303}>
            <g className="cart-wheel">
              <use href="#spokes"/><use href="#spokes" transform={ui.key_rotate_22_5}/>
              <circle r={ui.key_7} fill="#cb8452"/>
              <path d="M-25-33A41 41 0 0 1 19-36" stroke="#cc8d50" strokeWidth="3" fill="none"/>
            </g>
          </g>
        </g>
      </g>
      <g className="cart-benches">
        <use href="#bench" x={ui.key_61} y={ui.key_298}/><use href="#bench" x={ui.key_394} y={ui.key_296}/>
      </g>
      <path fill="#1d231c" d="M0 400v-73l27 42-3-32 21 39q12-23 50-31l-38 37 47-10-25 28zm560 0v-86l-21 42-8-42-9 55-37-31 21 41-73-10 49 31z"/>
      <g fill="#ffe19b" opacity={ui.key_88}>
        <circle className="firefly" cx={ui.key_52_2} cy={ui.key_180} r={ui.key_2}/>
        <circle className="firefly" cx={ui.key_436} cy={ui.key_254} r={ui.key_2_5}/>
        <circle className="firefly" cx={ui.key_99} cy={ui.key_221} r={ui.key_1_8}/>
        <circle className="firefly" cx={ui.key_497} cy={ui.key_192} r={ui.key_2}/>
        <circle className="firefly" cx={ui.key_68_2} cy={ui.key_281} r={ui.key_2_4}/>
      </g>
      <path filter={ui.key_url_grain} opacity={ui.key_105} d="M0 0h560v400H0z"/>
    </svg>);
}
