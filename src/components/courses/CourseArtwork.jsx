import { useId } from "react";

function LaravelArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-lv-stroke`} x1="48" y1="12" x2="174" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF3B2F" />
          <stop offset="55%" stopColor="#FF2D20" />
          <stop offset="100%" stopColor="#DF1F17" />
        </linearGradient>
      </defs>

      {/* Ground shadow matching Nexora cards */}
      <ellipse cx="111" cy="147" rx="54" ry="7" fill="#102A56" fillOpacity=".12" />

      {/* Isometric Laravel outline (exact 30deg shared grid, zero gaps) */}
      <g
        transform="translate(111 80) scale(0.92) translate(-111 -80)"
        stroke={`url(#${uid}-lv-stroke)`}
        strokeWidth="5.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Outer silhouette */}
        <path d="M84 12 L114 29.3 L114 81.2 L144 63.9 L144 29.3 L174 12 L204 29.3 L204 63.9 L174 81.2 L174 115.8 L114 150.4 L54 115.8 L54 29.3 Z" />

        {/* Left tall pillar top & inner vertical fold */}
        <path d="M54 29.3 L84 46.6 L114 29.3" />
        <path d="M84 46.6 L84 98.5 L114 81.2" />

        {/* Lower horizontal base edges */}
        <path d="M84 98.5 L114 115.8 L174 81.2" />
        <path d="M114 115.8 L114 150.4" />

        {/* Upper right cube top & inner edges */}
        <path d="M144 29.3 L174 46.6 L204 29.3" />
        <path d="M174 46.6 L174 81.2" />
        <path d="M144 63.9 L174 81.2" />
      </g>
    </svg>
  );
}

function PhpArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      {/* Ground shadow matching Nexora cards */}
      <ellipse cx="110" cy="146" rx="52" ry="6.5" fill="#102A56" fillOpacity=".12" />

      {/* Solid drop-shadow silhouette (exact offset matching the reference image) */}
      <g transform="translate(3.5, 3)" fill="#787D80">
        {/* Left & Right ears shadow */}
        <path d="M84 31C68 20 42 29 22 57c-2 3-1 7 2 10 11 11 26 17 40 19L84 31Z" />
        <path d="M136 31c16-11 42-2 62 26 2 3 1 7-2 10-11 11-26 17-40 19L136 31Z" />
        {/* Head shadow */}
        <path d="M85 32c6-9 15-12 25-12s19 3 25 12c17 6 27 22 26 42-1 22-17 34-51 34s-50-12-51-34c-1-20 9-36 26-42Z" />
        {/* Curled trunk shadow */}
        <path d="M86 86c0 16 4 27 4 36 0 11-8 17-18 17-9 0-15-6-16-14-2-1-4-3-3-5 2-2 5-1 7-2 2-2 5-3 7-1 2 2 1 5-1 7 1 5 4 8 8 8 5 0 8-4 8-10 0-8-4-18-4-36h8Z" />
      </g>

      {/* Left Ear */}
      <path
        d="M84 31C68 20 42 29 22 57c-2 3-1 7 2 10 11 11 26 17 40 19L84 31Z"
        fill="#96ADBC"
      />
      {/* Left Ear Pink Inner */}
      <path
        d="M74 41C61 34 41 41 24 61c-2 2-1 5 1 7 10 10 22 15 34 17l15-44Z"
        fill="#F49A93"
      />
      {/* Left Ear Shadow Fold */}
      <path
        d="M84 31c-10 13-16 32-16 55l-8-1c1-22 7-40 18-53l6-1Z"
        fill="#7E95A4"
      />

      {/* Right Ear */}
      <path
        d="M136 31c16-11 42-2 62 26 2 3 1 7-2 10-11 11-26 17-40 19L136 31Z"
        fill="#96ADBC"
      />
      {/* Right Ear Pink Inner */}
      <path
        d="M146 41c13-7 33 0 50 20 2 2 1 5-1 7-10 10-22 15-34 17l-15-44Z"
        fill="#F49A93"
      />
      {/* Right Ear Shadow Fold */}
      <path
        d="M136 31c10 13 16 32 16 55l8-1c-1-22-7-40-18-53l-6-1Z"
        fill="#7E95A4"
      />

      {/* Main Head */}
      <path
        d="M85 32c6-9 15-12 25-12s19 3 25 12c17 6 27 22 26 42-1 22-17 34-51 34s-50-12-51-34c-1-20 9-36 26-42Z"
        fill="#9FB6C5"
      />
      {/* Subtle lower-face shading */}
      <path
        d="M60 72c1 20 17 32 50 32s49-12 50-32c1 2 1 4 1 6-1 21-17 33-51 33s-50-12-51-33c0-2 0-4 1-6Z"
        fill="#8CA3B2"
      />

      {/* Eyebrows */}
      <path
        d="M84 53c3.5-3.5 9.5-3.5 13 0"
        stroke="#5A4638"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M123 53c3.5-3.5 9.5-3.5 13 0"
        stroke="#5A4638"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Left Eye */}
      <circle cx="91" cy="66" r="10.5" fill="#FFFFFF" />
      <circle cx="91" cy="66" r="7.5" fill="#3B2314" />
      <circle cx="91" cy="66" r="4.8" fill="#1F1109" />
      <circle cx="88.5" cy="63.5" r="2.1" fill="#FFFFFF" />
      <circle cx="93.5" cy="68.5" r="1.1" fill="#FFFFFF" />

      {/* Right Eye */}
      <circle cx="129" cy="66" r="10.5" fill="#FFFFFF" />
      <circle cx="129" cy="66" r="7.5" fill="#3B2314" />
      <circle cx="129" cy="66" r="4.8" fill="#1F1109" />
      <circle cx="126.5" cy="63.5" r="2.1" fill="#FFFFFF" />
      <circle cx="131.5" cy="68.5" r="1.1" fill="#FFFFFF" />

      {/* Upper Trunk Bridge Shadow */}
      <path
        d="M81 79c8-5 18-7 29-7s21 2 29 7"
        stroke="#869EAE"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Left & Right Tusks */}
      <path
        d="M87 89c-7 1-11 7-10 13 0.5 2.5 3 3.5 5.5 2.5 4-1.5 6.5-5 7.5-9.5L87 89Z"
        fill="#FFFFFF"
      />
      <path
        d="M133 89c7 1 11 7 10 13-0.5 2.5-3 3.5-5.5 2.5-4-1.5-6.5-5-7.5-9.5L133 89Z"
        fill="#FFFFFF"
      />

      {/* Trunk Base Crest */}
      <path
        d="M85 92c1-10 11-16 25-16s24 6 25 16"
        stroke="#869EAE"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Curled Elephant Trunk */}
      <path
        d="M85 90c0 18 6 29 6 38 0 11-8 17-19 17-10 0-17-6-18-15-2.2-1-3.8-3-2.8-5 1.2-2.2 4.2-1.4 6.2-2.4 2-1 4.4-2.8 6.6-1.4 2.2 1.4 1.4 4.4-.4 6.4 0.8 5.2 4.2 8.4 8.6 8.4 5.6 0 9.4-4.2 9.4-10.2 0-8.5-5.6-18.5-5.6-35.8 0-8 10-13 25-13s25 5 25 13c0 24-13 43-34 51-6 2.2-12 3.2-17 3.2"
        fill="#9FB6C5"
      />
      {/* Trunk Bottom Contour */}
      <path
        d="M135 90c0 25-15 47-41 53-7 1.6-14 2-22 2-10 0-17-6-18-15-2.2-1-3.8-3-2.8-5 1.2-2.2 4.2-1.4 6.2-2.4 2-1 4.4-2.8 6.6-1.4 2.2 1.4 1.4 4.4-.4 6.4 0.8 5.2 4.2 8.4 8.6 8.4 10 0 18-6 21-17 2.5-9 1-19-1-29h43Z"
        fill="#9FB6C5"
      />

      {/* Trunk Wrinkles */}
      <path d="M98 88c7-2.2 17-2.2 24 0" stroke="#859DAB" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M99 98c6-1.8 14-1.8 20 0" stroke="#859DAB" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M99 108c5-1.5 11-1.5 16 0" stroke="#859DAB" strokeWidth="2" strokeLinecap="round" />
      <path d="M96 118c4-0.8 8-0.2 12 1" stroke="#859DAB" strokeWidth="2" strokeLinecap="round" />
      <path d="M90 127c3 0.5 6 1.8 8 3.5" stroke="#859DAB" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}




