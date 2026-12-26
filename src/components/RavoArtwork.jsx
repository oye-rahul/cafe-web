import React from 'react';

/* Stacked retro RAVO KAFE logo mark (with coffee bean inside the O and curved baseline under KAFE) */
export function RavoLogo({ color = '#1B3B2B', beanColor = '#E1A143', size = 'sm' }) {
  const dims =
    size === 'lg'
      ? { width: 250, height: 174 }
      : size === 'cup'
        ? { width: 110, height: 78 }
        : { width: 72, height: 48 };

  return (
    <svg
      width={dims.width}
      height={dims.height}
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ravo Kafe"
    >
      {/* RAV */}
      <text
        x="10"
        y="52"
        fill={color}
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="900"
        fontSize="50"
        letterSpacing="-2"
      >
        RAV
      </text>
      {/* Coffee Bean replacing O */}
      <g transform="translate(138, 34) rotate(18)">
        <ellipse cx="0" cy="0" rx="18" ry="24" fill={color} />
        <path
          d="M0 -21 C-6 -7, 6 7, 0 21"
          stroke={beanColor === 'cutout' ? '#1B3B2B' : beanColor}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>
      {/* KAFE */}
      <text
        x="10"
        y="102"
        fill={color}
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="900"
        fontSize="52"
        letterSpacing="-1.5"
      >
        KAFE
      </text>
      {/* Curved playful underline swash */}
      <path
        d="M12 108 Q 52 117, 94 108 T 165 109"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* Circular rotating stamp badge */
export function RotatingStamp({
  text = 'FRESH ROASTED • RAVO KAFE • ',
  bg = '#E1A143',
  fg = '#1B3B2B',
  size = 86,
}) {
  const id = React.useId().replace(/:/g, '');
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: bg,
        border: `2px solid ${fg}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        boxShadow: '0 6px 16px rgba(27,59,43,0.18)',
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="spin-slow"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <path
            id={`circlePath-${id}`}
            d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
          />
        </defs>
        <text
          fill={fg}
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="1.6"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          <textPath href={`#circlePath-${id}`}>{text}</textPath>
        </text>
      </svg>
      <svg width={size * 0.34} height={size * 0.34} viewBox="0 0 32 32">
        <g transform="translate(16,16) rotate(22)">
          <ellipse cx="0" cy="0" rx="9" ry="12.5" fill={fg} />
          <path
            d="M0 -11 C-3 -3, 3 3, 0 11"
            stroke={bg}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}

/* Detailed Coffee Bean graphic */
export function CoffeeBean({ size = 28, rotate = 20, style = {} }) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 40 50"
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <defs>
        <radialGradient id="beanGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6D4325" />
          <stop offset="65%" stopColor="#3B2110" />
          <stop offset="100%" stopColor="#1F1006" />
        </radialGradient>
      </defs>
      <ellipse
        cx="20"
        cy="25"
        rx="16"
        ry="21"
        fill="url(#beanGrad)"
        filter="drop-shadow(0 4px 5px rgba(0,0,0,0.28))"
      />
      <ellipse cx="14" cy="15" rx="4" ry="7" fill="rgba(255,255,255,0.14)" />
      <path
        d="M20 6 C14 17, 26 32, 20 44"
        stroke="#160A03"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* Hero Takeaway Cup Image */
export function HeroCupIllustration({ className = '', style = {} }) {
  return (
    <img
      src="/images/hero-cup.png"
      alt="Takeaway coffee cup with kraft sleeve"
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block',
        filter: 'drop-shadow(0 18px 28px rgba(10, 25, 17, 0.36))',
        ...style,
      }}
    />
  );
}

