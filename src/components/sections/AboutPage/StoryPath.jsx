/* Scattered pieces that gather into one path as the visitor scrolls. */
const PIECES = Array.from({ length: 22 }, (_, i) => {
  const t = i / 21;
  const x = 40 + t * 320;
  const y = 330 - t * 270 - Math.sin(t * Math.PI * 2) * 48;
  const slope = -270 - Math.cos(t * Math.PI * 2) * 2 * Math.PI * 48;
  return {
    x,
    y,
    angle: (Math.atan2(slope, 320) * 180) / Math.PI,
    // fixed pseudo-random scatter, identical on every render
    dx: ((i * 73) % 190) - 95,
    dy: ((i * 131) % 210) - 105,
    spin: ((i * 97) % 260) - 130,
  };
});

export default function StoryPath({ from, to }) {
  return (
    <figure className="nx-about-path" dir="ltr">
      <svg viewBox="0 0 400 390" aria-hidden="true">
        {PIECES.map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y})`}>
            <line
              x1="-6" x2="6" y1="0" y2="0"
              style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--from": `${p.spin}deg`, "--to": `${p.angle}deg` }}
            />
          </g>
        ))}
        <circle className="nx-about-path-goal" cx="360" cy="60" r="11" />
      </svg>
      <span className="nx-about-path-goal-label">{to}</span>
      <figcaption>
        <span>{from}</span>
      </figcaption>
    </figure>
  );
}