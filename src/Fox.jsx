import { useState, useEffect, useRef, useCallback } from 'react';
import './Fox.css';

// Uniform random value in [min, max]
function noise(min, max) {
  return Math.random() * (max - min) + min;
}

export default function Fox() {
  const [blinking, setBlinking] = useState(false);
  const [hovered, setHovered]   = useState(false);

  // DOM refs
  const svgRef      = useRef(null);
  const tailRef     = useRef(null);
  const headRef     = useRef(null);   // micro-drift layer
  const leftEarRef  = useRef(null);
  const rightEarRef = useRef(null);

  // Loop bookkeeping
  const rafRef      = useRef(null);
  const lastTimeRef = useRef(null);
  const blinkTimer  = useRef(null);

  // ── Tail spring state ──────────────────────────────────────────────────
  const tail = useRef({
    angle:       0,
    velocity:    0,
    target:      -8,
    targetTimer: noise(0.6, 1.4),
  });

  // ── Head micro-drift state ─────────────────────────────────────────────
  const head = useRef({
    x: 0,  y: 0,           // current position
    vx: 0, vy: 0,          // velocity
    tx: 0, ty: 0,          // target
    timer: noise(1.2, 3.0),
  });

  // ── Ear twitch state ───────────────────────────────────────────────────
  const ears = useRef({
    left:  { angle: 0, velocity: 0, timer: noise(2.0, 6.0) },
    right: { angle: 0, velocity: 0, timer: noise(3.0, 8.0) },
  });

  // ── Blinking — random interval, occasional double-blink ───────────────
  const scheduleNextBlink = useCallback(() => {
    blinkTimer.current = setTimeout(() => {
      const closeMs = noise(100, 190);
      setBlinking(true);

      setTimeout(() => {
        setBlinking(false);

        if (Math.random() < 0.25) {
          // Double-blink: short open pause then a second close
          setTimeout(() => {
            setBlinking(true);
            setTimeout(() => {
              setBlinking(false);
              scheduleNextBlink();
            }, noise(90, 160));
          }, noise(80, 180));
        } else {
          scheduleNextBlink();
        }
      }, closeMs);
    }, noise(1600, 6200));
  }, []);

  useEffect(() => {
    scheduleNextBlink();
    return () => clearTimeout(blinkTimer.current);
  }, [scheduleNextBlink]);

  // ── Cursor tracking via CSS custom properties ──────────────────────────
  useEffect(() => {
    const onMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const r  = el.getBoundingClientRect();
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth  * 0.45)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      el.style.setProperty('--cursor-x', `${dx * 7}deg`);
      el.style.setProperty('--cursor-y', `${dy * 4}px`);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ── Main RAF loop ──────────────────────────────────────────────────────
  useEffect(() => {
    const loop = (timestamp) => {
      const dt = lastTimeRef.current
        ? Math.min((timestamp - lastTimeRef.current) / 1000, 0.05)
        : 0.016;
      lastTimeRef.current = timestamp;

      // ── Tail spring ──
      const t = tail.current;
      t.targetTimer -= dt;
      if (t.targetTimer <= 0) {
        t.target      = noise(-13, 10);
        t.targetTimer = noise(0.7, 2.2);
      }
      t.velocity += (t.target - t.angle) * 0.11;
      t.velocity *= 0.74;
      t.angle    += t.velocity;
      if (tailRef.current) {
        tailRef.current.style.transform       = `rotate(${t.angle}deg)`;
        tailRef.current.style.transformOrigin = '105px 182px';
      }

      // ── Head micro-drift ──
      const h = head.current;
      h.timer -= dt;
      if (h.timer <= 0) {
        h.tx    = noise(-2.0, 2.0);
        h.ty    = noise(-1.8, 1.8);
        h.timer = noise(1.0, 3.2);
      }
      h.vx += (h.tx - h.x) * 0.055;
      h.vy += (h.ty - h.y) * 0.055;
      h.vx *= 0.82;
      h.vy *= 0.82;
      h.x  += h.vx;
      h.y  += h.vy;
      if (headRef.current) {
        headRef.current.style.transform = `translate(${h.x}px, ${h.y}px)`;
      }

      // ── Ear twitches ──
      for (const side of ['left', 'right']) {
        const ear = ears.current[side];
        ear.timer -= dt;
        if (ear.timer <= 0) {
          // Flick outward: left ear goes negative (tilts left), right positive
          ear.velocity += side === 'left' ? noise(-10, -4) : noise(4, 10);
          ear.timer = noise(2.5, 7.5);
        }
        ear.velocity += (0 - ear.angle) * 0.20; // spring back to rest
        ear.velocity *= 0.60;                    // snappy damping
        ear.angle    += ear.velocity;

        const ref    = side === 'left' ? leftEarRef.current : rightEarRef.current;
        const origin = side === 'left' ? '88px 65px' : '112px 65px';
        if (ref) {
          ref.style.transform       = `rotate(${ear.angle}deg)`;
          ref.style.transformOrigin = origin;
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // ── Click → blink reaction ─────────────────────────────────────────────
  const handleClick = () => {
    clearTimeout(blinkTimer.current);
    setBlinking(true);
    setTimeout(() => {
      setBlinking(false);
      scheduleNextBlink();
    }, noise(140, 240));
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
        width="200"
        height="235"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Animated fox"
        role="img"
      >
        {/* ── Tail — JS spring drives transform ── */}
        <g ref={tailRef}>
          <path
            d="M 105 182 Q 168 172 178 118 Q 184 78 160 66 Q 146 60 142 82
               Q 158 98 153 138 Q 147 168 106 178 Z"
            fill="#D96B28"
          />
          <path
            d="M 142 82 Q 158 98 153 138 Q 147 168 106 178
               Q 134 158 138 122 Q 146 92 136 76 Z"
            fill="#B8541A"
            opacity="0.55"
          />
          <ellipse cx="167" cy="83" rx="16" ry="21" fill="white"   transform="rotate(-28 167 83)" />
          <ellipse cx="164" cy="80" rx="10" ry="13" fill="#F5F0E8" transform="rotate(-28 164 80)" />
        </g>

        {/* ── Body — CSS breathing loop ── */}
        <g className="fox-body">
          <ellipse cx="100" cy="170" rx="47" ry="43" fill="#D96B28" />
          <ellipse cx="100" cy="177" rx="27" ry="27" fill="#F2CB88" />
          <ellipse cx="77"  cy="208" rx="16" ry="9"   fill="#D96B28" />
          <ellipse cx="123" cy="208" rx="16" ry="9"   fill="#D96B28" />
          <ellipse cx="77"  cy="210" rx="11" ry="5.5" fill="#B8541A" opacity="0.6" />
          <ellipse cx="123" cy="210" rx="11" ry="5.5" fill="#B8541A" opacity="0.6" />
        </g>

        {/* ── Head — micro-drift (outer) + cursor-track (inner) ── */}
        <g ref={headRef}>
          <g className="fox-head-cursor">

            {/* Left ear — JS twitch */}
            <g ref={leftEarRef}>
              <polygon points="67,76 53,28 89,65"  fill="#D96B28" />
              <polygon points="69,74 60,37 87,66"  fill="#B84010" />
            </g>

            {/* Right ear — JS twitch */}
            <g ref={rightEarRef}>
              <polygon points="133,76 147,28 111,65" fill="#D96B28" />
              <polygon points="131,74 140,37 113,66" fill="#B84010" />
            </g>

            {/* Head */}
            <ellipse cx="100" cy="96"  rx="40" ry="38" fill="#D96B28" />
            <ellipse cx="100" cy="107" rx="24" ry="21" fill="#F2CB88" />

            {/* Eyes */}
            {!blinking ? (
              <>
                <ellipse cx="84"  cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                <ellipse cx="116" cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                <ellipse cx="84"  cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                <ellipse cx="116" cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                <circle  cx="87"  cy="86" r="2.5"           fill="white"   opacity="0.92" />
                <circle  cx="119" cy="86" r="2.5"           fill="white"   opacity="0.92" />
                <circle  cx="82"  cy="92" r="1.1"           fill="white"   opacity="0.38" />
                <circle  cx="114" cy="92" r="1.1"           fill="white"   opacity="0.38" />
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
            <path d="M 95 109 Q 100 115 105 109" stroke="#1A0C06" strokeWidth="1.5" fill="none" strokeLinecap="round" />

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
          </g>
        </g>
      </svg>
    </div>
  );
}
