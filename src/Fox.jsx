import { useState, useEffect, useRef, useCallback } from 'react';
import './Fox.css';

// Uniform random in [min, max]
function noise(min, max) {
  return Math.random() * (max - min) + min;
}

// Colour palettes — main body, shading, belly/face, ear inner
const PALETTES = {
  default: { main: '#D96B28', dark: '#B8541A', face: '#F2CB88', ear: '#B84010' },
  white:   { main: '#E0D8D0', dark: '#B8B0A8', face: '#F8F4F0', ear: '#B0A8A0' },
  gray:    { main: '#8A8480', dark: '#6A6460', face: '#D0C8C0', ear: '#5A5450' },
  red:     { main: '#C03828', dark: '#901808', face: '#F0B888', ear: '#700808' },
  purple:  { main: '#8858A8', dark: '#683888', face: '#E0C8E8', ear: '#481870' },
  yellow:  { main: '#D4A028', dark: '#A87818', face: '#F8E090', ear: '#806000' },
};

// Accessory SVG — rendered inside the head-cursor layer
function Accessory({ type }) {
  if (!type) return null;
  switch (type) {
    case 'bow':
      return (
        <g>
          {/* Bow tie at neck */}
          <polygon points="88,128 100,136 88,144" fill="#E83858" />
          <polygon points="112,128 100,136 112,144" fill="#E83858" />
          <circle cx="100" cy="136" r="5" fill="#C01838" />
          <polygon points="88,128 100,136 88,144" fill="#FF5070" opacity="0.5" />
        </g>
      );
    case 'hat':
      return (
        <g>
          {/* Cozy beanie */}
          <path d="M 62 72 Q 64 38 100 36 Q 136 38 138 72 Z" fill="#4A80C8" />
          <rect x="60" y="66" width="80" height="12" rx="6" fill="#3A68A8" />
          {/* Stripes */}
          <path d="M 66 60 Q 100 56 134 60" stroke="#82B0E8" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M 68 50 Q 100 46 132 50" stroke="#82B0E8" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
          {/* Pompom */}
          <circle cx="100" cy="34" r="8" fill="#F0F0F0" />
          <circle cx="97"  cy="32" r="4" fill="white"   opacity="0.6" />
        </g>
      );
    case 'scarf':
      return (
        <g>
          {/* Scarf wrap at neck */}
          <path d="M 72 122 Q 100 118 128 122 Q 128 135 100 136 Q 72 135 72 122 Z"
                fill="#E05038" />
          <path d="M 72 122 Q 100 126 128 122" stroke="#C03820" strokeWidth="2"
                fill="none" strokeLinecap="round" opacity="0.5" />
          {/* Scarf tail hanging down left */}
          <path d="M 76 134 Q 70 148 74 162" stroke="#E05038" strokeWidth="10"
                fill="none" strokeLinecap="round" />
          {/* Stripe */}
          <path d="M 72 126 Q 100 122 128 126" stroke="#F07858" strokeWidth="2.5"
                fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      );
    case 'glasses':
      return (
        <g>
          {/* Left lens */}
          <rect x="73" y="82" width="22" height="16" rx="5"
                fill="none" stroke="#6A5040" strokeWidth="2.5" />
          {/* Right lens */}
          <rect x="105" y="82" width="22" height="16" rx="5"
                fill="none" stroke="#6A5040" strokeWidth="2.5" />
          {/* Bridge */}
          <line x1="95" y1="90" x2="105" y2="90"
                stroke="#6A5040" strokeWidth="2.5" />
          {/* Arms */}
          <line x1="73" y1="90" x2="60"  y2="92" stroke="#6A5040" strokeWidth="2" />
          <line x1="127" y1="90" x2="140" y2="92" stroke="#6A5040" strokeWidth="2" />
          {/* Lens tint */}
          <rect x="73" y="82" width="22" height="16" rx="5" fill="#80C8E8" opacity="0.2" />
          <rect x="105" y="82" width="22" height="16" rx="5" fill="#80C8E8" opacity="0.2" />
        </g>
      );
    default:
      return null;
  }
}