/* Usual crumpled plain coffee cup with "Rachel?" scribbled on it */
export function UsualCupIllustration({ width = 205, height = 262 }) {
  return (
    <svg
      viewBox="0 0 180 230"
      width={width}
      height={height}
      fill="none"
      style={{ maxWidth: '34vw', maxHeight: '100%' }}
    >
      <defs>
        <linearGradient id="whitePaper" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DCDCD8" />
          <stop offset="35%" stopColor="#F8F8F6" />
          <stop offset="75%" stopColor="#EAEAE5" />
          <stop offset="100%" stopColor="#C9C9C3" />
        </linearGradient>
        <linearGradient id="kraftSleeve" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C5E44" />
          <stop offset="40%" stopColor="#A68262" />
          <stop offset="100%" stopColor="#6D5139" />
        </linearGradient>
        <filter id="usualShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#07120C" floodOpacity="0.4" />
        </filter>
      </defs>
      <g transform="rotate(5 90 115)" filter="url(#usualShadow)">
        {/* Paper body with slight dent */}
        <path
          d="M42 54 L56 200 C60 210, 120 210, 124 200 L138 54 Z"
          fill="url(#whitePaper)"
        />
        {/* Dent shading */}
        <path
          d="M57 156 Q 74 176, 62 198 L 116 198 Q 105 170, 122 156 Z"
          fill="rgba(0,0,0,0.06)"
        />
        {/* Kraft sleeve */}
        <path
          d="M47 104 L52 162 C64 168, 116 168, 128 162 L133 104 C118 109, 62 109, 47 104 Z"
          fill="url(#kraftSleeve)"
        />
        {/* Corrugated lines on sleeve */}
        <path d="M56 108 L59 163 M68 110 L70 165 M82 111 L83 166 M96 111 L95 166 M110 110 L108 165 M122 108 L119 163" stroke="rgba(50,30,15,0.18)" strokeWidth="1.2" />

        {/* Handwritten marker "Rachel?" */}
        <text
          x="63"
          y="85"
          fill="#2B2B2B"
          fontFamily="Caveat, cursive"
          fontWeight="700"
          fontSize="21"
          transform="rotate(-6 88 80)"
        >
          Rachel?
        </text>

        {/* Black plastic lid */}
        <path d="M35 50 C35 45, 145 45, 145 50 L143 58 C143 62, 37 62, 37 58 Z" fill="#1D1D1D" />
        <path d="M40 46 L46 31 C50 28, 130 28, 134 31 L140 46 Z" fill="#2A2A2A" />
        <ellipse cx="90" cy="31" rx="44" ry="6.5" fill="#353535" stroke="#141414" strokeWidth="1" />
      </g>
    </svg>
  );
}

