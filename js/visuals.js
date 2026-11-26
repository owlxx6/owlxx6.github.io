// Line illustrations for each featured project. They use currentColor for strokes
// and the project tint (passed as `t`) for accents, so they follow the theme.

const svg = (viewBox, body) =>
  `<svg viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

export const visuals = {
  // A source document with a highlighted passage, cited by the answer bubble.
  rag: (t) => svg('0 0 160 120', `
    <rect x="14" y="10" width="68" height="96" rx="8"/>
    <path d="M26 28h34M26 40h44M26 64h40M26 76h30M26 88h38" opacity=".45"/>
    <rect x="22" y="47" width="52" height="10" rx="3" fill="${t}" fill-opacity=".35" stroke="${t}"/>
    <path d="M76 52c20 0 18 22 34 22" stroke="${t}" stroke-dasharray="3 4"/>
    <rect x="106" y="56" width="44" height="38" rx="9"/>
    <path d="M115 69h24M115 79h16" opacity=".45"/>
    <circle cx="146" cy="58" r="8" fill="${t}" stroke="none"/>
    <path d="M143.5 58h5" stroke="#fff" stroke-width="2"/>`),

  // Medallion layers: bronze, silver, gold, stacked as isometric slabs.
  lakehouse: () => svg('0 0 140 120', `
    <path d="M70 76l50 14-50 14-50-14z" fill="#c08457" fill-opacity=".25" stroke="#c08457"/>
    <path d="M70 46l50 14-50 14-50-14z" fill="#aab3c0" fill-opacity=".22" stroke="#aab3c0"/>
    <path d="M70 16l50 14-50 14-50-14z" fill="#e0b54a" fill-opacity=".3" stroke="#e0b54a"/>
    <path d="M132 100V22" opacity=".45"/><path d="M127 27l5-5 5 5" opacity=".45"/>`),

  // Sensor degradation curve meeting the failure threshold; the bracket is the remaining life.
  mlops: (t) => svg('0 0 160 120', `
    <path d="M14 12v92h136" opacity=".4"/>
    <path d="M14 86h136" stroke-dasharray="4 5" opacity=".5"/>
    <path d="M18 30c14 1 22 4 32 3s14 6 24 9 14 2 22 12 16 12 22 20 10 9 14 12" stroke-width="2.2"/>
    <path d="M74 18v86" stroke="${t}" stroke-dasharray="3 4"/>
    <circle cx="74" cy="42" r="5" fill="${t}" stroke="none"/>
    <path d="M78 98h52" stroke="${t}"/><path d="M78 94v8M130 94v8" stroke="${t}"/>
    <circle cx="134" cy="86" r="4"/>`),

  // A coordinator agent linked to worker agents, one of them geolocated.
  osint: (t) => svg('0 0 140 120', `
    <path d="M70 60L28 30M70 60l42-30M70 60L24 84M70 60l46 26M70 60v40" opacity=".4"/>
    <circle cx="70" cy="60" r="12" fill="${t}" fill-opacity=".9" stroke="${t}"/>
    <circle cx="70" cy="60" r="20" stroke="${t}" opacity=".35"/>
    <circle cx="28" cy="30" r="7"/><circle cx="24" cy="84" r="7"/><circle cx="116" cy="86" r="7"/><circle cx="70" cy="104" r="6"/>
    <path d="M112 16a9 9 0 0 0-9 9c0 7 9 15 9 15s9-8 9-15a9 9 0 0 0-9-9z"/>
    <circle cx="112" cy="25" r="3"/>`),

  // A grid of candidate skills, a few of them curated into the kit.
  kits: (t) => {
    const cells = [];
    const picked = new Set([1, 6, 8, 10]);
    for (let i = 0; i < 12; i += 1) {
      const x = 18 + (i % 4) * 28;
      const y = 18 + Math.floor(i / 4) * 28;
      cells.push(picked.has(i)
        ? `<rect x="${x}" y="${y}" width="20" height="20" rx="5" fill="${t}" fill-opacity=".85" stroke="${t}"/>`
        : `<rect x="${x}" y="${y}" width="20" height="20" rx="5" opacity=".35"/>`);
    }
    return svg('0 0 140 104', `${cells.join('')}<path d="M${18 + 2 * 28 + 5} ${18 + 28 + 10}l4 4 7-8" stroke="#fff" stroke-width="2.2"/>`);
  },

  // Audio waveform with the highlight window the ranker picked.
  clipper: (t) => {
    const heights = [10, 18, 12, 24, 16, 9, 20, 30, 46, 58, 40, 26, 14, 22, 12, 18, 8, 14];
    const bars = heights.map((h, i) => {
      const x = 14 + i * 7;
      const inWindow = i >= 7 && i <= 11;
      return `<path d="M${x} ${60 - h / 2}v${h}" ${inWindow ? `stroke="${t}" stroke-width="3"` : 'opacity=".45" stroke-width="3"'}/>`;
    });
    return svg('0 0 150 120', `
      <rect x="58" y="22" width="40" height="76" rx="8" stroke="${t}" stroke-dasharray="3 4"/>
      ${bars.join('')}
      <path d="M78 104v8" stroke="${t}"/>`);
  },
};
