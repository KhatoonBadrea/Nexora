import { useEffect, useState } from 'react';
import './HeroIllustration.css';

/* ---------- geometry helpers (perspective quads: TL, TR, BR, BL) ---------- */
const bil = (q, u, v) => {
  const tx = q[0][0] + (q[1][0] - q[0][0]) * u, ty = q[0][1] + (q[1][1] - q[0][1]) * u;
  const bx = q[3][0] + (q[2][0] - q[3][0]) * u, by = q[3][1] + (q[2][1] - q[3][1]) * u;
  return [tx + (bx - tx) * v, ty + (by - ty) * v];
};
const sub = (q, u0, u1, v0, v1) => [bil(q, u0, v0), bil(q, u1, v0), bil(q, u1, v1), bil(q, u0, v1)];
const pts = (q) => q.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');

const SCREEN = [[150, 238], [356, 262], [356, 384], [146, 366]]; // bottom edge = hinge
const BASE = [[146, 366], [356, 384], [452, 440], [92, 420]];   // back edge = hinge
const INNER = sub(SCREEN, 0.045, 0.955, 0.055, 0.935);

const KEY_ROWS = 4, KEY_COLS = 11;
const KEYS = Array.from({ length: KEY_ROWS }, (_, r) =>
  Array.from({ length: KEY_COLS }, (_, c) => {
    const u0 = 0.08 + (c / KEY_COLS) * 0.84, v0 = 0.1 + r * 0.115;
    return pts(sub(BASE, u0, u0 + 0.84 / KEY_COLS - 0.012, v0, v0 + 0.085));
  })
).flat();

/* ---------- orbit definitions (real paths; particles follow them) ---------- */
const ORBITS = [
  { id: 'a', d: 'M 40 408 A 222 58 0 1 1 484 408 A 222 58 0 1 1 40 408', rot: -6, delay: 1.3, pulse: 7, parts: [[9, 0], [9, -4.5]] },
  { id: 'b', d: 'M 70 372 A 190 74 0 1 1 450 372 A 190 74 0 1 1 70 372', rot: 14, delay: 1.6, pulse: 9, parts: [[12, -3]] },
  { id: 'c', d: 'M 96 440 A 168 34 0 1 1 432 440 A 168 34 0 1 1 96 440', rot: 0, delay: 1.9, pulse: 6, parts: [[7, -2]] },
];

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
};

/* Layering per object (never two transforms on one element):
   <g transform=attr position> → <g .hi-enter> (opacity/translate) → <g .hi-float> (translate/rotate) */
const Obj = ({ x = 0, y = 0, enter = 0, dy = -6, r = 0, dur = 6, fd = 0, className = '', children }) => (
  <g transform={`translate(${x} ${y})`} className={className}>
    <g className="hi-enter" style={{ '--d': `${enter}s` }}>
      <g className="hi-float" style={{ '--dy': `${dy}px`, '--r0': `${-r}deg`, '--r1': `${r}deg`, '--dur': `${dur}s`, '--fd': `${enter + fd}s` }}>
        {children}
      </g>
    </g>
  </g>
);

const IconTile = ({ children }) => (
  <g transform="rotate(-6)">
    <rect x="-20" y="-14" width="58" height="58" rx="15" className="hi-tile-shadow" />
    <rect x="-26" y="-22" width="56" height="58" rx="15" className="hi-tile-side" />
    <rect x="-28" y="-28" width="56" height="56" rx="15" className="hi-tile" />
    <path d="M -28 -12 Q -28 -28 -12 -28 L 12 -28 Q 28 -28 28 -12 L 28 -6 Q 0 -14 -28 -6 Z" className="hi-tile-gloss" />
    {children}
  </g>
);

