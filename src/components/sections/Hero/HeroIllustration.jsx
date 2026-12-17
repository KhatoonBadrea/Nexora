import { useEffect, useId, useRef, useState } from 'react';
import laptopImg from '../../../assets/laptop.webp';
import bookImg from '../../../assets/book.webp';
import codeImg from '../../../assets/code.webp';
import analyticsImg from '../../../assets/analytics.webp';
import reactImg from '../../../assets/react.webp';
import './HeroIllustration.css';

/* ---------- Solar system: the laptop is the sun, the orbs are planets ---------- */
const CENTER = { x: 415, y: 482 };
const TILT = -10;
const TAIL = 0.13; // comet tail length (fraction of one orbit)

// Inner planets are faster. phase = starting position (0 to 1).
const PLANETS = [
  { rx: 222, ry: 70, r: 7, tone: 'blue', dur: 7, phase: 0.1 },
  { rx: 259, ry: 90, r: 10, tone: 'cyan', dur: 8.5, phase: 0.62 },
  { rx: 296, ry: 110, r: 8, tone: 'royal', dur: 10, phase: 0.3 },
  { rx: 333, ry: 131, r: 12, tone: 'sky', dur: 11.5, phase: 0.86 },
  { rx: 368, ry: 152, r: 9, tone: 'cyan', dur: 13, phase: 0.42 },
];

const TONES = { blue: '#2563EB', cyan: '#2DBED7', royal: '#0043FE', sky: '#3896F0' };

// Starts on the right and sweeps through the front (lower) half first.
const orbitPath = ({ rx, ry }) =>
  `M ${CENTER.x + rx} ${CENTER.y} ` +
  `A ${rx} ${ry} 0 0 1 ${CENTER.x - rx} ${CENTER.y} ` +
  `A ${rx} ${ry} 0 0 1 ${CENTER.x + rx} ${CENTER.y}`;

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return reduced;
};

/* One transform per element: outer <g> = entrance, inner <g> = floating. */
const Floating = ({ enter, dy, tilt = 0, dur, delay = 0, children }) => (
  <g className="hi-enter" style={{ '--enter': `${enter}s` }}>
    <g
      className="hi-float"
      style={{ '--dy': `${dy}px`, '--tilt': `${tilt}deg`, '--dur': `${dur}s`, '--delay': `${delay}s` }}
    >
      {children}
    </g>
  </g>
);

/* Rendered twice: the back half goes behind the laptop, the front half over it. */
const OrbitLayer = ({ side, uid, reduced }) => (
  <g transform={`rotate(${TILT} ${CENTER.x} ${CENTER.y})`} clipPath={`url(#${uid}-${side})`}>
    {PLANETS.map((planet) => {
      const d = orbitPath(planet);
      const timing = {
        dur: `${planet.dur}s`,
        begin: `${-planet.phase * planet.dur}s`,
        repeatCount: 'indefinite',
      };
      const angle = planet.phase * 2 * Math.PI;
      const still = reduced
        ? `translate(${CENTER.x + planet.rx * Math.cos(angle)} ${CENTER.y + planet.ry * Math.sin(angle)})`
        : undefined;

      return (
        <g key={planet.rx}>
          <path d={d} className={`hi-ring hi-ring--${side}`} />

          {!reduced && (
            <path
              d={d}
              pathLength="1"
              className="hi-tail"
              stroke={TONES[planet.tone]}
              strokeWidth={planet.r * 0.7}
              strokeDasharray={`${TAIL} ${1 - TAIL}`}
            >
              <animate attributeName="stroke-dashoffset" from={TAIL} to={TAIL - 1} {...timing} />
            </path>
          )}

          <g transform={still}>
            <circle r={planet.r * 2.8} fill={`url(#${uid}-halo)`} className="hi-halo" />
            <circle r={planet.r} fill={`url(#${uid}-${planet.tone})`} />
            {!reduced && <animateMotion path={d} {...timing} />}
          </g>
        </g>
      );
    })}
  </g>
);

