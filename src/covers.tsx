import type { CSSProperties, ReactNode } from "react";
import type { CoverArt, CoverProp, Lesson } from "./lesson";
import { Hamish } from "./Scene";

/**
 * Lesson covers: small, static, original illustrations in one shared language
 * (ink outlines, paper, the brand gold and the lesson's own accent colour).
 * Each lesson names its scene in its content file (`cover: { art, prop?, accent? }`).
 * Scenes never show an answer, a code, a hidden identity or a photo reveal.
 * All scenes share a 320×200 canvas; the important part sits in the centre so it survives cropping.
 */

const C = { a: "cv-a", s: "cv-s", i: "cv-i", p: "cv-p", g: "cv-g", d: "cv-d" } as const;

const Sparkle = ({ x, y, r = 6 }: { x: number; y: number; r?: number }) => (
  <path className={C.g} d={`M${x} ${y - r}L${x + r / 3} ${y - r / 3}L${x + r} ${y}L${x + r / 3} ${y + r / 3}L${x} ${y + r}L${x - r / 3} ${y + r / 3}L${x - r} ${y}L${x - r / 3} ${y - r / 3}Z`} />
);

/** Episode props, drawn inside the TV screen (screen centre ≈ 160,96). */
const PROPS: Record<CoverProp, ReactNode> = {
  bench: (
    <g>
      <rect className={C.a} x="112" y="74" width="96" height="12" rx="3" />
      <rect className={C.a} x="106" y="94" width="108" height="12" rx="3" />
      <path className="cv-line" d="M118 106v22M202 106v22M124 86v8M196 86v8" />
      <path className={C.g} d="M140 106v10a3 3 0 0 0 6 0v-10zM170 106v6a3 3 0 0 0 6 0v-6z" />
    </g>
  ),
  butterfly: (
    <g>
      <ellipse className={C.a} cx="138" cy="84" rx="22" ry="17" transform="rotate(-20 138 84)" />
      <ellipse className={C.a} cx="182" cy="84" rx="22" ry="17" transform="rotate(20 182 84)" />
      <ellipse className={C.g} cx="143" cy="110" rx="14" ry="11" transform="rotate(25 143 110)" />
      <ellipse className={C.g} cx="177" cy="110" rx="14" ry="11" transform="rotate(-25 177 110)" />
      <rect className={C.i} x="156" y="74" width="8" height="48" rx="4" />
      <path className="cv-line" d="M158 76q-6-12-12-14M162 76q6-12 12-14" />
    </g>
  ),
  tooth: (
    <g>
      <path className={`${C.p} cv-line`} d="M136 72q24-12 48 0q10 14 0 34l-6 24q-4 6-8-2l-4-16q-2-6-4 0l-4 16q-4 8-8 2l-6-24q-10-20-8-34z" />
      <Sparkle x={196} y={70} r={8} />
      <Sparkle x={124} y={118} r={5} />
    </g>
  ),
  ears: (
    <g>
      <ellipse className={`${C.a} cv-line`} cx="142" cy="74" rx="10" ry="28" transform="rotate(-12 142 74)" />
      <ellipse className={`${C.a} cv-line`} cx="178" cy="74" rx="10" ry="28" transform="rotate(12 178 74)" />
      <circle className={`${C.a} cv-line`} cx="160" cy="112" r="24" />
      <circle className={C.i} cx="151" cy="108" r="3" />
      <circle className={C.i} cx="169" cy="108" r="3" />
      <ellipse className={C.p} cx="160" cy="120" rx="8" ry="5" />
    </g>
  ),
  whistle: (
    <g>
      <path className={C.a} d="M120 96h40a18 18 0 1 1-6 26l-34-12z" />
      <circle className={C.p} cx="166" cy="110" r="7" />
      <path className="cv-line" d="M186 74v-14l14-4v14M206 88v-12l10-3v12" />
      <circle className={C.i} cx="183" cy="76" r="5" />
      <circle className={C.i} cx="203" cy="72" r="5" />
      <circle className={C.i} cx="203" cy="90" r="4" />
      <circle className={C.i} cx="213" cy="86" r="4" />
    </g>
  ),
  coaster: (
    <g>
      <path className="cv-line cv-wide" d="M104 124q20-60 46-10t44-40q12-10 22 20" fill="none" />
      <path className="cv-line" d="M112 104v24M130 92v36M150 114v14M172 98v30M196 80v48M214 98v30" />
      <rect className={C.a} x="186" y="62" width="22" height="12" rx="4" transform="rotate(-28 197 68)" />
      <circle className={C.g} cx="122" cy="68" r="8" />
    </g>
  ),
  spider: (
    <g>
      <path className="cv-line" d="M160 46v40" />
      <path className="cv-line" d="M150 98l-22-12-6-10M150 104l-26 0-8 8M152 110l-20 12-4 10M156 114l-10 18M170 98l22-12 6-10M170 104l26 0 8 8M168 110l20 12 4 10M164 114l10 18" fill="none" />
      <circle className={C.i} cx="160" cy="104" r="14" />
      <circle className={C.i} cx="160" cy="86" r="8" />
      <circle className={C.p} cx="157" cy="85" r="2" />
      <circle className={C.p} cx="163" cy="85" r="2" />
    </g>
  ),
  pancakes: (
    <g>
      <ellipse className={C.s} cx="160" cy="128" rx="46" ry="8" />
      <ellipse className={`${C.g} cv-line`} cx="160" cy="118" rx="36" ry="9" />
      <ellipse className={`${C.g} cv-line`} cx="160" cy="106" rx="34" ry="9" />
      <ellipse className={`${C.g} cv-line`} cx="160" cy="94" rx="32" ry="9" />
      <rect className={C.p} x="150" y="82" width="20" height="10" rx="2" />
      <path className={C.a} d="M140 96q-4 10 2 14q4-6-2-14zM176 96q4 8 0 12q-4-4 0-12z" />
    </g>
  ),
  puddle: (
    <g>
      <ellipse className={C.s} cx="160" cy="124" rx="56" ry="10" />
      <path className={C.p} d="M130 66a12 12 0 0 1 4-22a16 16 0 0 1 30 4a10 10 0 0 1 4 18z" />
      <path className="cv-line" d="M138 72l-3 6M150 72l-3 6M162 72l-3 6" />
      <path className={C.a} d="M130 88q0-4 4-4h12q4 0 4 4v20q10 0 12 8v4h-32z" />
      <path className={C.a} d="M172 92q0-4 4-4h12q4 0 4 4v18q10 0 12 6v4h-32z" />
      <path className="cv-line-p" d="M130 98h20M172 100h20" />
      <circle className={C.s} cx="114" cy="100" r="4" />
      <circle className={C.s} cx="210" cy="96" r="5" />
      <circle className={C.s} cx="104" cy="112" r="3" />
      <circle className={C.s} cx="218" cy="112" r="3" />
    </g>
  ),
  glasses: (
    <g>
      <circle className={`${C.p} cv-line cv-wide`} cx="138" cy="100" r="20" />
      <circle className={`${C.p} cv-line cv-wide`} cx="182" cy="100" r="20" />
      <path className="cv-line cv-wide" d="M156 96q4-6 8 0M118 96l-12-8M202 96l12-8" fill="none" />
      <text className={C.a} x="200" y="70" fontSize="30" fontWeight="800">?</text>
    </g>
  ),
  taxi: (
    <g>
      <path className={C.g} d="M110 112v-14q0-8 8-8h12l12-16h36l12 16h12q8 0 8 8v14z" />
      <path className={C.p} d="M146 78h12v12h-20zM164 78h12l8 12h-20z" />
      <rect className={C.i} x="146" y="64" width="28" height="9" rx="2" />
      <circle className={`${C.i}`} cx="132" cy="114" r="10" />
      <circle className={`${C.i}`} cx="188" cy="114" r="10" />
      <circle className={C.p} cx="132" cy="114" r="4" />
      <circle className={C.p} cx="188" cy="114" r="4" />
    </g>
  ),
  mic: (
    <g>
      <path className="cv-line cv-wide" d="M160 112v58M144 170h32" />
      <rect className={C.i} x="150" y="84" width="20" height="34" rx="10" />
      <circle className={C.g} cx="160" cy="80" r="14" />
    </g>
  ),
  guitar: (
    <g transform="rotate(-24 160 120)">
      <rect className={C.i} x="155" y="40" width="10" height="70" rx="2" />
      <rect className={C.i} x="151" y="32" width="18" height="14" rx="3" />
      <path className={C.g} d="M160 104q-30-6-30 20q0 26 30 22q30 4 30-22q0-26-30-20z" />
      <circle className={C.i} cx="160" cy="126" r="7" />
    </g>
  ),
  drums: (
    <g>
      <ellipse className={C.p} cx="160" cy="132" rx="30" ry="30" />
      <circle className={`${C.g}`} cx="160" cy="132" r="22" />
      <rect className={`${C.p} cv-line`} x="108" y="118" width="26" height="22" rx="4" />
      <rect className={`${C.p} cv-line`} x="186" y="118" width="26" height="22" rx="4" />
      <path className="cv-line cv-wide" d="M104 96h34M182 92h34M121 96v74M199 92v78" />
    </g>
  ),
};

