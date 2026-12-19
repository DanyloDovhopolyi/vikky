import type React from "react";

/*
 * Ink-sketch illustrations for "Що ми робимо", drawn for Vikky in the manner
 * of the reference site's line art: varied line weight, a little hatching,
 * no fills. Colour comes from `currentColor`.
 */

const S = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const main = { ...S, strokeWidth: 1.7 };
const thin = { ...S, strokeWidth: 0.9 };
const hatch = { ...S, strokeWidth: 0.7, opacity: 0.55 };

/** Hand-drawn wobble: a faint displacement so lines are not machine-straight. */
function Ink({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 132" aria-hidden="true">
      <defs>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </svg>
  );
}

/* Dress form shared by the first two drawings. */
const torso =
  "M66 28 C56 30 50 38 51 50 C52 60 58 66 58 74 C58 82 51 90 50 100 C60 104 100 104 110 100 C109 90 102 82 102 74 C102 66 108 60 109 50 C110 38 104 30 94 28";

function Form() {
  return (
    <>
      {/* knob and neck */}
      <circle cx="80" cy="9" r="3.2" {...thin} />
      <path d="M78 12 v3 h4 v-3" {...thin} />
      <path d="M71 15 h18 l-1 6 h-16 z" {...main} />
      <path d="M72 21 C70 25 68 27 66 28 M88 21 C90 25 92 27 94 28" {...main} />
      <path d={torso} {...main} />
      {/* princess seams */}
      <path d="M70 32 C66 46 70 60 68 74 C67 84 64 92 63 102" {...hatch} />
      <path d="M90 32 C94 46 90 60 92 74 C93 84 96 92 97 102" {...hatch} />
      {/* side shading */}
      <path d="M54 44 l4 -3 M53 50 l5 -3 M54 56 l4 -3 M104 82 l4 -3 M105 88 l4 -3 M106 94 l3 -2" {...hatch} />
      {/* stand */}
      <path d="M80 103 V124" {...main} />
      <path d="M77 103 h6" {...thin} />
      <path d="M62 127 C70 123 90 123 98 127" {...main} />
      <path d="M80 124 L66 128 M80 124 L94 128" {...thin} />
    </>
  );
}

export function TapeSketch() {
  const ticks = [64, 68, 72, 76, 80, 84, 88, 92, 96];
  return (
    <Ink id="ink-tape">
      <Form />
      {/* tape round the waist */}
      <path d="M57 69 C66 77 94 77 103 69" {...main} />
      <path d="M57 75 C66 83 94 83 103 75" {...main} />
      {ticks.map((x) => {
        const y = 69 + 7.6 * (1 - ((x - 80) / 23) ** 2);
        return <path key={x} d={`M${x} ${y.toFixed(1)} v2.6`} {...thin} />;
      })}
      {/* loose end falling to the right */}
      <path d="M103 69 C112 74 117 86 118 104 L124 104 C123 86 118 74 109 68" {...main} />
      <path d="M118.5 84 h3 M119.2 90 h3 M119.6 96 h3 M118.2 78 h2.6" {...thin} />
      <path d="M118 104 h6 v6 h-6 z" {...thin} />
      {/* pins in the bust */}
      <path d="M68 44 l9 6 M92 42 l-8 7" {...thin} />
      <circle cx="67" cy="43.3" r="1.8" {...thin} />
      <circle cx="93" cy="41.3" r="1.8" {...thin} />
    </Ink>
  );
}

export function LookSketch() {
  return (
    <Ink id="ink-look">
      <Form />
      {/* jacket over the form: lapels, sleeves, hem, flaps, button */}
      <path d="M66 28 L74 50 L80 64 M94 28 L86 50 L80 64" {...main} />
      <path d="M66 28 L70 40 L66 44 L74 50 M94 28 L90 40 L94 44 L86 50" {...thin} />
      <path d="M60 30 C48 34 46 52 46 70 C46 84 45 96 44 104" {...main} />
      <path d="M100 30 C112 34 114 52 114 70 C114 84 115 96 116 104" {...main} />
      <path d="M44 104 l7 1 M116 104 l-7 1" {...main} />
      <path d="M50 101 C58 108 74 108 80 104 C86 108 102 108 110 101" {...main} />
      <path d="M80 64 V104" {...thin} />
      <circle cx="82.5" cy="72" r="1.6" {...thin} />
      <path d="M60 84 h12 v4 M88 84 h12 v4" {...thin} />
      <path d="M48 60 l4 -2 M47 68 l5 -2 M47 76 l5 -2 M112 60 l-4 -2 M113 68 l-5 -2" {...hatch} />
      {/* scarf knotted at the neck */}
      <path d="M71 22 C76 27 84 27 89 22" {...main} />
      <path d="M86 25 C90 28 92 30 91 33 C88 31 86 30 84 28" {...main} />
      <path d="M90 32 C94 40 96 48 93 56 C91 50 89 44 87 38" {...main} />
      <path d="M89 36 l4 -2 M90 42 l4 -2 M90 48 l4 -2" {...hatch} />
    </Ink>
  );
}