const GraduationCap = ({ uid }) => (
  <g transform="translate(210 110) scale(.25)">
    <path d="M76 430Q68 446 92 449L662 548Q674 551 686 543L1150 208Q1170 190 1152 180Z" fill="#1a3373" />
    <path d="M88 424L568 92Q588 80 612 86L1140 178Q1166 186 1146 200L682 530Q670 540 654 537L90 440Q70 436 88 424Z" fill={`url(#${uid}-capTop)`} />
    <path d="M90 422L568 92Q588 80 612 86L1148 180" fill="none" stroke="#5b7fd0" strokeWidth="9" strokeLinecap="round" />
    <path d="M388 418C430 330 620 268 780 272C840 274 878 288 888 304L956 494C975 560 840 632 670 650C560 662 462 652 434 612Z" fill={`url(#${uid}-capSide)`} />
    <path d="M388 418C430 330 620 268 780 272C840 274 878 288 888 304" fill="none" stroke="#08133c" strokeWidth="9" />
    <path d="M438 612C500 540 700 484 860 486C990 490 955 560 860 602C730 662 480 678 438 612Z" fill="#0d1f52" />
    <path d="M438 612C500 540 700 484 860 486C940 488 965 510 950 530" fill="none" stroke="#3f66b8" strokeWidth="7" strokeLinecap="round" />

    <g className="hi-tassel">
      <path d="M372 250C300 275 222 292 216 330L272 578" fill="none" stroke="#1f6fa6" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="372" cy="250" rx="22" ry="11" fill="#2b86b8" />
      <path d="M256 628C244 690 250 750 258 800Q310 824 374 786C352 724 326 660 302 626Z" fill="#48ccda" />
      <path d="M272 645Q266 720 278 800M290 645Q298 720 322 800M298 645Q325 715 354 790" fill="none" stroke="#2a9fba" strokeWidth="5" opacity=".6" />
      <rect x="246" y="578" width="60" height="56" rx="22" fill="#48ccda" transform="rotate(-10 276 606)" />
    </g>
  </g>
);

// [height, top y, rx, ry, thickness, variant]
const DISCS = [
  [692, 267, 44, 24, 'white'],
  [642, 234, 39, 34, 'cyan'],
  [580, 262, 47, 28, 'white'],
];

const Platform = ({ uid }) => (
  <g>
    <ellipse cx="388" cy="728" rx="310" ry="46" fill={`url(#${uid}-shadow)`} />
    {DISCS.map(([cy, rx, ry, h, variant]) => (
      <g key={cy}>
        <path
          d={`M${388 - rx} ${cy}V${cy + h}A${rx} ${ry} 0 0 0 ${388 + rx} ${cy + h}V${cy}Z`}
          fill={`url(#${uid}-${variant}Side)`}
        />
        <ellipse cx="388" cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-${variant}Top)`} className="hi-disc-edge" />
        <ellipse cx="390" cy={cy - 12} rx={rx - 34} ry={ry - 12} fill={`url(#${uid}-shadow)`} opacity=".6" />
      </g>
    ))}
    <ellipse cx="388" cy="580" rx="240" ry="41" className="hi-platform-glow" />
  </g>
);

const Gradient = ({ id, names, ...props }) => (
  <linearGradient id={id} {...props}>
    {names.map((color, i) => (
      <stop key={i} offset={i / (names.length - 1)} style={{ stopColor: color }} />
    ))}
  </linearGradient>
);