const SCENES: Record<CoverArt, (p: CoverProp | undefined) => ReactNode> = {
  party: () => (
    <>
      <rect className={C.d} width="320" height="200" />
      <circle className={C.g} cx="58" cy="44" r="18" />
      <circle className={C.d} cx="66" cy="38" r="16" />
      <path className="cv-line-p" d="M0 18q160 40 320 0" fill="none" />
      {[24, 64, 104, 144, 184, 224, 264, 304].map((x, i) => (
        <path key={x} className={i % 2 ? C.g : C.a} d={`M${x - 10} ${22 + Math.round(Math.sin((x / 320) * Math.PI) * 18)}l10 18l10-18z`} />
      ))}
      <rect className={C.a} x="0" y="164" width="320" height="36" />
      <rect className={C.p} x="18" y="150" width="190" height="14" rx="4" />
      <rect className={C.a} x="44" y="118" width="54" height="32" rx="4" />
      <rect className={C.p} x="44" y="128" width="54" height="6" />
      <rect className={C.g} x="68" y="104" width="6" height="14" rx="2" />
      <path className={C.g} d="M71 94q6 6 0 10q-6-4 0-10z" />
      <circle className={C.g} cx="150" cy="134" r="16" />
      <path className="cv-line" d="M150 118v-6" />
      <path className={C.i} d="M144 132l4-4l4 4zM152 132l4-4l4 4zM144 140q6 4 12 0z" />
    </>
  ),
  stage: (prop) => (
    <>
      <rect className={C.d} width="320" height="200" />
      <path className="cv-beam" d="M40 0h26l78 170h-62zM254 0h26l-42 170h-62z" />
      <path className={C.a} d="M0 0h50q-6 90 6 170h-56zM320 0h-50q6 90-6 170h56z" />
      <rect className={C.i} x="0" y="170" width="320" height="30" />
      <rect className={C.a} x="0" y="166" width="320" height="6" />
      <rect className={C.i} x="58" y="124" width="40" height="46" rx="4" />
      <circle className={C.d} cx="78" cy="140" r="9" />
      <circle className={C.d} cx="78" cy="160" r="5" />
      <rect className={C.i} x="222" y="124" width="40" height="46" rx="4" />
      <circle className={C.d} cx="242" cy="140" r="9" />
      <circle className={C.d} cx="242" cy="160" r="5" />
      {PROPS[prop ?? "mic"]}
      <Sparkle x={124} y={40} r={5} />
      <Sparkle x={210} y={28} r={4} />
    </>
  ),
  forecast: () => (
    <>
      <rect className={C.i} x="58" y="20" width="204" height="138" rx="12" />
      <rect className={C.s} x="68" y="30" width="184" height="118" rx="6" />
      <path className={C.p} d="M96 140q-14-40 14-60q6-30 34-36q30 4 38 26q30 10 26 40q-4 22-24 30z" />
      <path className="cv-line-a" d="M78 64q50-24 100 0t70-8M74 100q60-20 110 4t64-10" fill="none" />
      <circle className={C.g} cx="122" cy="74" r="14" />
      <path className="cv-ray" d="M122 52v-8M122 104v-6M100 74h-8M152 74h-8M107 59l-5-5M137 89l5 5M137 59l5-5M107 89l-5 5" />
      <path className={C.p} d="M168 116a12 12 0 0 1 4-23a16 16 0 0 1 30 6a10 10 0 0 1 0 17z" />
      <path className="cv-line" d="M178 122l-4 8M190 122l-4 8M202 122l-4 8" />
      <rect className={C.a} x="210" y="36" width="34" height="14" rx="3" />
      <text className={C.p} x="215" y="47" fontSize="10" fontWeight="800" letterSpacing="1">LIVE</text>
      <rect className={C.i} x="120" y="158" width="80" height="8" />
      <rect className={C.a} x="70" y="166" width="180" height="20" rx="4" />
    </>
  ),
  climate: () => (
    <>
      <circle className={C.g} cx="272" cy="40" r="18" />
      <clipPath id="cv-globe">
        <circle cx="150" cy="104" r="78" />
      </clipPath>
      <g clipPath="url(#cv-globe)">
        <rect className={C.p} x="60" y="20" width="180" height="170" />
        <rect className={C.s} x="60" y="52" width="180" height="26" />
        <rect className={C.g} x="60" y="78" width="180" height="16" />
        <rect className={C.a} x="60" y="94" width="180" height="22" />
        <rect className={C.g} x="60" y="116" width="180" height="16" />
        <rect className={C.s} x="60" y="132" width="180" height="26" />
        <path className="cv-line-p" d="M150 20v170M110 26q-20 78 0 156M190 26q20 78 0 156" fill="none" />
      </g>
      <circle className="cv-line cv-wide" cx="150" cy="104" r="78" fill="none" />
      <rect className={`${C.p} cv-line`} x="262" y="88" width="16" height="74" rx="8" />
      <circle className={C.a} cx="270" cy="160" r="13" />
      <rect className={C.a} x="266" y="112" width="8" height="44" />
    </>
  ),
  vault: () => (
    <>
      <rect className={C.s} x="0" y="0" width="140" height="200" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} className={(r + c) % 3 ? C.a : C.g} cx={30 + c * 26} cy={62 + r * 28} r="10" />))}
      <circle className={C.i} cx="226" cy="100" r="70" />
      <circle className={C.d} cx="226" cy="100" r="56" />
      <circle className="cv-dial" cx="226" cy="100" r="40" fill="none" />
      <circle className={C.g} cx="226" cy="100" r="16" />
      <path className="cv-line-p cv-wide" d="M226 84v-30M240 108l26 15M212 108l-26 15" />
      <rect className={C.i} x="290" y="80" width="14" height="40" rx="4" />
    </>
  ),
  basket: () => (
    <>
      <path className="cv-shelf" d="M0 56h320M0 108h320" />
      {[20, 52, 84, 230, 262, 294].map((x, i) => (
        <rect key={x} className={i % 2 ? C.s : C.p} x={x} y={i < 3 ? 28 : 80} width="22" height="28" rx="3" />
      ))}
      <path className="cv-line cv-wide" d="M116 104q44-60 88 0" fill="none" />
      <circle className={C.a} cx="138" cy="102" r="16" />
      <rect className={`${C.p} cv-line`} x="152" y="70" width="18" height="38" rx="5" />
      <ellipse className={C.g} cx="186" cy="102" rx="22" ry="12" transform="rotate(-18 186 102)" />
      <path className={C.i} d="M96 106h128l-14 64h-100z" />
      <path className="cv-line-p" d="M110 124h100M114 144h92M140 106l-4 64M180 106l4 64" />
      <path className={C.g} d="M228 120h40l10 12l-10 12h-40z" />
      <circle className={C.i} cx="236" cy="132" r="3" />
      <path className="cv-line" d="M246 128h18M246 136h12" />
    </>
  ),
  trail: () => (
    <>
      <path className={C.s} d="M0 150q80-24 160 0t160 0v50h-320z" />
      <path className="cv-line cv-wide" d="M24 140h272" />
      {[24, 72, 120, 168, 216, 264].map((x) => (
        <path key={x} className="cv-line" d={`M${x} 132v16`} />
      ))}
      <path className="cv-hop" d="M24 128q24-36 48 0M72 128q24-36 48 0M120 128q24-36 48 0" fill="none" />
      <path className={C.a} d="M50 52q24-20 40 6q-24 18-40-6zM230 40q20-24 44-4q-20 24-44 4z" />
      <path className={C.g} d="M140 34q18-22 38 0q-18 20-38 0zM258 84q14-18 30 0q-14 16-30 0z" />
      <rect className={C.i} x="250" y="98" width="44" height="30" rx="4" />
      <path className={C.g} d="M250 104q22-22 44 0z" />
      <rect className={C.g} x="268" y="110" width="8" height="10" rx="2" />
    </>
  ),
  dice: () => (
    <>
      {[46, 82, 118, 154].map((x, i) => (
        <rect key={x} className={i === 3 ? C.a : C.s} x={x + 140} y={150 - i * 30} width="30" height={30 + i * 30} rx="3" />
      ))}
      <path className="cv-line" d="M294 52v-22" />
      <path className={C.g} d="M294 30l16 6l-16 6z" />
      <g transform="rotate(-12 88 98)">
        <rect className={`${C.p} cv-line cv-wide`} x="48" y="58" width="80" height="80" rx="14" />
        <circle className={C.i} cx="68" cy="78" r="7" />
        <circle className={C.i} cx="88" cy="98" r="7" />
        <circle className={C.i} cx="108" cy="118" r="7" />
      </g>
      <g transform="rotate(14 156 136)">
        <rect className={`${C.a} cv-line cv-wide`} x="128" y="108" width="56" height="56" rx="10" />
        <circle className={C.p} cx="144" cy="124" r="5" />
        <circle className={C.p} cx="168" cy="148" r="5" />
      </g>
    </>
  ),
  gavel: () => (
    <>
      <rect className={`${C.p} cv-line`} x="176" y="34" width="104" height="132" rx="6" />
      <path className="cv-line" d="M192 60h72M192 76h72M192 92h56M192 108h72M192 124h40" />
      <circle className="cv-stamp" cx="248" cy="138" r="18" fill="none" />
      <text className={C.a} x="241" y="146" fontSize="22" fontWeight="800">?</text>
      <rect className={C.i} x="34" y="150" width="120" height="16" rx="4" />
      <rect className={C.a} x="54" y="138" width="80" height="14" rx="4" />
      <g transform="rotate(-32 98 84)">
        <rect className={C.i} x="68" y="58" width="60" height="30" rx="6" />
        <rect className={C.g} x="68" y="58" width="10" height="30" rx="3" />
        <rect className={C.g} x="118" y="58" width="10" height="30" rx="3" />
        <rect className={C.i} x="94" y="88" width="8" height="70" rx="3" />
      </g>
    </>
  ),
  bulb: () => (
    <>
      <circle className={C.g} cx="160" cy="84" r="62" opacity=".35" />
      <path className={`${C.p} cv-line cv-wide`} d="M160 32a46 46 0 0 1 28 82q-6 6-6 16h-44q0-10-6-16a46 46 0 0 1 28-82z" />
      <path className="cv-line-a cv-wide" d="M148 128v-30l12 12l12-12v30" fill="none" />
      <rect className={C.i} x="138" y="132" width="44" height="10" rx="3" />
      <rect className={C.i} x="142" y="146" width="36" height="10" rx="3" />
      <path className="cv-ray" d="M160 14v-8M98 40l-8-6M222 40l8-6M86 92h-10M234 92h10" />
      <g className={C.a}>
        <circle cx="64" cy="146" r="22" />
        <circle cx="262" cy="150" r="16" />
      </g>
      <circle className={C.p} cx="64" cy="146" r="8" />
      <circle className={C.p} cx="262" cy="150" r="6" />
      <path className="cv-teeth" d="M64 118v-6M64 180v-6M36 146h-6M98 146h-6M262 128v-6M262 178v-6M240 150h-6M290 150h-6" />
    </>
  ),
  mind: () => (
    <>
      <path className={C.i} d="M96 186v-34q-30-20-30-60q0-62 74-66q72 0 82 56q2 14 14 30q4 8-8 10v16q0 12-14 12h-18v36z" />
      <path className={C.a} d="M112 84q-4-34 34-38q20-12 40 2q30 2 30 30q8 20-10 30q-6 20-30 16q-18 12-36 0q-30 2-28-40z" />
      <path className="cv-line-p" d="M138 60q8 14 0 26M162 52q-6 20 8 30M186 70q-10 14 2 30M130 100q14-6 22 6M168 110q4-14 20-14" fill="none" />
      <rect className={`${C.p} cv-line`} x="246" y="42" width="44" height="22" rx="4" />
      <rect className={C.a} x="250" y="46" width="12" height="14" rx="2" />
      <rect className={C.i} x="290" y="48" width="5" height="10" rx="1" />
      <Sparkle x={254} y={110} r={8} />
      <Sparkle x={42} y={44} r={6} />
    </>
  ),
  mug: () => (
    <>
      <rect className={C.s} x="0" y="164" width="320" height="36" />
      <path className="cv-steam" d="M128 52q-10-14 0-28M150 52q-10-14 0-28M172 52q-10-14 0-28" fill="none" />
      <path className={`${C.p} cv-line cv-wide`} d="M106 64h88v74q0 26-26 26h-36q-26 0-26-26z" />
      <path className="cv-line cv-wide" d="M194 84h12q18 0 18 20t-18 20h-12" fill="none" />
      <path className={C.a} d="M106 92h88v22h-88z" />
      <path className="cv-line" d="M224 100l26 34" />
      <path className={`${C.g} cv-line`} d="M240 128l30-10l16 30l-30 10z" />
      <circle className={C.p} cx="252" cy="130" r="4" />
      <path className={C.a} d="M150 136q-10-8-4-14q4-2 4 2q0-4 4-2q6 6-4 14z" />
    </>
  ),
  camera: () => (
    <>
      <g transform="rotate(-8 78 84)">
        <rect className={`${C.p} cv-line`} x="40" y="40" width="76" height="88" rx="3" />
        <rect className={C.s} x="48" y="48" width="60" height="56" />
        <text className={C.a} x="68" y="88" fontSize="30" fontWeight="800">?</text>
      </g>
      <rect className={C.g} x="66" y="30" width="26" height="10" rx="2" opacity=".85" />
      <rect className={C.i} x="128" y="74" width="150" height="92" rx="14" />
      <rect className={C.i} x="150" y="60" width="44" height="18" rx="4" />
      <circle className={C.p} cx="204" cy="120" r="34" />
      <circle className={C.a} cx="204" cy="120" r="24" />
      <circle className={C.d} cx="204" cy="120" r="12" />
      <circle className={C.p} cx="198" cy="114" r="4" />
      <rect className={C.g} x="250" y="84" width="16" height="10" rx="2" />
      <Sparkle x={290} y={50} r={12} />
    </>
  ),
  mirror: () => (
    <>
      <rect className={`${C.a}`} x="148" y="128" width="22" height="66" rx="8" transform="rotate(18 159 160)" />
      <ellipse className={C.a} cx="150" cy="86" rx="62" ry="72" />
      <ellipse className={C.p} cx="150" cy="86" rx="50" ry="60" />
      <circle className={C.s} cx="150" cy="86" r="38" />
      <path className="cv-line-a" d="M112 86h76M150 48v76M124 60q26 26 0 52M176 60q-26 26 0 52" fill="none" />
      <path className={C.p} d="M114 42q-12 20-8 40l6-2q-2-20 10-36z" opacity=".7" />
      <Sparkle x={240} y={52} r={12} />
      <Sparkle x={66} y={140} r={8} />
      <Sparkle x={262} y={130} r={6} />
    </>
  ),
  screen: (prop) => (
    <>
      <path className={C.s} d="M0 170q80-30 160-6t160-4v40h-320z" />
      <path className="cv-line cv-wide" d="M144 20l16 16l16-24" fill="none" />
      <rect className={C.i} x="74" y="34" width="172" height="128" rx="18" />
      <rect className={C.p} x="86" y="46" width="148" height="104" rx="10" />
      {prop && PROPS[prop]}
      <rect className={C.i} x="104" y="162" width="16" height="12" />
      <rect className={C.i} x="200" y="162" width="16" height="12" />
    </>
  ),
  night: () => (
    <>
      <rect className={C.d} width="320" height="200" />
      {[[30, 30], [92, 18], [150, 40], [208, 22], [280, 50], [250, 14], [60, 70], [120, 76]].map(([x, y]) => (
        <circle key={`${x}${y}`} className={C.p} cx={x} cy={y} r="2" />
      ))}
      <circle className={C.g} cx="268" cy="44" r="20" />
      <circle className={C.d} cx="278" cy="38" r="17" />
      <path className="cv-trail" d="M20 92q90-40 200-20" fill="none" />
      <path className={C.g} d="M222 64h24l-6 10h-20zM248 62l8-6" />
      <path className={C.a} d="M0 140l110-50l130 50v60h-240z" />
      <path className={C.p} d="M0 140l110-50l130 50l-8 4l-122-46l-110 50z" />
      <rect className={C.i} x="164" y="86" width="26" height="44" />
      <rect className={C.p} x="160" y="80" width="34" height="10" rx="2" />
      <rect className={C.g} x="96" y="150" width="28" height="28" rx="2" />
      <path className={C.i} d="M108 150h4v28h-4zM96 162h28v4h-28z" />
    </>
  ),
  jungle: () => (
    <>
      <path className={C.a} d="M-10 210q40-140 120-150q-50 60-60 150z" />
      <path className={C.s} d="M330 210q-40-150-130-160q60 70 66 160z" />
      <path className={C.a} d="M160 210q-20-90 40-130q-10 70 20 130z" opacity=".7" />
      <path className={C.s} d="M40 30q60-10 90 30q-60 10-90-30zM190 20q70-10 110 30q-70 10-110-30z" />
      <path className={C.g} d="M96 120q50-50 120-20q-60 40-120 20z" />
      <path className="cv-line" d="M100 120q60-14 112-20" fill="none" />
      <ellipse className={C.i} cx="150" cy="102" rx="9" ry="6" />
      <circle className={C.i} cx="164" cy="98" r="6" />
      <ellipse className={C.i} cx="134" cy="104" rx="11" ry="7" />
      <path className="cv-line" d="M146 106l-6 10M152 106l2 10M158 104l8 8M168 94l8-8M170 98l10-2" fill="none" />
    </>
  ),
  house: () => (
    <>
      <rect className={C.s} x="0" y="168" width="320" height="32" />
      <rect className={`${C.p} cv-line`} x="110" y="78" width="110" height="90" />
      <path className={C.a} d="M96 84l69-54l69 54z" />
      <rect className={C.i} x="152" y="122" width="26" height="46" rx="2" />
      <rect className={C.s} x="124" y="92" width="22" height="22" rx="2" />
      <rect className={C.s} x="184" y="92" width="22" height="22" rx="2" />
      {[0, 1, 2].map((k) => (
        <rect key={k} className={k === 1 ? C.g : C.a} x={234 + k * 4} y={140 - k * 14} width="70" height="14" rx="7" opacity={1 - k * 0.15} />
      ))}
      <path className="cv-line" d="M60 40v20" />
      <rect className={`${C.g} cv-line`} x="48" y="60" width="24" height="34" rx="4" />
      <circle className={C.i} cx="60" cy="70" r="4" />
    </>
  ),
  english: () => (
    <>
      <path className={`${C.p} cv-line cv-wide`} d="M60 60q50-14 100 6q50-20 100-6v100q-50-14-100 6q-50-20-100-6z" />
      <path className="cv-line" d="M160 66v100M78 84h64M78 100h56M78 116h64M178 84h64M178 100h52" />
      <path className={C.a} d="M196 20h88q10 0 10 10v34q0 10-10 10h-52l-18 14v-14h-18q-10 0-10-10v-34q0-10 10-10z" />
      <circle className={C.p} cx="216" cy="47" r="4" />
      <circle className={C.p} cx="236" cy="47" r="4" />
      <circle className={C.p} cx="256" cy="47" r="4" />
    </>
  ),
  maths: () => (
    <>
      <path className="cv-grid" d="M0 40h320M0 80h320M0 120h320M0 160h320M40 0v200M80 0v200M120 0v200M160 0v200M200 0v200M240 0v200M280 0v200" />
      <rect className={C.a} x="84" y="44" width="72" height="72" rx="10" />
      <path className="cv-line-p cv-wide" d="M120 62v36M102 80h36" />
      <rect className={C.g} x="164" y="84" width="72" height="72" rx="10" />
      <path className="cv-line cv-wide" d="M186 106l28 28M214 106l-28 28" />
    </>
  ),
};

/** Lesson colour for its cover: the explicit cover accent, then the lesson theme, then the subject. */
export const coverAccent = (l: Lesson) => l.cover?.accent ?? l.theme?.["--accent"] ?? (l.subject === "maths" ? "#b4562a" : "#2f6fb0");

/** Decorative: the lesson title is always the adjacent text, so the artwork is hidden from assistive tech. */
export function LessonCover({ lesson, className = "" }: { lesson: Lesson; className?: string }) {
  const art: CoverArt = lesson.cover?.art ?? lesson.subject;
  return (
    <div className={`cv cv-${art} ${className}`} style={{ "--cv-a-c": coverAccent(lesson) } as CSSProperties} aria-hidden="true">
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" width="320" height="200" focusable="false">
        {SCENES[art](lesson.cover?.prop)}
      </svg>
      {art === "party" && (
        <span className="cv-hamish">
          <Hamish small />
        </span>
      )}
    </div>
  );
}