export default function Fox({ color = 'default', accessory = null }) {
  const p = PALETTES[color] ?? PALETTES.default;

  const [blinking, setBlinking] = useState(false);
  const [hovered, setHovered]   = useState(false);

  const svgRef      = useRef(null);
  const tailRef     = useRef(null);
  const headRef     = useRef(null);
  const leftEarRef  = useRef(null);
  const rightEarRef = useRef(null);
  const rafRef      = useRef(null);
  const lastTimeRef = useRef(null);
  const blinkTimer  = useRef(null);

  const tail = useRef({ angle: 0, velocity: 0, target: -8, targetTimer: noise(0.6, 1.4) });
  const head = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, timer: noise(1.2, 3.0) });
  const ears = useRef({
    left:  { angle: 0, velocity: 0, timer: noise(2.0, 6.0) },
    right: { angle: 0, velocity: 0, timer: noise(3.0, 8.0) },
  });

  // Random blinking — occasional double-blink
  const scheduleNextBlink = useCallback(() => {
    blinkTimer.current = setTimeout(() => {
      setBlinking(true);
      setTimeout(() => {
        setBlinking(false);
        if (Math.random() < 0.25) {
          setTimeout(() => {
            setBlinking(true);
            setTimeout(() => { setBlinking(false); scheduleNextBlink(); }, noise(90, 160));
          }, noise(80, 180));
        } else {
          scheduleNextBlink();
        }
      }, noise(100, 190));
    }, noise(1600, 6200));
  }, []);

  useEffect(() => {
    scheduleNextBlink();
    return () => clearTimeout(blinkTimer.current);
  }, [scheduleNextBlink]);

  // Cursor tracking via CSS custom properties
  useEffect(() => {
    const onMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const r  = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width  / 2)) / (window.innerWidth  * 0.45)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top  + r.height / 2)) / (window.innerHeight * 0.45)));
      el.style.setProperty('--cursor-x', `${dx * 7}deg`);
      el.style.setProperty('--cursor-y', `${dy * 4}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // RAF loop — tail spring, head micro-drift, ear twitches
  useEffect(() => {
    const loop = (ts) => {
      const dt = lastTimeRef.current ? Math.min((ts - lastTimeRef.current) / 1000, 0.05) : 0.016;
      lastTimeRef.current = ts;

      // Tail
      const t = tail.current;
      t.targetTimer -= dt;
      if (t.targetTimer <= 0) { t.target = noise(-13, 10); t.targetTimer = noise(0.7, 2.2); }
      t.velocity += (t.target - t.angle) * 0.11;
      t.velocity *= 0.74;
      t.angle    += t.velocity;
      if (tailRef.current) {
        tailRef.current.style.transform       = `rotate(${t.angle}deg)`;
        tailRef.current.style.transformOrigin = '105px 182px';
      }

      // Head micro-drift
      const h = head.current;
      h.timer -= dt;
      if (h.timer <= 0) { h.tx = noise(-2.0, 2.0); h.ty = noise(-1.8, 1.8); h.timer = noise(1.0, 3.2); }
      h.vx += (h.tx - h.x) * 0.055; h.vx *= 0.82; h.x += h.vx;
      h.vy += (h.ty - h.y) * 0.055; h.vy *= 0.82; h.y += h.vy;
      if (headRef.current) headRef.current.style.transform = `translate(${h.x}px, ${h.y}px)`;

      // Ear twitches
      for (const side of ['left', 'right']) {
        const ear = ears.current[side];
        ear.timer -= dt;
        if (ear.timer <= 0) {
          ear.velocity += side === 'left' ? noise(-10, -4) : noise(4, 10);
          ear.timer = noise(2.5, 7.5);
        }
        ear.velocity += (0 - ear.angle) * 0.20;
        ear.velocity *= 0.60;
        ear.angle    += ear.velocity;
        const ref    = side === 'left' ? leftEarRef.current : rightEarRef.current;
        const origin = side === 'left' ? '88px 65px' : '112px 65px';
        if (ref) { ref.style.transform = `rotate(${ear.angle}deg)`; ref.style.transformOrigin = origin; }
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleClick = () => {
    clearTimeout(blinkTimer.current);
    setBlinking(true);
    setTimeout(() => { setBlinking(false); scheduleNextBlink(); }, noise(140, 240));
  };

  return (
    <div
      className={`fox-container${hovered ? ' fox-hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 200 235"
        width="160"
        height="188"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Oli the fox"
        role="img"
      >
        {/* Tail */}
        <g ref={tailRef}>
          <path d="M 105 182 Q 168 172 178 118 Q 184 78 160 66 Q 146 60 142 82
                   Q 158 98 153 138 Q 147 168 106 178 Z"
                fill={p.main} />
          <path d="M 142 82 Q 158 98 153 138 Q 147 168 106 178
                   Q 134 158 138 122 Q 146 92 136 76 Z"
                fill={p.dark} opacity="0.55" />
          <ellipse cx="167" cy="83" rx="16" ry="21" fill="white"   transform="rotate(-28 167 83)" />
          <ellipse cx="164" cy="80" rx="10" ry="13" fill="#F5F0E8" transform="rotate(-28 164 80)" />
        </g>

        {/* Body — CSS breathing */}
        <g className="fox-body">
          <ellipse cx="100" cy="170" rx="47" ry="43" fill={p.main} />
          <ellipse cx="100" cy="177" rx="27" ry="27" fill={p.face} />
          <ellipse cx="77"  cy="208" rx="16" ry="9"   fill={p.main} />
          <ellipse cx="123" cy="208" rx="16" ry="9"   fill={p.main} />
          <ellipse cx="77"  cy="210" rx="11" ry="5.5" fill={p.dark} opacity="0.6" />
          <ellipse cx="123" cy="210" rx="11" ry="5.5" fill={p.dark} opacity="0.6" />
        </g>

        {/* Head — micro-drift outer, cursor-track inner */}
        <g ref={headRef}>
          <g className="fox-head-cursor">

            {/* Left ear */}
            <g ref={leftEarRef}>
              <polygon points="67,76 53,28 89,65"  fill={p.main} />
              <polygon points="69,74 60,37 87,66"  fill={p.ear}  />
            </g>

            {/* Right ear */}
            <g ref={rightEarRef}>
              <polygon points="133,76 147,28 111,65" fill={p.main} />
              <polygon points="131,74 140,37 113,66" fill={p.ear}  />
            </g>

            {/* Head */}
            <ellipse cx="100" cy="96"  rx="40" ry="38" fill={p.main} />
            <ellipse cx="100" cy="107" rx="24" ry="21" fill={p.face} />

            {/* Eyes */}
            {!blinking ? (
              <>
                <ellipse cx="84"  cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                <ellipse cx="116" cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                <ellipse cx="84"  cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                <ellipse cx="116" cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                <circle  cx="87"  cy="86" r="2.5"  fill="white" opacity="0.92" />
                <circle  cx="119" cy="86" r="2.5"  fill="white" opacity="0.92" />
                <circle  cx="82"  cy="92" r="1.1"  fill="white" opacity="0.38" />
                <circle  cx="114" cy="92" r="1.1"  fill="white" opacity="0.38" />
              </>
            ) : (
              <>
                <path d="M 75 89 Q 84 82 93 89"   stroke="#1A0C06" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 107 89 Q 116 82 125 89" stroke="#1A0C06" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            )}

            {/* Nose */}
            <ellipse cx="100"  cy="104" rx="5.5" ry="4"   fill="#1A0C06" />
            <ellipse cx="98.5" cy="103" rx="1.8" ry="1.2" fill="#4A2010" />

            {/* Mouth */}
            <path d="M 95 109 Q 100 115 105 109"
                  stroke="#1A0C06" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Cheek blush */}
            <ellipse cx="74"  cy="100" rx="9" ry="5.5" fill="#E06A50" opacity="0.32" />
            <ellipse cx="126" cy="100" rx="9" ry="5.5" fill="#E06A50" opacity="0.32" />

            {/* Whiskers */}
            <line x1="57"  y1="101" x2="87"  y2="105" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />
            <line x1="57"  y1="107" x2="87"  y2="107" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />
            <line x1="57"  y1="113" x2="87"  y2="110" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />
            <line x1="143" y1="101" x2="113" y2="105" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />
            <line x1="143" y1="107" x2="113" y2="107" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />
            <line x1="143" y1="113" x2="113" y2="110" stroke="#1A0C06" strokeWidth="0.8" opacity="0.45" />

            {/* Accessory overlay */}
            <Accessory type={accessory} />
          </g>
        </g>
      </svg>
    </div>
  );
}