function NodeArtwork({ uid }) {
  return (
    <svg
      viewBox="0 0 128 128"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Node.js"
    >
      <path
        fill="#83CD29"
        d="M112.678 30.334l-44.143-25.605c-2.781-1.584-6.424-1.584-9.227 0l-44.488 25.605c-2.869 1.651-4.82 4.754-4.82 8.073v51.142c0 3.319 1.992 6.423 4.862 8.083l11.729 6.688c5.627 2.772 7.186 2.772 9.746 2.772 8.334 0 12.662-5.039 12.662-13.828v-50.49c.001-.713.446-1.774-.255-1.774h-5.622c-.712 0-2.122 1.061-2.122 1.773v50.49c0 3.896-3.616 7.773-10.202 4.48l-12.122-7.013c-.422-.23-.676-.693-.676-1.181v-51.142c0-.482.463-.966.891-1.213l44.378-25.561c.415-.235 1.002-.235 1.415 0l43.963 25.555c.421.253.354.722.354 1.219v51.142c0 .488.092.963-.323 1.198l-44.133 25.576c-.378.227-.87.227-1.285 0l-11.317-6.749c-.341-.198-.752-.269-1.08-.086-3.145 1.783-3.729 2.02-6.679 3.043-.727.253-1.799.692.408 1.929l14.798 8.754c1.416.82 3.027 1.246 4.647 1.246 1.642 0 3.249-.426 4.666-1.246l43.976-25.582c2.871-1.672 4.322-4.764 4.322-8.083v-51.142c-.001-3.319-1.452-6.414-4.323-8.073zM77.727 81.445c-11.727 0-14.309-3.235-15.17-9.066-.102-.628-.634-1.379-1.274-1.379h-5.73c-.709 0-1.28.86-1.28 1.566 0 7.466 4.06 16.512 23.454 16.512 14.038 0 22.088-5.455 22.088-15.109 0-9.572-6.467-12.084-20.082-13.886-13.762-1.819-15.16-2.738-15.16-5.962 0-2.658 1.184-6.203 11.374-6.203 9.104 0 12.46 1.954 13.841 8.091.119.577.646.991 1.241.991h5.754c.354 0 .691-.143.939-.396.241-.272.367-.613.336-.979-.893-10.569-7.913-15.494-22.112-15.494-12.632 0-20.166 5.334-20.166 14.275 0 9.698 7.497 12.378 19.622 13.577 14.505 1.422 15.633 3.542 15.633 6.395 0 4.956-3.978 7.067-13.308 7.067z"
      />
    </svg>
  );
}




function PythonArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id={`${uid}-py-blue`} x1="55" y1="25" x2="145" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#387EB8" />
          <stop offset="100%" stopColor="#2F6A9E" />
        </linearGradient>
        <linearGradient id={`${uid}-py-yellow`} x1="75" y1="65" x2="165" y2="135" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE052" />
          <stop offset="100%" stopColor="#F2C82B" />
        </linearGradient>
      </defs>

      {/* Ground shadow matching Nexora cards */}
      <ellipse cx="110" cy="144" rx="56" ry="7.5" fill="#102A56" fillOpacity=".12" />

      {/* Centered 110x110 Python emblem (translate to x=55, y=25) */}
      <g transform="translate(55, 25)">
        {/* Blue half */}
        <path
          d="M54.919 0c-4.581.022-8.961.412-12.813 1.094-11.346 2-13.406 6.201-13.406 13.938v10.219h26.813v3.406H18.656c-7.79 0-14.613 4.683-16.75 13.594-2.468 10.213-2.578 16.586 0 27.25 1.906 7.938 6.458 13.594 14.25 13.594h9.781V71.031c0-8.841 7.651-16.656 16.75-16.656h26.781c7.454 0 13.406-6.138 13.406-13.625V15.031c0-7.267-6.13-12.712-13.406-13.938C65.069.343 59.5-.022 54.919 0Zm-14.544 8.219a5.04 5.04 0 0 1 5.063 5.063 5.06 5.06 0 0 1-5.063 5.094 5.07 5.07 0 0 1-5.063-5.094 5.05 5.05 0 0 1 5.063-5.063Z"
          fill={`url(#${uid}-py-blue)`}
        />

        {/* Yellow half */}
        <path
          d="M85.981 26.844v11.906c0 9.22-7.822 17-16.75 17H42.45c-7.33 0-13.406 6.277-13.406 13.625v25.719c0 7.266 6.319 11.542 13.406 13.625 8.488 2.495 16.628 2.946 26.781 0 6.748-1.954 13.406-5.875 13.406-13.625V84.563H55.861v-3.406h43.563c7.79 0 10.696-5.435 13.406-13.594 2.8-8.399 2.681-16.475 0-27.25-1.928-7.766-5.605-13.519-13.406-13.519H85.981ZM70.95 93.063a5.05 5.05 0 0 1 5.063 5.063 5.06 5.06 0 0 1-5.063 5.063 5.07 5.07 0 0 1-5.063-5.063 5.06 5.06 0 0 1 5.063-5.063Z"
          fill={`url(#${uid}-py-yellow)`}
        />
      </g>
    </svg>
  );
}