export default function HeroIllustration({ active = true, className = '', label }) {
  const uid = `hi${useId().replace(/:/g, '')}`;
  const reduced = useReducedMotion();
  const svgRef = useRef(null);

  // SMIL animations are not affected by CSS, so pause them here.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (active) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [active]);

  return (
    <div className={`hi-wrap ${className}`} dir="ltr">
      <svg
        ref={svgRef}
        className={`hi-svg${active ? '' : ' is-paused'}`}
        viewBox="20 95 780 695"
        role="img"
        aria-label={label ?? 'Laptop with a graduation cap, a book and orbiting learning icons'}
      >
        <defs>
          <clipPath id={`${uid}-back`}>
            <rect x="-100" y="-100" width="1000" height={CENTER.y + 100} />
          </clipPath>
          <clipPath id={`${uid}-front`}>
            <rect x="-100" y={CENTER.y} width="1000" height="500" />
          </clipPath>

          <radialGradient id={`${uid}-halo`}>
            <stop offset=".2" stopColor="#45CFF5" stopOpacity=".85" />
            <stop offset="1" stopColor="#45CFF5" stopOpacity="0" />
          </radialGradient>
          {Object.entries(TONES).map(([tone, color]) => (
            <radialGradient key={tone} id={`${uid}-${tone}`} cx=".33" cy=".3" r=".75">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".5" stopColor={color} />
              <stop offset="1" stopColor={color} />
            </radialGradient>
          ))}
          <radialGradient id={`${uid}-shadow`}>
            <stop offset="0" stopColor="#3A5CA8" stopOpacity=".45" />
            <stop offset="1" stopColor="#3A5CA8" stopOpacity="0" />
          </radialGradient>

          <Gradient id={`${uid}-whiteTop`} names={['var(--hi-top-1)', 'var(--hi-top-2)', 'var(--hi-top-3)']} />
          <Gradient id={`${uid}-whiteSide`} names={['var(--hi-side-1)', 'var(--hi-side-2)', 'var(--hi-side-3)']} />
          <Gradient id={`${uid}-cyanTop`} names={['#9FE6F5', '#6FD3EE', '#B9D8FB']} />
          <Gradient id={`${uid}-cyanSide`} names={['#74CDEC', '#3FC0E8', '#9AB8F0']} />
          <Gradient id={`${uid}-capTop`} names={['#27509C', '#102564', '#2F55A0']} x1="0" y1="1" x2="1" y2="0" />
          <Gradient id={`${uid}-capSide`} names={['#1B3A7E', '#0D1F57', '#132A66', '#4266B4', '#1D3A7C']} />
        </defs>

        {/* soft background arcs */}
        <circle cx="370" cy="440" r="330" className="hi-arc hi-arc--outer" />
        <circle cx="305" cy="480" r="280" className="hi-arc hi-arc--inner" />

        <g className="hi-enter" style={{ '--enter': '0s' }}>
          <Platform uid={uid} />
        </g>

        <g className="hi-enter" style={{ '--enter': '.5s' }}>
          <OrbitLayer side="back" uid={uid} reduced={reduced} />
        </g>

        <Floating enter={0.15} dy={-7} dur={7}>
          <image href={laptopImg} x="203" y="335" width="488" height="285" />
          <ellipse cx="364" cy="441" rx="38" ry="44" className="hi-play-pulse" />
          <ellipse cx="364" cy="441" rx="38" ry="44" className="hi-play-pulse hi-play-pulse--late" />
        </Floating>

        <g className="hi-enter" style={{ '--enter': '.5s' }}>
          <OrbitLayer side="front" uid={uid} reduced={reduced} />
        </g>

        <Floating enter={0.6} dy={-20} tilt={2.5} dur={5}>
          <GraduationCap uid={uid} />
        </Floating>
        <Floating enter={0.75} dy={-18} tilt={3} dur={5.8} delay={-2.1}>
          <image href={bookImg} x="515" y="234" width="222" height="156" />
        </Floating>
        <Floating enter={0.9} dy={-19} tilt={3.5} dur={4.6} delay={-1.3}>
          <image href={codeImg} x="104" y="246" width="112" height="91" />
        </Floating>
        <Floating enter={1.05} dy={-17} tilt={3} dur={5.4} delay={-3.4}>
          <image href={analyticsImg} x="50" y="398" width="138" height="128" />
        </Floating>
        <Floating enter={1.2} dy={-18} tilt={3.5} dur={5.1} delay={-0.7}>
          <image href={reactImg} x="589" y="450" width="111" height="111" />
        </Floating>
      </svg>
    </div>
  );
}
