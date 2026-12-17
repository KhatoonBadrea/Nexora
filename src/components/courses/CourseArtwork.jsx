import { useId } from "react";

function LaravelArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-lv-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF7A72" />
          <stop offset="100%" stopColor="#F05252" />
        </linearGradient>
        <linearGradient id={`${uid}-lv-left`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E64646" />
          <stop offset="100%" stopColor="#B92535" />
        </linearGradient>
        <linearGradient id={`${uid}-lv-right`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF6862" />
          <stop offset="100%" stopColor="#D63442" />
        </linearGradient>
        <linearGradient id={`${uid}-lv-base`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B82434" />
          <stop offset="100%" stopColor="#8E1826" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="112" cy="133" rx="62" ry="9" fill="#102A56" fillOpacity=".12" />

      {/* Back-left Laravel cube */}
      <polygon points="78,28 110,46.5 78,65 46,46.5" fill={`url(#${uid}-lv-top)`} />
      <polygon points="46,46.5 78,65 78,102 46,83.5" fill={`url(#${uid}-lv-left)`} />
      <polygon points="78,65 110,46.5 110,83.5 78,102" fill={`url(#${uid}-lv-right)`} />
      <polyline points="46,46.5 78,65 110,46.5" stroke="#FFEAE7" strokeOpacity=".75" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Front-right Laravel cube */}
      <polygon points="138,44 170,62.5 138,81 106,62.5" fill={`url(#${uid}-lv-top)`} />
      <polygon points="106,62.5 138,81 138,118 106,99.5" fill={`url(#${uid}-lv-left)`} />
      <polygon points="138,81 170,62.5 170,99.5 138,118" fill={`url(#${uid}-lv-right)`} />
      <polyline points="106,62.5 138,81 170,62.5" stroke="#FFEAE7" strokeOpacity=".75" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Connecting lower bridge/base */}
      <polygon points="78,102 106,86 138,104.5 110,120.5" fill={`url(#${uid}-lv-base)`} />
      <polygon points="78,102 110,120.5 110,127.5 78,109" fill="#9A1D2C" />
      <polygon points="110,120.5 138,104.5 138,111.5 110,127.5" fill="#7D1522" />

      {/* Precision accent cubelet */}
      <polygon points="161,25 173,32 161,39 149,32" fill="#FF867E" fillOpacity=".85" />
      <polygon points="149,32 161,39 161,53 149,46" fill="#D93846" />
      <polygon points="161,39 173,32 173,46 161,53" fill="#B62535" />
    </svg>
  );
}

function PhpArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-php-badge`} x1="30" y1="35" x2="190" y2="125" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9499D4" />
          <stop offset="55%" stopColor="#777BB3" />
          <stop offset="100%" stopColor="#565A93" />
        </linearGradient>
        <linearGradient id={`${uid}-php-inner`} x1="45" y1="45" x2="175" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A6ABDF" stopOpacity=".45" />
          <stop offset="100%" stopColor="#494D82" stopOpacity=".25" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="133" rx="68" ry="8.5" fill="#102A56" fillOpacity=".12" />

      {/* Layered 2.5D PHP oval emblem */}
      <ellipse cx="110" cy="84" rx="80" ry="44" fill="#474B80" fillOpacity=".35" />
      <ellipse cx="110" cy="78" rx="78" ry="42" fill={`url(#${uid}-php-badge)`} />
      <ellipse
        cx="110"
        cy="78"
        rx="71"
        ry="35"
        fill={`url(#${uid}-php-inner)`}
        stroke="#DCE0FF"
        strokeOpacity=".35"
        strokeWidth="1.2"
      />

      {/* Elephant trunk & ear accent silhouette integrated cleanly */}
      <path
        d="M158 72c10 0 18 5 20 13 2 7-2 15-10 17-5 1-8-2-7-6 1-3 4-4 6-3 3 1 5-1 5-4 0-5-5-8-14-8"
        stroke="#ECEEFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      <text
        x="108"
        y="90"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="38"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="-1.5"
      >
        php
      </text>
    </svg>
  );
}

function NodeArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-nd-body`} x1="55" y1="22" x2="165" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6BB86D" />
          <stop offset="55%" stopColor="#438B56" />
          <stop offset="100%" stopColor="#2B633C" />
        </linearGradient>
        <linearGradient id={`${uid}-nd-facet`} x1="110" y1="28" x2="110" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#85CC84" stopOpacity=".35" />
          <stop offset="100%" stopColor="#1F4B2D" stopOpacity=".25" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="136" rx="54" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Outer & inner 2.5D hexagon */}
      <polygon points="110,20 164,51 164,109 110,140 56,109 56,51" fill="#2A5E39" fillOpacity=".28" />
      <polygon
        points="110,25 159,53.5 159,106.5 110,135 61,106.5 61,53.5"
        fill={`url(#${uid}-nd-body)`}
        stroke="#DDF7DE"
        strokeOpacity=".4"
        strokeWidth="1.5"
      />
      <polygon points="110,33 151,57 151,103 110,127 69,103 69,57" fill={`url(#${uid}-nd-facet)`} />

      {/* Clean JS monogram inside the hexagon */}
      <path
        d="M96 63h5.5v22c0 6.2-3.6 9.8-9.5 9.8-3 0-5.5-.8-7.4-2.1l2.4-4.8c1.2.9 2.7 1.5 4.4 1.5 2.5 0 4-1.5 4-4.2V63Zm17.5 31.8c-3.5 0-6.7-1-9.1-2.7l2.4-4.8c2 1.4 4.4 2.1 6.8 2.1 2.8 0 4.4-1.1 4.4-2.8 0-4.9-12.8-2.1-12.8-10.7 0-4.9 4-8.4 10.2-8.4 3 0 5.9.8 8 2.1l-2.3 4.8c-1.9-1.1-3.9-1.7-5.8-1.7-2.6 0-4.1 1.1-4.1 2.7 0 5 12.8 2.3 12.8 10.8 0 4.9-4 8.4-10.3 8.4Z"
        fill="#F4FFF1"
      />

      {/* Node connection pins */}
      <circle cx="110" cy="44" r="3" fill="#CFF5D0" />
      <circle cx="110" cy="116" r="3" fill="#CFF5D0" />
    </svg>
  );
}

function PythonArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-py-blue`} x1="45" y1="22" x2="155" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5294D6" />
          <stop offset="100%" stopColor="#2B629B" />
        </linearGradient>
        <linearGradient id={`${uid}-py-yellow`} x1="70" y1="68" x2="176" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="100%" stopColor="#E5B62B" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="136" rx="60" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Proportioned Python blue mark */}
      <path
        d="M107 22c-28 0-39 7.5-39 25.5v17.5h45v9H52c-16 0-24 10.5-24 25.5 0 15.5 9.5 24.5 25 24.5h18v-20.5c0-15.5 11-26.5 26.5-26.5h35.5c14.5 0 25-10 25-24.5V47.5c0-17.5-12-25.5-35-25.5h-19Z"
        fill={`url(#${uid}-py-blue)`}
      />

      {/* Proportioned Python yellow mark */}
      <path
        d="M113 138c28 0 39-7.5 39-25.5V95h-45v-9h61c16 0 24-10.5 24-25.5 0-15.5-9.5-24.5-25-24.5h-18v20.5c0 15.5-11 26.5-26.5 26.5H91.5c-14.5 0-25 10-25 24.5v16.5c0 17.5 12 25.5 35 25.5h11.5Z"
        fill={`url(#${uid}-py-yellow)`}
      />

      {/* Subtle bevel highlight & eyes */}
      <path d="M72 48c0-13 9-19.5 32-19.5" stroke="#9EC9F5" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      <path d="M148 112c0 13-9 19.5-32 19.5" stroke="#FFF3B8" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
      <circle cx="91" cy="42" r="4.5" fill="#F8FBFF" />
      <circle cx="129" cy="118" r="4.5" fill="#FFFDF4" />
    </svg>
  );
}

function AiArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-ai-core`} x1="74" y1="44" x2="146" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4F32B8" />
        </linearGradient>
        <linearGradient id={`${uid}-ai-frame`} x1="62" y1="34" x2="158" y2="126" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDD6FE" stopOpacity=".85" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity=".35" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="54" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Neural circuit pins & nodes */}
      <g stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" opacity=".7">
        <path d="M84 34V22m26 12V22m26 12V22" />
        <path d="M84 138v-12m26 12v-12m26 12v-12" />
        <path d="M62 55H48m14 25H48m14 25H48" />
        <path d="M172 55h-14m14 25h-14m14 25h-14" />
      </g>
      <circle cx="48" cy="55" r="3.5" fill="#8B5CF6" />
      <circle cx="172" cy="80" r="3.5" fill="#85CED1" />
      <circle cx="172" cy="105" r="3.5" fill="#8B5CF6" />

      {/* 2.5D Chip housing */}
      <rect x="64" y="37" width="92" height="90" rx="22" fill="#4C2DB0" fillOpacity=".22" />
      <rect
        x="64"
        y="34"
        width="92"
        height="90"
        rx="22"
        fill="#F8F7FF"
        stroke={`url(#${uid}-ai-frame)`}
        strokeWidth="2"
      />
      <rect x="76" y="46" width="68" height="66" rx="16" fill={`url(#${uid}-ai-core)`} />

      {/* Neural sparkle & interconnected nodes */}
      <path
        d="M110 56l4.8 14.2L129 75l-14.2 4.8L110 94l-4.8-14.2L90 75l14.2-4.8L110 56Z"
        fill="#FFFFFF"
      />
      <circle cx="91" cy="97" r="3.5" fill="#85CED1" />
      <circle cx="129" cy="97" r="3.5" fill="#C4B5FD" />
      <line x1="94" y1="95" x2="105" y2="83" stroke="#85CED1" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="126" y1="95" x2="115" y2="83" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function AnalyticsArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-an-bar1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id={`${uid}-an-bar2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="68" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Layered dashboard card */}
      <rect x="40" y="29" width="140" height="102" rx="16" fill="#0F766E" fillOpacity=".18" />
      <rect
        x="46"
        y="25"
        width="128"
        height="100"
        rx="14"
        fill="#F9FFFE"
        stroke="#0F9F8F"
        strokeOpacity=".45"
        strokeWidth="1.8"
      />

      {/* Subtle grid lines */}
      <line x1="60" y1="54" x2="160" y2="54" stroke="#E2F1EE" strokeWidth="1.2" />
      <line x1="60" y1="76" x2="160" y2="76" stroke="#E2F1EE" strokeWidth="1.2" />
      <line x1="60" y1="98" x2="160" y2="98" stroke="#CBE5E0" strokeWidth="1.5" />

      {/* Analytical bars */}
      <rect x="65" y="78" width="14" height="20" rx="3.5" fill={`url(#${uid}-an-bar1)`} />
      <rect x="89" y="64" width="14" height="34" rx="3.5" fill={`url(#${uid}-an-bar1)`} />
      <rect x="113" y="71" width="14" height="27" rx="3.5" fill="#5CC6B8" />
      <rect x="137" y="51" width="14" height="47" rx="3.5" fill={`url(#${uid}-an-bar2)`} />

      {/* Trend line & point */}
      <polyline
        points="72,62 96,49 120,56 144,39"
        stroke="#102A56"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="144" cy="39" r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.6" />
      <rect x="64" y="107" width="38" height="4" rx="2" fill="#99D5CD" />
      <rect x="110" y="107" width="22" height="4" rx="2" fill="#D5ECE8" />
    </svg>
  );
}

function CybersecurityArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-sec-outer`} x1="60" y1="20" x2="160" y2="138" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E4B73" />
          <stop offset="100%" stopColor="#102A56" />
        </linearGradient>
        <linearGradient id={`${uid}-sec-inner`} x1="76" y1="34" x2="144" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2B6796" />
          <stop offset="100%" stopColor="#16385C" />
        </linearGradient>
        <linearGradient id={`${uid}-sec-lock`} x1="90" y1="68" x2="130" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5CA6B" />
          <stop offset="100%" stopColor="#C98A2E" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="137" rx="48" ry="7.5" fill="#102A56" fillOpacity=".14" />

      {/* Layered 2.5D shield */}
      <path d="M110 21 163 42v33c0 31-21 51-53 64-32-13-53-33-53-64V42l53-21Z" fill="#0D2245" fillOpacity=".28" />
      <path
        d="M110 18 161 38v33c0 30-20 49-51 62-31-13-51-32-51-62V38l51-20Z"
        fill={`url(#${uid}-sec-outer)`}
        stroke="#A7C7E7"
        strokeOpacity=".35"
        strokeWidth="1.5"
      />
      <path
        d="M110 29 149 45v26c0 23-15 38-39 48-24-10-39-25-39-48V45l39-16Z"
        fill={`url(#${uid}-sec-inner)`}
      />

      {/* Precision lock */}
      <path
        d="M99 69v-8a11 11 0 0 1 22 0v8"
        stroke="#F8E7BE"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect x="91" y="69" width="38" height="30" rx="6.5" fill={`url(#${uid}-sec-lock)`} />
      <circle cx="110" cy="81.5" r="3.2" fill="#102A56" />
      <rect x="108.5" y="83.5" width="3" height="7" rx="1.5" fill="#102A56" />
    </svg>
  );
}

function WebArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-web-top`} x1="46" y1="36" x2="174" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EAF1FF" />
          <stop offset="100%" stopColor="#DCE8FF" />
        </linearGradient>
        <linearGradient id={`${uid}-web-code`} x1="78" y1="68" x2="142" y2="106" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0043FE" />
          <stop offset="100%" stopColor="#2A6BFF" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="68" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* 2.5D Browser frame */}
      <rect x="38" y="30" width="144" height="100" rx="15" fill="#102A56" fillOpacity=".16" />
      <rect
        x="44"
        y="26"
        width="132"
        height="98"
        rx="13"
        fill="#FFFFFF"
        stroke="#0043FE"
        strokeOpacity=".35"
        strokeWidth="1.6"
      />
      <path d="M44 39a13 13 0 0 1 13-13h106a13 13 0 0 1 13 13v18H44V39Z" fill={`url(#${uid}-web-top)`} />
      <line x1="44" y1="57" x2="176" y2="57" stroke="#D5E2FA" strokeWidth="1.4" />

      {/* Window dots */}
      <circle cx="59" cy="41.5" r="3.4" fill="#F87171" />
      <circle cx="71" cy="41.5" r="3.4" fill="#FBBF24" />
      <circle cx="83" cy="41.5" r="3.4" fill="#34D399" />

      {/* Code brackets & slash */}
      <polyline
        points="92,75 78,87 92,99"
        stroke={`url(#${uid}-web-code)`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="128,75 142,87 128,99"
        stroke={`url(#${uid}-web-code)`}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="116"
        y1="70"
        x2="104"
        y2="104"
        stroke="#85CED1"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DesignArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-ds-card`} x1="72" y1="26" x2="154" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F6EEFF" />
        </linearGradient>
        <linearGradient id={`${uid}-ds-pen`} x1="130" y1="22" x2="170" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#C27824" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="60" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Back tilted UI layer */}
      <rect
        x="52"
        y="34"
        width="88"
        height="92"
        rx="13"
        transform="rotate(-8 52 34)"
        fill="#C084FC"
        fillOpacity=".24"
        stroke="#A855F7"
        strokeOpacity=".35"
        strokeWidth="1.4"
      />

      {/* Main UI artboard */}
      <rect
        x="72"
        y="26"
        width="84"
        height="98"
        rx="13"
        fill={`url(#${uid}-ds-card)`}
        stroke="#9333EA"
        strokeOpacity=".35"
        strokeWidth="1.6"
      />
      <rect x="83" y="38" width="62" height="9" rx="4.5" fill="#E9D5FF" />
      <rect x="83" y="55" width="28" height="28" rx="7" fill="#8B5CF6" />
      <rect x="117" y="55" width="28" height="28" rx="7" fill="#85CED1" />
      <rect x="83" y="91" width="62" height="5.5" rx="2.75" fill="#D8B4FE" />
      <rect x="83" y="101" width="42" height="5.5" rx="2.75" fill="#EDE9FE" />

      {/* Precision design pen */}
      <path d="m155 18 15 15-28 28-17 4 4-17 26-30Z" fill={`url(#${uid}-ds-pen)`} />
      <line x1="149" y1="24" x2="164" y2="39" stroke="#FFF4D6" strokeWidth="2.2" />
    </svg>
  );
}

function MarketingArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-mk-horn`} x1="56" y1="36" x2="148" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#C2591F" />
        </linearGradient>
        <linearGradient id={`${uid}-mk-grip`} x1="62" y1="88" x2="90" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D96B27" />
          <stop offset="100%" stopColor="#8E3D16" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="62" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Megaphone handle */}
      <path d="M63 89h23l5 31c.5 3-1.8 5.5-4.8 5.5H76c-2.5 0-4.6-1.8-5.1-4.2L63 89Z" fill={`url(#${uid}-mk-grip)`} />

      {/* Megaphone body */}
      <path d="M45 64h32l71-29v78L77 88H45V64Z" fill={`url(#${uid}-mk-horn)`} />
      <path d="M45 64h32v24H45V64Z" fill="#FDBA74" fillOpacity=".45" />
      <ellipse cx="148" cy="74" rx="6" ry="39" fill="#9A3412" fillOpacity=".35" />

      {/* Campaign signal waves */}
      <path
        d="M159 57c10 7.5 10 26.5 0 34"
        stroke="#F59E0B"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M170 44c17 13 17 47 0 60"
        stroke="#85CED1"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ARTWORK_COMPONENTS = {
  laravel: LaravelArtwork,
  php: PhpArtwork,
  node: NodeArtwork,
  python: PythonArtwork,
  ai: AiArtwork,
  analytics: AnalyticsArtwork,
  cybersecurity: CybersecurityArtwork,
  web: WebArtwork,
  design: DesignArtwork,
  marketing: MarketingArtwork,
};

const TONES = {
  laravel:
    "from-rose-100/90 via-[#F4F6FA]/85 to-red-100/80 dark:from-rose-500/15 dark:via-[#0B1425] dark:to-red-500/15",
  php:
    "from-indigo-100/90 via-[#F4F6FA]/85 to-violet-100/80 dark:from-indigo-500/15 dark:via-[#0B1425] dark:to-violet-500/15",
  node:
    "from-emerald-100/90 via-[#F4F6FA]/85 to-lime-100/80 dark:from-emerald-500/15 dark:via-[#0B1425] dark:to-lime-500/15",
  python:
    "from-sky-100/90 via-[#F4F6FA]/85 to-amber-100/80 dark:from-sky-500/15 dark:via-[#0B1425] dark:to-amber-500/15",
  ai:
    "from-violet-100/90 via-[#F4F6FA]/85 to-cyan-100/80 dark:from-violet-500/15 dark:via-[#0B1425] dark:to-cyan-500/15",
  analytics:
    "from-teal-100/90 via-[#F4F6FA]/85 to-amber-100/75 dark:from-teal-500/15 dark:via-[#0B1425] dark:to-amber-500/15",
  cybersecurity:
    "from-slate-200/90 via-[#F4F6FA]/85 to-amber-100/75 dark:from-slate-500/15 dark:via-[#0B1425] dark:to-amber-500/15",
  web:
    "from-blue-100/90 via-[#F4F6FA]/85 to-sky-100/80 dark:from-[#0043FE]/15 dark:via-[#0B1425] dark:to-[#85CED1]/15",
  design:
    "from-fuchsia-100/80 via-[#F4F6FA]/85 to-teal-100/80 dark:from-fuchsia-500/15 dark:via-[#0B1425] dark:to-teal-500/15",
  marketing:
    "from-orange-100/90 via-[#F4F6FA]/85 to-amber-100/80 dark:from-orange-500/15 dark:via-[#0B1425] dark:to-amber-500/15",
};

export default function CourseArtwork({ technology = "web", compact = false }) {
  const uid = useId().replace(/:/g, "");
  const tone = TONES[technology] ?? TONES.web;
  const ArtworkComponent = ARTWORK_COMPONENTS[technology] ?? ARTWORK_COMPONENTS.web;

  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className={`relative isolate flex w-full items-center justify-center overflow-hidden bg-gradient-to-br ${tone} ${
        compact ? "h-36 sm:h-40" : "h-44 sm:h-48"
      }`}
    >
      <div className="pointer-events-none absolute -left-8 -top-10 size-32 rounded-full bg-[#0043FE]/10 dark:bg-[#0043FE]/15" />
      <div className="pointer-events-none absolute -bottom-12 -right-4 size-36 rounded-full bg-[#85CED1]/20 dark:bg-[#85CED1]/10" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70 bg-white/35 shadow-[0_10px_28px_rgba(16,42,86,0.08)] dark:border-white/10 dark:bg-white/[0.04]" />
      <div className="relative z-10 h-[84%] w-[74%] max-w-[220px] drop-shadow-[0_10px_14px_rgba(16,42,86,0.14)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]">
        <ArtworkComponent uid={uid} />
      </div>
    </div>
  );
}