function AiArtwork({ uid }) {
  return (
    <svg
      viewBox="0 0 446 448"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <g fill="#0178FF" fillRule="evenodd">
        {/* AI letters */}
        <path d="M264 167H287V263H264Z" />
        <path d="M181 167L180 172L176 180L176 183L172 191L171 196L167 204L166 209L162 217L162 220L158 228L157 233L155 236L154 241L152 244L148 257L145 263H172L175 257L176 252L179 249H215L218 252L221 263H248L246 255L239 239L233 220L227 207L226 202L224 199L223 194L221 191L220 186L218 183L213 168L212 167Z M197 192L201 200L203 206V209L205 212L208 223L210 226L209 229H185L184 228L187 217L189 214V211L191 208V205L193 202V199L195 196V194Z" />

        {/* Circuit board, chip and connecting nodes */}
        <path d="M109 3L105 7L102 15L103 21L106 27L111 31L114 32H123L128 30L155 57H156L158 60V103L157 104H144L143 103V84L150 80L152 75L151 68L145 63H138L134 65L131 70V76L132 79L140 85V103L139 104H130L129 105L122 106L114 111L108 118L106 122L105 129L104 130V135L103 136H84L83 133L77 128H69L65 131L63 135V141L64 144L67 147L71 149L78 148L85 140H103L104 141V153L103 154H59L30 125L32 120V110L30 106L26 102L19 99H15L14 100L8 101L3 106L0 113V118L3 125L11 131H21L24 129H26L57 160H103L104 161V185L103 186H85L82 180L77 175L71 173H65L60 175L54 181L52 186V192L55 199L58 202L64 205L73 205L77 203L82 198L85 192H103L104 193V217L103 218H33L30 211L21 205H13L10 206L3 212L1 216V226L4 231L8 235L13 237H21L29 232L33 224H103L104 225V249L103 250H70L65 241L58 237L49 237L43 240L39 245L38 248V258L39 261L45 267L50 269L57 269L62 267L67 262L69 257L71 255L73 256L76 255H102L104 257V281L103 282H54L39 297L34 294L26 294L20 297L15 303L14 306V315L16 319L21 324L26 326H33L34 325H37L43 320L46 312V308L45 307L44 300L57 287L58 288L59 287H102L104 289V305L103 306H80L79 303L73 297L70 296H64L60 298L56 302L55 304V312L56 315L60 319L64 321H71L78 315L80 311H103L104 312V315L105 316V319L107 325L116 335L124 339H127L132 341L133 340L135 342V367L130 369L126 373L124 378V383L126 387L130 391L136 393L145 390L149 384V376L148 374L143 369L139 367V342L140 341H157L158 342V390L148 400V401L144 404L141 402H138L137 401L129 402L122 408L119 414L120 424L126 431L131 433L140 433L147 429L151 422V412L149 408L163 394V342L165 340L166 341H189L190 342V377L185 379L179 384L177 388L176 396L179 403L184 408L194 410L195 409H199L206 403L208 399V389L207 386L204 382L195 377V342L196 341H219L220 340L222 342V413L220 415L216 416L211 421L208 428V433L211 440L219 446L229 446L235 443L239 438L240 432L241 431L240 430V425L238 421L234 417L229 415L227 413V342L228 341H253L254 342V361L251 364H249L243 369L240 376V381L242 387L244 390L248 393L253 395H260L266 392L270 388L272 383V374L270 370L265 365L261 364L259 362V342L260 341H284L286 343V388L285 389L286 391L317 422L314 427V434L318 442L322 445L328 447H333L338 445L343 441L346 435V427L344 422L339 417L335 415L326 415L320 417L291 388V342L292 341H305L306 342V362L304 364L301 365L297 370V377L300 382L304 384H311L317 379L318 372L315 366L309 363V342L312 340L321 339L331 333L336 327L339 321L340 314L342 312H364L366 314V316L371 321L376 323H379L386 320L390 314V307L389 304L382 298H373L371 299L367 303L366 306L364 308H341L340 307V291L342 289H388L401 302L399 308V315L403 323L409 327L417 328L423 326L427 323L431 315V308L430 305L424 298L420 296H410L406 298L404 297L392 284H342L340 282V259L342 257H374L376 259L378 264L382 268L386 270L392 271L393 270L399 269L404 265L407 259V250L406 247L401 241L393 238H390L389 239L383 240L378 245L376 250L374 252H342L340 250V227L342 225H411L413 227L414 231L420 237L427 238L428 239L429 238H436L439 235L442 231L444 226V219L440 211L433 207H430L429 206L423 207L419 209L414 214L413 218L411 220H342L340 218V195L342 193H359L361 195L363 200L367 204L374 207H379L386 204L389 201L392 196V190L391 183L389 180L384 176L381 175H371L364 180L359 188H342L340 186V163L341 162H388L418 131H421L425 133H431L437 131L442 126L445 118L444 116V112L442 108L437 103L433 101H424L417 105L414 109L412 115V119L415 126L385 156H342L340 154V143L342 141H360L362 145L366 149L368 150H375L381 145L382 143V137L378 131L373 129H370L365 131L362 134L360 138H342L340 135L339 124L335 116L326 108L322 106L316 105L314 103V80L320 77L324 71V63L322 59L319 56L313 55L312 54L311 55H308L305 56L300 62V67L299 68L300 69V72L305 78L310 80V103L309 104H292L291 103V56L304 43L312 46L319 45L323 43L327 39L329 35V25L326 19L318 14H309L304 16L300 20L297 28L298 35L300 39L285 54V63L286 64V101L284 104H260L259 103V70L268 65L272 58V49L270 44L266 40L262 38H254L248 39L242 45L240 51V56L243 63L246 66L254 71V73L253 81V93L254 94V99L253 100V103L252 104H228L227 103V33L234 30L237 27L240 21V12L239 9L235 4L229 1H219L211 7L208 14V20L210 25L216 31L220 32L222 35L221 38L222 40V79L221 80V97L222 98V102L220 104H196L195 103V85L197 83L201 82L207 76L208 73V63L206 59L199 53L196 52H189L184 54L178 60L176 66V71L180 79L185 83H187L190 86V103L189 104H164L163 103V56L133 27L132 25L134 21V14L132 7L127 2H125L122 0H115Z M328 420L335 421L339 425L341 430L339 437L333 441H327L325 440L320 434V427L324 422Z M222 420H227L231 422L235 428L234 435L227 441H222L218 439L214 433V427L219 421Z M132 407H138L142 409L146 415L145 422L140 427L137 428H133L129 426L125 421V414L126 412Z M190 383H195L197 384L203 391L202 399L196 404H189L187 403L182 397V391L183 389Z M134 372H140L145 377V383L140 388L137 389L136 388H133L129 384L128 381L129 376Z M255 368L261 369L266 374L267 377V381L265 385L260 389H253L251 388L246 382V376L248 372Z M304 367H310L314 371L315 374L314 377L310 381H305L303 380L300 376V372Z M375 302H381L383 303L386 307V313L381 318L378 319L377 318H374L370 314L369 311L370 306Z M413 301H417L421 303L424 306L426 311L424 317L418 322H412L410 321L405 316V313L404 312L406 306L410 302Z M65 300H69L75 305V312L69 317H65L59 312V305Z M29 299L34 300L40 307V313L34 320H26L24 319L21 316L19 312V308L21 304L24 301Z M389 244H394L400 248L402 252L401 259L394 265L386 264L381 258V251L382 249L386 245Z M52 242H55L59 244L64 250V255L62 259L57 263H50L48 262L43 256V250L44 248L49 243Z M425 212H431L433 213L438 219V222L439 223L437 228L431 233H425L423 232L418 226V223L417 222L419 217Z M16 210H17L21 211L27 218V224L26 226L21 231H17L16 232L11 230L8 227L6 223L7 216L11 212Z M374 180H379L381 181L387 188V193L385 197L379 201H373L371 200L367 196L366 193V188L368 184Z M64 179H72L74 180L78 184L79 187V192L78 194L74 198L70 200L64 199L58 192V186Z M371 132L375 133L379 138L378 143L373 147H369L364 141L365 136L368 133Z M69 132L71 131H76L80 135L81 139L78 144L76 145H71L67 142L66 140V136Z M123 120L126 119L128 117H315L320 119L325 124L328 131V314L326 319L322 324L314 328H130L124 325L119 320L117 316V197L116 196V183L117 182V167L116 166V163L117 162V151L116 150V145L117 144V128L119 124Z M427 106H433L438 112L439 115V119L437 123L432 127H425L423 126L419 122L418 119V114L419 112L424 107Z M13 105H20L22 106L25 109L27 113L26 120L19 126H14L12 125L6 118L7 110Z M139 66H144L149 72L148 76L144 80H139L137 79L134 75V71L136 68Z M312 58L317 60L320 64V70L318 73L315 75H309L307 74L304 70V63L307 60Z M189 58H196L198 59L201 62L203 66L202 73L197 78H194L193 79L188 78L182 71V65L183 63Z M253 43H259L263 45L267 52L266 58L259 64H254L250 62L246 57V50L247 48Z M311 19H316L318 20L324 27V32L322 36L317 40H310L308 39L303 33V27L305 23Z M222 6H227L229 7L234 12L235 15V18L233 23L227 27L219 26L214 20V13L215 11L218 8Z M115 6H122L124 7L128 11L129 14V19L128 21L123 26L120 27L114 26L108 19V14L110 10Z" />
      </g>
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
        <linearGradient id={`${uid}-ds-card`} x1="60" y1="24" x2="146" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F6EEFF" />
        </linearGradient>
        <linearGradient id={`${uid}-ds-pen`} x1="146" y1="18" x2="176" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#C27824" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="135" rx="62" ry="8" fill="#102A56" fillOpacity=".12" />

      {/* Back tilted UI layer */}
      <rect
        x="42"
        y="34"
        width="82"
        height="88"
        rx="13"
        transform="rotate(-8 42 34)"
        fill="#C084FC"
        fillOpacity=".24"
        stroke="#A855F7"
        strokeOpacity=".35"
        strokeWidth="1.4"
      />

      {/* Main UI artboard */}
      <rect
        x="58"
        y="26"
        width="82"
        height="96"
        rx="13"
        fill={`url(#${uid}-ds-card)`}
        stroke="#9333EA"
        strokeOpacity=".35"
        strokeWidth="1.6"
      />
      <rect x="69" y="38" width="60" height="8.5" rx="4.25" fill="#E9D5FF" />
      <rect x="69" y="54" width="26" height="26" rx="7" fill="#8B5CF6" />
      <rect x="102" y="54" width="26" height="26" rx="7" fill="#85CED1" />
      <rect x="69" y="89" width="60" height="5.5" rx="2.75" fill="#D8B4FE" />
      <rect x="69" y="99" width="40" height="5.5" rx="2.75" fill="#EDE9FE" />

      {/* Color wheel badge */}
      <g transform="translate(152 96)">
        <circle cx="0" cy="0" r="29" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.6" />
        <path d="M0 -24 A24 24 0 0 1 20.78 -12 L0 0 Z" fill="#F43F5E" />
        <path d="M20.78 -12 A24 24 0 0 1 20.78 12 L0 0 Z" fill="#F59E0B" />
        <path d="M20.78 12 A24 24 0 0 1 0 24 L0 0 Z" fill="#10B981" />
        <path d="M0 24 A24 24 0 0 1 -20.78 12 L0 0 Z" fill="#06B6D4" />
        <path d="M-20.78 12 A24 24 0 0 1 -20.78 -12 L0 0 Z" fill="#6366F1" />
        <path d="M-20.78 -12 A24 24 0 0 1 0 -24 L0 0 Z" fill="#A855F7" />
        <circle cx="0" cy="0" r="9.5" fill="#FFFFFF" />
        <circle cx="0" cy="0" r="3.5" fill="#102A56" />
      </g>

      {/* Precision design pen */}
      <path d="m158 18 14 14-26 26-16 4 4-16 24-28Z" fill={`url(#${uid}-ds-pen)`} />
      <line x1="152" y1="24" x2="166" y2="38" stroke="#FFF4D6" strokeWidth="2.2" />
    </svg>
  );
}