export default function HeroIllustration({ active = true, className = '' }) {
  const reduced = useReducedMotion();
  const playC = bil(INNER, 0.5, 0.44);

  return (
    <div className={`hi-wrap ${className}`} dir="ltr">
      <svg
        className={`hi-svg${active ? ' is-on' : ''}`}
        viewBox="0 0 520 560"
        role="img"
        aria-label="Laptop with graduation cap, open book and learning icons"
      >
        <defs>
          <linearGradient id="hi-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1B4FD6" /><stop offset="1" stopColor="#0B2A63" />
          </linearGradient>
          <linearGradient id="hi-lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1A2F5E" /><stop offset="1" stopColor="#0A1A3D" />
          </linearGradient>
          <linearGradient id="hi-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E3EBFA" /><stop offset="1" stopColor="#A9BBE3" />
          </linearGradient>
          <linearGradient id="hi-cap" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1B3A78" /><stop offset="1" stopColor="#0B1F49" />
          </linearGradient>
          <linearGradient id="hi-gloss" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="hi-front"><rect x="0" y="446" width="520" height="120" /></clipPath>
          <radialGradient id="hi-glow">
            <stop offset="0" stopColor="#85CED1" stopOpacity=".55" /><stop offset="1" stopColor="#85CED1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hi-orbit" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#85CED1" stopOpacity=".15" /><stop offset=".5" stopColor="#85CED1" stopOpacity=".9" /><stop offset="1" stopColor="#85CED1" stopOpacity=".15" />
          </linearGradient>
        </defs>

        {/* soft backdrop disc */}
        <ellipse cx="260" cy="270" rx="235" ry="250" className="hi-backdrop" />

        {/* platform */}
        <g className="hi-enter" style={{ '--d': '0s' }}>
          <ellipse cx="260" cy="446" rx="232" ry="62" className="hi-glow-ring" fill="url(#hi-glow)" />
          <ellipse cx="260" cy="478" rx="186" ry="44" className="hi-plat-3" />
          <ellipse cx="260" cy="466" rx="186" ry="44" className="hi-plat-2" />
          <ellipse cx="260" cy="452" rx="200" ry="46" className="hi-plat-1" />
          <ellipse cx="260" cy="446" rx="168" ry="36" className="hi-plat-inner" />
          <ellipse cx="260" cy="444" rx="150" ry="30" className="hi-plat-ring" />
        </g>

        {/* orbits: progressive draw, travelling light pulse, path-bound particles */}
        {ORBITS.map((o) => (
          <g key={o.id} transform={`rotate(${o.rot} 260 400)`}>
            <path d={o.d} pathLength="1" className="hi-orbit hi-orbit-glow" style={{ '--d': `${o.delay}s` }} />
            <path id={`hi-orb-${o.id}`} d={o.d} pathLength="1" className="hi-orbit" style={{ '--d': `${o.delay}s` }} />
            {!reduced && (
              <path d={o.d} pathLength="1" className="hi-pulse" style={{ '--dur': `${o.pulse}s`, '--d': `${o.delay + 1.2}s` }} />
            )}
            {!reduced && o.parts.map(([dur, begin], i) => (
              <g key={i} className="hi-particle" style={{ '--d': `${o.delay + 1.2}s` }}>
                <circle r="7" className="hi-halo" />
                <circle r="3" className="hi-dot" />
                <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" rotate="0">
                  <mpath href={`#hi-orb-${o.id}`} />
                </animateMotion>
              </g>
            ))}
          </g>
        ))}

        {/* laptop */}
        <Obj enter={0.2} dy={-3} dur={8} className="hi-laptop">
          <ellipse cx="270" cy="452" rx="190" ry="20" className="hi-shadow" />
          {/* chassis thickness */}
          <polygon points={pts([BASE[3], BASE[2], [BASE[2][0], BASE[2][1] + 11], [BASE[3][0], BASE[3][1] + 11]])} className="hi-base-edge" />
          <polygon points={pts([BASE[3], [BASE[3][0] + 6, BASE[3][1] + 11], [BASE[3][0], BASE[3][1] + 11]])} className="hi-base-edge" />
          <polygon points={pts(BASE)} fill="url(#hi-base)" />
          <polygon points={pts(sub(BASE, 0.04, 0.96, 0.05, 0.62))} className="hi-deck" />
          {KEYS.map((k, i) => <polygon key={i} points={k} className="hi-key" />)}
          <polygon points={pts(sub(BASE, 0.38, 0.62, 0.7, 0.93))} className="hi-trackpad" />
          <polyline points={pts([BASE[3], BASE[2]])} className="hi-edge-hi" />
          {/* lid back (thickness) + lid */}
          <polygon points={pts([[SCREEN[0][0] - 5, SCREEN[0][1] - 5], [SCREEN[1][0] + 5, SCREEN[1][1] - 5], [SCREEN[2][0] + 5, SCREEN[2][1]], [SCREEN[3][0] - 5, SCREEN[3][1]]])} className="hi-lid-back" />
          <polygon points={pts(SCREEN)} fill="url(#hi-lid)" className="hi-lid" />
          <polygon points={pts(INNER)} fill="url(#hi-screen)" />
          <polygon points={pts([bil(INNER, 0, 0), bil(INNER, 0.62, 0), bil(INNER, 0.2, 1), bil(INNER, 0, 1)])} fill="url(#hi-gloss)" />
          <polygon points={pts(sub(INNER, 0.07, 0.93, 0.07, 0.15))} className="hi-ui-bar" />
          <polygon points={pts(sub(INNER, 0.1, 0.9, 0.8, 0.84))} className="hi-ui-track" />
          <polygon points={pts(sub(INNER, 0.1, 0.52, 0.8, 0.84))} className="hi-ui-fill" />
          <circle cx={bil(INNER, 0.52, 0.82)[0]} cy={bil(INNER, 0.52, 0.82)[1]} r="4" className="hi-ui-knob" />
          <ellipse cx={playC[0]} cy={playC[1]} rx="32" ry="32" className="hi-play-pulse" />
          <circle cx={playC[0]} cy={playC[1]} r="25" className="hi-play" />
          <path d={`M ${playC[0] - 7} ${playC[1] - 11} L ${playC[0] + 12} ${playC[1]} L ${playC[0] - 7} ${playC[1] + 11} Z`} fill="#fff" />
          <line x1={BASE[0][0]} y1={BASE[0][1]} x2={BASE[1][0]} y2={BASE[1][1]} className="hi-hinge" />
        </Obj>

        {/* front half of the lower ring passes in front of the laptop base */}
        <g clipPath="url(#hi-front)">
          <path d={ORBITS[2].d} pathLength="1" className="hi-orbit hi-orbit-front" style={{ '--d': '1.9s' }} />
        </g>

        {/* graduation cap */}
        <Obj x={214} y={146} enter={0.7} dy={-7} r={1.2} dur={6.5} fd={0.3}>
          <g transform="scale(1.22)">
            <path d="M -38 14 L -38 40 Q 0 60 38 40 L 38 14 Z" fill="url(#hi-cap)" />
            <path d="M -38 14 L -38 40 Q -20 50 0 52 L 0 22 Z" fill="#000" opacity=".18" />
            <path d="M -76 3 L 0 33 L 76 3 L 76 15 L 0 45 L -76 15 Z" className="hi-cap-side" />
            <path d="M -78 0 L 0 -28 L 78 0 L 0 28 Z" fill="url(#hi-cap)" />
            <path d="M -78 0 L 0 -28 L 78 0" className="hi-cap-rim" />
            <path d="M -78 0 L 0 28 L 78 0" className="hi-cap-rim2" />
            <circle cx="0" cy="0" r="5" className="hi-cap-btn" />
            <path d="M 0 0 Q 44 8 50 40" className="hi-tassel-cord" />
            <path d="M 46 38 L 54 38 L 56 66 L 44 66 Z" className="hi-tassel" />
            <circle cx="50" cy="38" r="4.5" className="hi-tassel" />
          </g>
        </Obj>

        {/* open book */}
        <Obj x={388} y={132} enter={0.9} dy={-6} r={1.6} dur={7.2} fd={0.8}>
          <g transform="rotate(-11) scale(1.06)">
            <path d="M -88 24 Q -44 4 0 28 Q 44 4 88 24 L 88 76 Q 44 56 0 80 Q -44 56 -88 76 Z" className="hi-book-cover" />
            <path d="M -84 17 Q -42 -3 0 21 L 0 70 Q -42 48 -84 66 Z" className="hi-page-under" />
            <path d="M 84 17 Q 42 -3 0 21 L 0 70 Q 42 48 84 66 Z" className="hi-page-under" />
            <path d="M -82 11 Q -41 -9 0 15 L 0 64 Q -41 42 -82 60 Z" className="hi-page" />
            <path d="M 82 11 Q 41 -9 0 15 L 0 64 Q 41 42 82 60 Z" className="hi-page hi-page-r" />
            <path d="M 0 15 L 0 64" className="hi-spine" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} className="hi-lines">
                <path d={`M -70 ${20 + i * 8} Q -38 ${8 + i * 8} -9 ${26 + i * 8}`} />
                <path d={`M 9 ${26 + i * 8} Q 38 ${8 + i * 8} 70 ${20 + i * 8}`} />
              </g>
            ))}
          </g>
        </Obj>

        {/* floating icon tiles */}
        <Obj x={78} y={196} enter={1.05} dy={-7} dur={5.6} fd={0.2}>
          <IconTile>
            <path d="M -8 -8 L -16 0 L -8 8 M 8 -8 L 16 0 L 8 8 M 3 -12 L -3 12" className="hi-stroke" />
          </IconTile>
        </Obj>
        <Obj x={52} y={318} enter={1.2} dy={-6} dur={6.4} fd={1.1}>
          <IconTile>
            <rect x="-14" y="2" width="7" height="12" rx="2" className="hi-fill" />
            <rect x="-3" y="-6" width="7" height="20" rx="2" className="hi-fill" />
            <rect x="8" y="-14" width="7" height="28" rx="2" className="hi-fill" />
          </IconTile>
        </Obj>
        <Obj x={446} y={306} enter={1.35} dy={-6} dur={5.9} fd={0.6}>
          <IconTile>
            <g className="hi-stroke" transform="scale(.9)">
              <ellipse rx="16" ry="6.5" /><ellipse rx="16" ry="6.5" transform="rotate(60)" /><ellipse rx="16" ry="6.5" transform="rotate(120)" />
              <circle r="2.6" className="hi-fill" />
            </g>
          </IconTile>
        </Obj>

        {/* spheres */}
        {[[116, 268, 5, '#0043FE', 6.5], [402, 92, 9, '#85CED1', 7.5], [470, 206, 6, '#85CED1', 5.8], [458, 408, 6, '#0043FE', 6.9], [304, 486, 11, '#0043FE', 7.7], [140, 470, 7, '#85CED1', 6.1]].map(([x, y, r, c, dur], i) => (
          <Obj key={i} x={x} y={y} enter={1.5 + i * 0.08} dy={-4} dur={dur} fd={i * 0.5}>
            <circle r={r} fill={c} className="hi-sphere" />
            <circle r={r * 0.32} cx={-r * 0.3} cy={-r * 0.32} fill="#fff" opacity=".55" />
          </Obj>
        ))}
      </svg>
    </div>
  );
}