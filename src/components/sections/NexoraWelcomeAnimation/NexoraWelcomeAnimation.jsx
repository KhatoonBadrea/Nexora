import { useEffect, useId, useRef } from 'react';
import { HAND, PARTS, TAGLINE } from './nexoraGeometry';
import './NexoraWelcomeAnimation.css';

/* Timeline in seconds. Change the pacing here. */
const T = {
  form: [0.5, 1.45],  // letters -> hand
  wave: [1.3, 2.9],   // two waves; starts while the fingers are still settling
  back: [2.8, 3.75],  // hand -> letters
};
const STAGGER = 0.035;         // delay between consecutive letters
const SOFTEN = 4;              // neighbours averaged to round shapes mid-morph
const WRIST = '368 242';       // rotation pivot of the wave
const ARC = [26, -14, -22, -20, -18, -14]; // vertical bend of each letter's flight path

/* Survives remounts (e.g. route changes); resets on a full page reload. */
let hasPlayed = false;

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10); // smootherstep
const mix = (a, b, t) => a + (b - a) * t;
const toPath = (pts) => `M${pts.join(' ')}Z`; // pairs after M are implicit line-tos

/** Path of one letter at progress p (0 = glyph, 1 = hand part). */
function morph(part, p, index) {
  if (p <= 0) return part.exact; // pixel-exact logo at rest

  const bend = Math.sin(Math.PI * p) * ARC[index];
  const raw = part.from.map((v, i) => mix(v, part.to[i], p) + (i % 2 ? bend : 0));

  // Blend towards a neighbour average mid-flight, so no jagged in-between corners.
  const soft = Math.sin(Math.PI * p);
  const len = raw.length;
  const outline = raw.map((v, i) => {
    let sum = 0;
    for (let k = -SOFTEN; k <= SOFTEN; k += 1) sum += raw[(i + 2 * k + len) % len];
    return mix(v, sum / (2 * SOFTEN + 1), soft).toFixed(1);
  });

  // Letter counters (e, o, a) close into their own centre as the finger forms.
  const open = 1 - clamp(p * 1.8);
  const holes = open === 0 ? [] : part.holes.map((hole) => {
    const n = hole.length / 2;
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < hole.length; i += 2) {
      cx += hole[i] / n;
      cy += hole[i + 1] / n;
    }
    const dx = (mix(mean(part.from, 0), mean(part.to, 0), p) - mean(part.from, 0));
    const dy = (mix(mean(part.from, 1), mean(part.to, 1), p) - mean(part.from, 1)) + bend;
    return toPath(hole.map((v, i) =>
      (i % 2 ? cy + (v - cy) * open + dy : cx + (v - cx) * open + dx).toFixed(1),
    ));
  });

  return toPath(outline) + holes.join('');
}

function mean(points, axis) {
  let sum = 0;
  for (let i = axis; i < points.length; i += 2) sum += points[i];
  return sum / (points.length / 2);
}