export function NeedleSketch() {
  return (
    <Ink id="ink-needle">
      {/* spool standing on the right */}
      <ellipse cx="120" cy="38" rx="15" ry="4.5" {...main} />
      <path d="M105 38 v4 C105 44 135 44 135 42 v-4" {...thin} />
      <path d="M109 43 C108 60 108 76 109 92 M131 43 C132 60 132 76 131 92" {...main} />
      <path d="M105 92 v4 C105 102 135 102 135 96 v-4" {...main} />
      <path d="M105 92 C105 88 135 88 135 92" {...thin} />
      <path d="M110 50 C118 53 124 49 130 52 M110 57 C118 60 124 56 130 59 M110 64 C118 67 124 63 130 66 M110 71 C118 74 124 70 130 73 M110 78 C118 81 124 77 130 80 M110 85 C118 88 124 84 130 87" {...hatch} />
      {/* thread running off the spool to the needle's eye */}
      <path d="M109 56 C94 52 86 34 72 30 C62 27 56 34 50 30 C46 27 46 22 50 21" {...thin} />
      {/* needle standing upright */}
      <path d="M47 16 L60 76" {...S} strokeWidth={2.1} />
      <ellipse cx="48.4" cy="21.5" rx="1" ry="3.2" transform="rotate(-12 48.4 21.5)" {...thin} />
      {/* tailor's scissors lying open across the front */}
      <path d="M54 105 C68 101 84 98 98 97 C88 101 72 106 56 109" {...main} />
      <path d="M54 111 C68 115 84 119 98 122 C88 117 72 111 56 107" {...main} />
      <circle cx="55" cy="108" r="2" {...thin} />
      <path d="M62 105 l12 -2.5 M64 113 l12 2.5" {...hatch} />
      <circle cx="30" cy="99" r="9" {...main} />
      <circle cx="30" cy="99" r="5.5" {...thin} />
      <ellipse cx="28" cy="120" rx="12" ry="7.5" {...main} />
      <ellipse cx="28" cy="120" rx="8" ry="4.2" {...thin} />
      <path d="M38 101 C44 103 48 105 53 106 M39 116 C44 113 48 111 53 110" {...main} />
    </Ink>
  );
}

export function TagSketch() {
  return (
    <Ink id="ink-tag">
      {/* hanger */}
      <path d="M68 22 C68 14 80 12 82 19 C84 25 78 27 76 30 V34" {...main} />
      <path d="M76 34 L32 56 C29 58 30 61 33 61 H119 C122 61 123 58 120 56 L76 34" {...main} />
      {/* dress hanging from it */}
      <path d="M58 46 C56 52 60 60 62 66 C56 84 46 104 40 122 C64 128 90 128 114 122 C108 104 98 84 92 66 C94 60 98 52 96 46" {...main} />
      <path d="M62 66 C72 70 82 70 92 66" {...thin} />
      <path d="M58 46 C64 52 70 54 77 54 C84 54 90 52 96 46" {...thin} />
      <path d="M66 74 C62 92 58 108 56 124 M77 72 V125 M88 74 C92 92 96 108 98 124" {...hatch} />
      {/* price tag on a string */}
      <path d="M110 56 C118 62 122 70 124 78" {...thin} />
      <path d="M118 78 L136 74 L142 96 L124 100 Z" {...main} />
      <circle cx="124.5" cy="80" r="1.6" {...thin} />
      <text
        x="130"
        y="91.5"
        fontSize="9.5"
        fontFamily="inherit"
        fill="currentColor"
        stroke="none"
        textAnchor="middle"
        transform="rotate(-12 130 91.5)"
      >
        −5%
      </text>
    </Ink>
  );
}