/* Overhanging Drink / Bake Artworks for Menu Cards & Mood Card */
export function DrinkArtwork({ type = 'latte', size = 148 }) {
  switch (type) {
    case 'flat-white':
      return (
        <img
          src="/images/menu-flat-white.png"
          alt="Flat White in green ceramic cup"
          style={{
            width: size,
            height: size * 0.91,
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 16px 22px rgba(10, 25, 17, 0.28))',
          }}
        />
      );

    case 'dark-mocha':
      return (
        <img
          src="/images/menu-dark-mocha.png"
          alt="Dark Mocha in double-wall glass"
          style={{
            width: size,
            height: size * 0.91,
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 16px 22px rgba(10, 25, 17, 0.24))',
          }}
        />
      );

    case 'cold-brew':
      return (
        <img
          src="/images/mood-iced-coffee.png"
          alt="Iced coffee with cold foam and ice"
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 16px 24px rgba(7, 18, 12, 0.36))',
          }}
        />
      );

    case 'pistachio-cloud':
      return (
        <svg viewBox="0 0 180 180" width={size} height={size} fill="none">
          <defs>
            <linearGradient id="pistachioGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B8D49E" />
              <stop offset="35%" stopColor="#8DB672" />
              <stop offset="55%" stopColor="#6D4023" />
              <stop offset="100%" stopColor="#3B1D0E" />
            </linearGradient>
            <filter id="pDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#0A1911" floodOpacity="0.32" />
            </filter>
          </defs>
          <g filter="url(#pDrop)">
            <path d="M42 28 L54 154 C55 162, 125 162, 126 154 L138 28 Z" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" />
            <path d="M46 44 L55 150 C56 156, 124 156, 125 150 L134 44 Z" fill="url(#pistachioGrad)" />
            {/* Whipped pistachio foam */}
            <ellipse cx="90" cy="43" rx="44" ry="12" fill="#CFE3B9" />
            <circle cx="78" cy="42" r="2.2" fill="#52783B" />
            <circle cx="98" cy="45" r="2" fill="#52783B" />
            <circle cx="88" cy="39" r="1.6" fill="#52783B" />
            <rect x="64" y="64" width="24" height="22" rx="4" fill="rgba(255,255,255,0.3)" transform="rotate(-10 76 75)" />
            <rect x="92" y="68" width="22" height="20" rx="4" fill="rgba(255,255,255,0.25)" transform="rotate(14 103 78)" />
            <ellipse cx="90" cy="28" rx="48" ry="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'iced-latte':
      return (
        <svg viewBox="0 0 180 180" width={size} height={size} fill="none">
          <defs>
            <linearGradient id="oatSwirl" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#65371A" />
              <stop offset="40%" stopColor="#B88B61" />
              <stop offset="100%" stopColor="#EFE6D5" />
            </linearGradient>
            <filter id="ilDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#132218" floodOpacity="0.24" />
            </filter>
          </defs>
          <g filter="url(#ilDrop)">
            <path d="M42 28 L54 154 C55 162, 125 162, 126 154 L138 28 Z" fill="rgba(255,255,255,0.25)" stroke="rgba(255,255,255,0.85)" strokeWidth="2.5" />
            <path d="M46 46 L55 150 C56 156, 124 156, 125 150 L134 46 Z" fill="url(#oatSwirl)" />
            <rect x="60" y="48" width="24" height="22" rx="4" fill="rgba(255,255,255,0.42)" transform="rotate(-12 72 59)" />
            <rect x="92" y="52" width="24" height="22" rx="4" fill="rgba(255,255,255,0.38)" transform="rotate(15 104 63)" />
            <ellipse cx="90" cy="28" rx="48" ry="11" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'pastel-de-nata':
      return (
        <svg viewBox="0 0 180 140" width={size} height={size * 0.78} fill="none">
          <defs>
            <radialGradient id="tartCustard" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FAD074" />
              <stop offset="75%" stopColor="#DE922B" />
              <stop offset="100%" stopColor="#9C5114" />
            </radialGradient>
            <filter id="tartDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#132218" floodOpacity="0.28" />
            </filter>
          </defs>
          <g filter="url(#tartDrop)">
            <ellipse cx="90" cy="96" rx="74" ry="26" fill="#F2EFE4" stroke="#D7D0BF" strokeWidth="2" />
            {/* Tart 1 */}
            <g transform="translate(26, 34)">
              <path d="M6 26 L16 52 C24 60, 62 60, 70 52 L80 26 Z" fill="#BC7226" />
              <ellipse cx="43" cy="26" rx="38" ry="16" fill="#DA8F34" stroke="#854513" strokeWidth="1.5" />
              <ellipse cx="43" cy="25" rx="29" ry="12" fill="url(#tartCustard)" />
              <ellipse cx="35" cy="23" rx="6" ry="3" fill="#462007" opacity="0.7" />
              <ellipse cx="52" cy="27" rx="5" ry="2.4" fill="#3B1904" opacity="0.6" />
            </g>
            {/* Tart 2 */}
            <g transform="translate(74, 46)">
              <path d="M6 26 L16 52 C24 60, 62 60, 70 52 L80 26 Z" fill="#C47829" />
              <ellipse cx="43" cy="26" rx="38" ry="16" fill="#DF963A" stroke="#854513" strokeWidth="1.5" />
              <ellipse cx="43" cy="25" rx="29" ry="12" fill="url(#tartCustard)" />
              <ellipse cx="40" cy="25" rx="7" ry="3" fill="#462007" opacity="0.72" />
              <ellipse cx="55" cy="21" rx="4.5" ry="2" fill="#3B1904" opacity="0.6" />
            </g>
          </g>
        </svg>
      );

    case 'pao-de-queijo':
      return (
        <svg viewBox="0 0 180 140" width={size} height={size * 0.78} fill="none">
          <defs>
            <radialGradient id="cheeseBread" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#F5D388" />
              <stop offset="70%" stopColor="#D6943B" />
              <stop offset="100%" stopColor="#9E5E18" />
            </radialGradient>
            <filter id="pdqDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#132218" floodOpacity="0.25" />
            </filter>
          </defs>
          <g filter="url(#pdqDrop)">
            <ellipse cx="90" cy="96" rx="70" ry="24" fill="#F2EFE4" stroke="#D7D0BF" strokeWidth="2" />
            <ellipse cx="64" cy="76" rx="26" ry="22" fill="url(#cheeseBread)" />
            <ellipse cx="112" cy="74" rx="25" ry="21" fill="url(#cheeseBread)" />
            <ellipse cx="88" cy="88" rx="27" ry="22" fill="url(#cheeseBread)" />
            <path d="M55 68 Q64 62, 72 70" stroke="#854513" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M80 80 Q88 74, 96 82" stroke="#854513" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          </g>
        </svg>
      );

    case 'cardamom-knot':
      return (
        <svg viewBox="0 0 180 140" width={size} height={size * 0.78} fill="none">
          <defs>
            <radialGradient id="knotGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#E6AE5B" />
              <stop offset="70%" stopColor="#B86E24" />
              <stop offset="100%" stopColor="#7C4110" />
            </radialGradient>
            <filter id="knotDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#132218" floodOpacity="0.25" />
            </filter>
          </defs>
          <g filter="url(#knotDrop)">
            <ellipse cx="90" cy="96" rx="70" ry="24" fill="#F2EFE4" stroke="#D7D0BF" strokeWidth="2" />
            <ellipse cx="90" cy="76" rx="46" ry="30" fill="url(#knotGrad)" />
            <path d="M54 74 C66 56, 94 56, 118 76" stroke="#6D370C" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            <path d="M62 86 C82 68, 108 72, 124 86" stroke="#6D370C" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
            <circle cx="76" cy="64" r="2.5" fill="#FAF8F0" />
            <circle cx="96" cy="62" r="2.5" fill="#FAF8F0" />
            <circle cx="106" cy="73" r="2.2" fill="#FAF8F0" />
            <circle cx="84" cy="79" r="2.5" fill="#FAF8F0" />
          </g>
        </svg>
      );

    case 'latte':
    default:
      return (
        <img
          src="/images/menu-latte.png"
          alt="The Ravo Latte in cream ceramic cup and saucer"
          style={{
            width: size,
            height: size * 0.91,
            objectFit: 'contain',
            display: 'block',
            filter: 'drop-shadow(0 16px 22px rgba(7, 18, 12, 0.34))',
          }}
        />
      );
  }
}