export default function NexoraWelcomeAnimation({ className = '', onComplete }) {
  const uid = useId().replace(/:/g, '');
  const handRef = useRef(null);
  const tagRef = useRef(null);
  const letterRefs = useRef([]);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let start = null;

    const render = (time) => {
      const progress = PARTS.map((part, i) => {
        const delay = i * STAGGER;
        const span = (phase) => phase[1] - phase[0] - STAGGER * (PARTS.length - 1);
        const p =
          ease(clamp((time - T.form[0] - delay) / span(T.form))) -
          ease(clamp((time - T.back[0] - delay) / span(T.back)));
        return p;
      });

      // Once fully formed, draw one continuous outline: no joints between parts.
      const formed = progress.every((p) => p > 0.995);
      PARTS.forEach((part, i) => {
        const d = formed ? (i === 0 ? HAND : '') : morph(part, progress[i], i);
        letterRefs.current[i].setAttribute('d', d);
      });

      // Two full sine cycles = two waves, fading in and out with no hard start.
      const w = clamp((time - T.wave[0]) / (T.wave[1] - T.wave[0]));
      const envelope = Math.sqrt(Math.sin(Math.PI * w));
      const angle = 12 * Math.sin(4 * Math.PI * w) * envelope;
      handRef.current.setAttribute('transform', `rotate(${angle.toFixed(2)} ${WRIST})`);

      const hidden =
        clamp((time - T.form[0]) / 0.3) - clamp((time - (T.back[1] - 0.3)) / 0.3);
      tagRef.current.style.opacity = 1 - hidden;
    };

    const finish = () => {
      cancelAnimationFrame(frame);
      render(T.back[1]);
      hasPlayed = true;
      onCompleteRef.current?.();
    };

    const tick = (now) => {
      start ??= now;
      const time = (now - start) / 1000;
      if (time >= T.back[1]) return finish();
      render(time);
      frame = requestAnimationFrame(tick);
    };

    const onMotionChange = () => motion.matches && finish();

    if (hasPlayed || motion.matches) finish();
    else frame = requestAnimationFrame(tick);

    motion.addEventListener('change', onMotionChange);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div className={`nxw w-full max-w-3xl mx-auto ${className}`}>
      <svg
        className="nxw__svg"
        viewBox="0 0 820 260"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Nexora. Learn beyond limits"
      >
        <defs>
        <linearGradient id={`${uid}-capTopGrad`} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0055FF" />
        <stop offset="45%" stopColor="#0A2A66" />
        <stop offset="100%" stopColor="#051B47" />
        </linearGradient>
        <linearGradient id={`${uid}-capBaseGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0B66FF" />
        <stop offset="50%" stopColor="#062259" />
        <stop offset="100%" stopColor="#031438" />
        </linearGradient>
        <linearGradient id={`${uid}-nLeftGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#38B6FF" />
        <stop offset="40%" stopColor="#0066FF" />
        <stop offset="100%" stopColor="#0044CC" />
        </linearGradient>
        <linearGradient id={`${uid}-nDiagGrad`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4CC9FF" />
        <stop offset="30%" stopColor="#007BFF" />
        <stop offset="75%" stopColor="#0052E0" />
        <stop offset="100%" stopColor="#0035A8" />
        </linearGradient>
        <linearGradient id={`${uid}-nRightGrad`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#041E54" />
        <stop offset="45%" stopColor="#005CE6" />
        <stop offset="85%" stopColor="#29A3FF" />
        <stop offset="100%" stopColor="#0066FF" />
        </linearGradient>
        <clipPath id={`${uid}-nIconClip`}>
        <path d="M 62 126 C 62 104, 78 90, 98 90 C 110 90, 120 96, 128 106 L 176 168 L 176 92 C 176 78, 186 68, 200 68 L 204 68 C 216 68, 224 76, 224 88 L 224 196 C 224 216, 208 232, 188 232 C 176 232, 166 226, 158 216 L 110 152 L 110 212 C 110 224, 100 232, 88 232 L 82 232 C 70 232, 62 224, 62 212 Z" />
        </clipPath>
        </defs>

        <g>
        <path d="M 102 68 L 102 92 C 102 92, 134 106, 148 110 C 170 100, 194 86, 194 86 L 194 64 Z" fill={`url(#${uid}-capBaseGrad)`} />
        <path d="M 102 68 L 148 86 L 175 74 L 148 60 Z" fill="#1E88FF" opacity="0.45" />
        <polygon points="148,18 228,48 148,78 68,48" fill={`url(#${uid}-capTopGrad)`} />
        <path d="M 148 48 L 76 56 L 76 94" fill="none" stroke="#0066FF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="76" cy="96" r="4.5" fill="#0066FF" />
        <path d="M 76 98 L 70 116 L 82 116 Z" fill="#0066FF" />
        <g clipPath={`url(#${uid}-nIconClip)`}>
        <rect x="60" y="88" width="52" height="146" fill={`url(#${uid}-nLeftGrad)`} />
        <rect x="174" y="66" width="52" height="168" fill={`url(#${uid}-nRightGrad)`} />
        <path d="M 60 118 C 65 92, 102 82, 126 106 L 222 204 C 232 218, 212 242, 182 234 L 154 214 L 62 126 Z" fill={`url(#${uid}-nDiagGrad)`} />
        <path d="M 64 114 C 74 92, 104 90, 122 110 L 146 138 L 96 146 Z" fill="#66D9FF" opacity="0.45" />
        </g>
        </g>

        <g ref={handRef}>
          {PARTS.map((part, i) => (
            <path
              key={part.id}
              ref={(node) => (letterRefs.current[i] = node)}
              className="nxw__letter"
              d={part.exact}
            />
          ))}
        </g>

        <path ref={tagRef} className="nxw__tagline" d={TAGLINE} />
      </svg>
    </div>
  );
}