function MarketingArtwork({ uid }) {
  return (
    <svg
      viewBox="0 0 220 160"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient
          id={`${uid}-mk-cone`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F87D90" />
          <stop offset="100%" stopColor="#E45A70" />
        </linearGradient>

        <linearGradient
          id={`${uid}-mk-blue`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#94ACF8" />
          <stop offset="100%" stopColor="#6D87E8" />
        </linearGradient>

        <linearGradient
          id={`${uid}-mk-grip`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F5F7FA" />
          <stop offset="100%" stopColor="#D6DDE6" />
        </linearGradient>
      </defs>

      {/* Megaphone icon only (extracted & centered) */}
      <g transform="translate(112, 80) rotate(-18) scale(0.54)">
        {/* القبضة السفلية */}
        <g transform="translate(-45, 42)">
          <rect x="-15" y="0" width="32" height="90" rx="16" fill={`url(#${uid}-mk-grip)`} />
          <path
            d="M 4 4 L 4 86 A 16 16 0 0 0 17 74 L 17 16 A 16 16 0 0 0 4 4 Z"
            fill="#D5DCE4"
          />
          <rect
            x="-15"
            y="0"
            width="32"
            height="90"
            rx="16"
            fill="none"
            stroke="#0E0E10"
            strokeWidth="11"
            strokeLinejoin="round"
          />
        </g>

        {/* الزناد الأزرق */}
        <path
          d="M -29 45 L -12 45 L -12 72 Q -12 82 -22 82 L -29 82 Z"
          fill={`url(#${uid}-mk-blue)`}
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* الغطاء الخلفي الدائري */}
        <path
          d="M -82 -24 A 24 24 0 1 0 -82 24 Z"
          fill={`url(#${uid}-mk-blue)`}
        />
        <path
          d="M -82 10 A 24 24 0 0 1 -104 -6 A 24 24 0 0 0 -82 24 Z"
          fill="#6A83E6"
        />
        <path
          d="M -82 -24 A 24 24 0 1 0 -82 24 Z"
          fill="none"
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* مخروط البوق الرئيسي */}
        <path
          d="M -36 -38 Q 35 -52 92 -96 L 92 96 Q 35 52 -36 38 Z"
          fill={`url(#${uid}-mk-cone)`}
        />
        <path
          d="M -36 22 Q 35 36 92 78 L 92 96 Q 35 52 -36 38 Z"
          fill="#E0556B"
        />
        <path
          d="M -36 -38 Q 35 -52 92 -96 L 92 96 Q 35 52 -36 38 Z"
          fill="none"
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* نصف الدائرة الأمامية */}
        <path
          d="M 114 -38 A 38 38 0 0 1 114 38 Z"
          fill={`url(#${uid}-mk-grip)`}
        />
        <path
          d="M 114 20 A 38 38 0 0 0 148 -2 A 38 38 0 0 1 114 38 Z"
          fill="#D5DCE4"
        />
        <path
          d="M 114 -38 A 38 38 0 0 1 114 38 Z"
          fill="none"
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* الحافة الأمامية الكبيرة */}
        <rect
          x="90"
          y="-106"
          width="26"
          height="212"
          rx="13"
          fill={`url(#${uid}-mk-blue)`}
        />
        <path
          d="M 90 82 L 116 82 L 116 93 A 13 13 0 0 1 90 93 Z"
          fill="#6A83E6"
        />
        <rect
          x="90"
          y="-106"
          width="26"
          height="212"
          rx="13"
          fill="none"
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* الجسم الأوسط */}
        <rect
          x="-84"
          y="-44"
          width="52"
          height="88"
          rx="12"
          fill={`url(#${uid}-mk-cone)`}
        />
        <path
          d="M -84 26 L -32 26 L -32 32 A 12 12 0 0 1 -44 44 L -72 44 A 12 12 0 0 1 -84 32 Z"
          fill="#E0556B"
        />
        <rect
          x="-84"
          y="-44"
          width="52"
          height="88"
          rx="12"
          fill="none"
          stroke="#0E0E10"
          strokeWidth="11"
          strokeLinejoin="round"
        />

        {/* الفتحات الأفقية الأربعة */}
        <g stroke="#0E0E10" strokeWidth="9.5" strokeLinecap="round">
          <line x1="-69" y1="-24" x2="-47" y2="-24" />
          <line x1="-69" y1="-8" x2="-47" y2="-8" />
          <line x1="-69" y1="8" x2="-47" y2="8" />
          <line x1="-69" y1="24" x2="-47" y2="24" />
        </g>
      </g>
    </svg>
  );
}