/* Craft Coffee Bean Bag for "Every bag has a passport" */
export function CoffeeBagIllustration({ origin }) {
  return (
    <img
      src="/images/coffee-bag.png"
      alt={`${origin?.country || 'House'} roast coffee bag`}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'contain',
        display: 'block',
        transform: 'rotate(-2deg)',
        filter: 'drop-shadow(6px 18px 24px rgba(10, 25, 17, 0.36))',
      }}
    />
  );
}

/* Illustrated Cozy Editorial Polaroid Scenes for Polaroids 2–5 */
export function PolaroidIllustration({ scene }) {
  switch (scene) {
    case 'window-seat':
      return (
        <svg viewBox="0 0 200 220" width="100%" height="100%">
          <defs>
            <linearGradient id="sunWindow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FAF6E8" />
              <stop offset="100%" stopColor="#D7E0CB" />
            </linearGradient>
          </defs>
          <rect width="200" height="220" fill="#1D3E2D" />
          {/* Sunlit window */}
          <rect x="24" y="16" width="106" height="118" fill="url(#sunWindow)" rx="3" />
          <line x1="77" y1="16" x2="77" y2="134" stroke="#1D3E2D" strokeWidth="4" />
          <line x1="24" y1="74" x2="130" y2="74" stroke="#1D3E2D" strokeWidth="4" />
          {/* Sunlight ray across floor/bench */}
          <polygon points="24,134 130,134 190,220 40,220" fill="rgba(250, 240, 200, 0.14)" />
          {/* Wooden bench */}
          <rect x="14" y="150" width="132" height="18" rx="4" fill="#A96E3B" />
          <rect x="24" y="168" width="10" height="44" fill="#7D4C22" />
          <rect x="122" y="168" width="10" height="44" fill="#7D4C22" />
          {/* Small round table & latte */}
          <ellipse cx="160" cy="156" rx="28" ry="8" fill="#DFD7C4" />
          <rect x="157" y="164" width="6" height="52" fill="#142A1E" />
          <rect x="151" y="140" width="18" height="14" rx="4" fill="#FAF6EE" />
          {/* Hanging amber pendant */}
          <line x1="164" y1="0" x2="164" y2="54" stroke="#102218" strokeWidth="2" />
          <path d="M148 66 C148 54, 180 54, 180 66 Z" fill="#E1A143" />
          <circle cx="164" cy="68" r="5" fill="#FFF3C4" />
        </svg>
      );

    case 'cafe-dog':
      return (
        <svg viewBox="0 0 200 220" width="100%" height="100%">
          <rect width="200" height="220" fill="#CFD7BE" />
          {/* Green shop facade behind */}
          <rect x="0" y="0" width="200" height="148" fill="#214634" />
          <rect x="16" y="18" width="168" height="96" fill="#2E5944" stroke="#163023" strokeWidth="4" />
          {/* Awning stripe */}
          <path d="M0 0 L200 0 L200 26 L0 26 Z" fill="#1B3B2B" />
          {/* Sidewalk */}
          <rect x="0" y="148" width="200" height="72" fill="#B8BCA9" />
          {/* Bistro table */}
          <ellipse cx="148" cy="146" rx="36" ry="9" fill="#F2F0E6" />
          <rect x="145" y="155" width="6" height="55" fill="#1B3B2B" />
          {/* Takeaway cups on table */}
          <rect x="130" y="124" width="14" height="20" rx="2" fill="#1B3B2B" />
          <rect x="128" y="121" width="18" height="4" rx="2" fill="#F2F0E6" />
          <rect x="152" y="126" width="14" height="18" rx="2" fill="#E1A143" />
          {/* Golden Retriever sitting happily */}
          <ellipse cx="78" cy="170" rx="26" ry="34" fill="#DDA04B" />
          <circle cx="78" cy="122" r="22" fill="#E7AD5B" />
          <ellipse cx="59" cy="124" rx="7" ry="15" fill="#C2812E" transform="rotate(12 59 124)" />
          <ellipse cx="97" cy="124" rx="7" ry="15" fill="#C2812E" transform="rotate(-12 97 124)" />
          <circle cx="70" cy="118" r="3" fill="#23160C" />
          <circle cx="86" cy="118" r="3" fill="#23160C" />
          <ellipse cx="78" cy="126" rx="5" ry="3.5" fill="#23160C" />
          <path d="M73 132 Q78 139, 83 132" stroke="#23160C" strokeWidth="2" fill="#E87A6D" />
          {/* Green collar */}
          <rect x="64" y="140" width="28" height="6" rx="3" fill="#1B3B2B" />
        </svg>
      );

    case 'pastries':
      return (
        <svg viewBox="0 0 200 220" width="100%" height="100%">
          <rect width="200" height="220" fill="#EAE6D9" />
          {/* Sage tiled counter */}
          <polygon points="0,108 200,88 200,220 0,220" fill="#829E88" />
          <line x1="0" y1="145" x2="200" y2="128" stroke="#6E8B74" strokeWidth="1.5" />
          <line x1="0" y1="184" x2="200" y2="170" stroke="#6E8B74" strokeWidth="1.5" />
          <line x1="65" y1="100" x2="50" y2="220" stroke="#6E8B74" strokeWidth="1.5" />
          <line x1="135" y1="94" x2="125" y2="220" stroke="#6E8B74" strokeWidth="1.5" />
          {/* Baking Tray */}
          <polygon points="24,116 172,102 184,158 32,174" fill="#F6F3EA" stroke="#CFC7B4" strokeWidth="2" />
          {/* Croissants & Pastel de Nata */}
          <ellipse cx="64" cy="134" rx="22" ry="12" fill="#D4882E" transform="rotate(-10 64 134)" />
          <ellipse cx="106" cy="126" rx="22" ry="12" fill="#DE963B" transform="rotate(-6 106 126)" />
          <ellipse cx="146" cy="122" rx="18" ry="11" fill="#C97C24" />
          <ellipse cx="80" cy="154" rx="17" ry="10" fill="#E39D3E" />
          <ellipse cx="80" cy="153" rx="11" ry="6" fill="#F8C864" />
          <ellipse cx="128" cy="148" rx="17" ry="10" fill="#E39D3E" />
          <ellipse cx="128" cy="147" rx="11" ry="6" fill="#F8C864" />
          {/* Morning sunlight window frame */}
          <rect x="16" y="14" width="168" height="72" fill="#F8F5EA" opacity="0.65" />
        </svg>
      );

    case 'friends':
    default:
      return (
        <svg viewBox="0 0 200 220" width="100%" height="100%">
          {/* Warm wooden table */}
          <rect width="200" height="220" fill="#B68352" />
          <line x1="0" y1="50" x2="200" y2="50" stroke="#9B6A3C" strokeWidth="1.5" opacity="0.5" />
          <line x1="0" y1="115" x2="200" y2="115" stroke="#9B6A3C" strokeWidth="1.5" opacity="0.5" />
          <line x1="0" y1="175" x2="200" y2="175" stroke="#9B6A3C" strokeWidth="1.5" opacity="0.5" />
          {/* Arms reaching in */}
          <path d="M0 30 L68 82" stroke="#1B3B2B" strokeWidth="26" strokeLinecap="round" />
          <path d="M200 38 L134 86" stroke="#3C5E4B" strokeWidth="26" strokeLinecap="round" />
          <path d="M18 220 L74 146" stroke="#D9A86C" strokeWidth="24" strokeLinecap="round" />
          <path d="M186 220 L132 146" stroke="#1B3B2B" strokeWidth="24" strokeLinecap="round" />
          {/* Four Coffee Cups Clinking in Center */}
          <g>
            <circle cx="76" cy="92" r="24" fill="#F2F0E6" />
            <circle cx="76" cy="92" r="18" fill="#C27D38" />
            <circle cx="76" cy="92" r="7" fill="#FAF6EE" />
          </g>
          <g>
            <circle cx="124" cy="94" r="24" fill="#1B3B2B" />
            <circle cx="124" cy="94" r="18" fill="#BA722C" />
            <circle cx="124" cy="94" r="6" fill="#FAF6EE" />
          </g>
          <g>
            <circle cx="80" cy="136" r="23" fill="#E6DEC8" />
            <circle cx="80" cy="136" r="17" fill="#5D331B" />
          </g>
          <g>
            <circle cx="122" cy="138" r="23" fill="#F2F0E6" />
            <circle cx="122" cy="138" r="17" fill="#D49448" />
            <circle cx="122" cy="138" r="6" fill="#FAF6EE" />
          </g>
        </svg>
      );
  }
}

/* Smooth Wavy Divider between sections */
export function WaveDivider({ topColor, bottomColor, flip = false }) {
  return (
    <div
      className="wave-divider"
      style={{
        backgroundColor: topColor,
        transform: flip ? 'scaleX(-1)' : undefined,
      }}
    >
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
        <path
          d="M0,22 C240,46 420,4 720,24 C1020,44 1220,8 1440,26 L1440,48 L0,48 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