function EnglishArtwork({ uid }) {
  return (
    <svg viewBox="0 0 220 160" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${uid}-en-bubble`} x1="34" y1="34" x2="128" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3A6C1" />
          <stop offset="100%" stopColor="#D96D91" />
        </linearGradient>
        <linearGradient id={`${uid}-en-orb`} x1="130" y1="64" x2="176" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5BCD2" />
          <stop offset="100%" stopColor="#D96D91" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="140" rx="58" ry="7.5" fill="#102A56" fillOpacity=".12" />

      <g transform="rotate(-6 80 68)">
        <rect x="26" y="34" width="108" height="66" rx="22" fill={`url(#${uid}-en-bubble)`} />
        <path d="M48 96 L38 118 L68 100 Z" fill="#CF6389" />
        <text
          x="80" y="77"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Nunito Sans, Tajawal, sans-serif"
          fontSize="23"
          fontWeight="800"
        >
          Hello!
        </text>
      </g>

      <circle cx="154" cy="88" r="35" fill="#FFFFFF" stroke="#F0CEDB" strokeWidth="2" />
      <circle cx="154" cy="88" r="27.5" fill={`url(#${uid}-en-orb)`} />
      <text
        x="154" y="97"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Nunito Sans, Tajawal, sans-serif"
        fontSize="27"
        fontWeight="900"
      >
        Aa
      </text>

      <path d="M188 30 L192 42 L204 46 L192 50 L188 62 L184 50 L172 46 L184 42 Z" fill="#E58CA8" />
      <path d="M36 112 L39 120 L47 123 L39 126 L36 134 L33 126 L25 123 L33 120 Z" fill="#85CED1" opacity=".85" />
      <circle cx="196" cy="108" r="3.5" fill="#85CED1" opacity=".8" />
      <circle cx="22" cy="42" r="4" fill="#F2B4C8" opacity=".9" />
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
  english: EnglishArtwork,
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
  english:
    "from-rose-100/90 via-[#F4F6FA]/85 to-pink-100/80 dark:from-rose-500/15 dark:via-[#0B1425] dark:to-pink-500/15",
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