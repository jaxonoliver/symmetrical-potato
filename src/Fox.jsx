import { useState, useEffect, useRef, useCallback } from 'react';
import './Fox.css';

export default function Fox() {
  const [blinking, setBlinking] = useState(false);
  const [hovered, setHovered] = useState(false);
  const svgRef = useRef(null);
  const blinkTimerRef = useRef(null);

  // Random blinking — not fixed timing
  const scheduleNextBlink = useCallback(() => {
    const delay = 1800 + Math.random() * 4500;
    blinkTimerRef.current = setTimeout(() => {
      setBlinking(true);
      setTimeout(() => {
        setBlinking(false);
        scheduleNextBlink();
      }, 140);
    }, delay);
  }, []);

  useEffect(() => {
    scheduleNextBlink();
    return () => clearTimeout(blinkTimerRef.current);
  }, [scheduleNextBlink]);

  // Cursor tracking → update CSS custom props on the SVG element
  useEffect(() => {
    const handleMouseMove = (e) => {
      const el = svgRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      el.style.setProperty('--cursor-x', `${dx * 7}deg`);
      el.style.setProperty('--cursor-y', `${dy * 4}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Click → blink reaction
  const handleClick = () => {
    clearTimeout(blinkTimerRef.current);
    setBlinking(true);
    setTimeout(() => {
      setBlinking(false);
      scheduleNextBlink();
    }, 210);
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
        {/* ── Tail (behind body, sways side-to-side) ── */}
        <g className="fox-tail">
          {/* Main tail mass */}
          <path
            d="M 105 182 Q 168 172 178 118 Q 184 78 160 66 Q 146 60 142 82
               Q 158 98 153 138 Q 147 168 106 178 Z"
            fill="#D96B28"
          />
          {/* Inner shading */}
          <path
            d="M 142 82 Q 158 98 153 138 Q 147 168 106 178
               Q 134 158 138 122 Q 146 92 136 76 Z"
            fill="#B8541A"
            opacity="0.55"
          />
          {/* Fluffy white tip */}
          <ellipse
            cx="167"
            cy="83"
            rx="16"
            ry="21"
            fill="white"
            transform="rotate(-28 167 83)"
          />
          <ellipse
            cx="164"
            cy="80"
            rx="10"
            ry="13"
            fill="#F5F0E8"
            transform="rotate(-28 164 80)"
          />
        </g>

        {/* ── Body (breathing scale) ── */}
        <g className="fox-body">
          <ellipse cx="100" cy="170" rx="47" ry="43" fill="#D96B28" />
          {/* Belly */}
          <ellipse cx="100" cy="177" rx="27" ry="27" fill="#F2CB88" />
          {/* Front paws */}
          <ellipse cx="77"  cy="208" rx="16" ry="9"   fill="#D96B28" />
          <ellipse cx="123" cy="208" rx="16" ry="9"   fill="#D96B28" />
          <ellipse cx="77"  cy="210" rx="11" ry="5.5" fill="#B8541A" opacity="0.6" />
          <ellipse cx="123" cy="210" rx="11" ry="5.5" fill="#B8541A" opacity="0.6" />
        </g>

        {/* ── Head group ──
             Outer <g> carries the gentle idle bob (CSS animation).
             Inner <g> carries cursor-tracking (CSS custom-prop transition).
             Transforms compose naturally through nesting. ── */}
        <g className="fox-head-bob">
          <g className="fox-head-cursor">

            {/* Left ear */}
            <polygon points="67,76 53,28 89,65"  fill="#D96B28" />
            <polygon points="69,74 60,37 87,66"  fill="#B84010" />
            {/* Right ear */}
            <polygon points="133,76 147,28 111,65" fill="#D96B28" />
            <polygon points="131,74 140,37 113,66" fill="#B84010" />

            {/* Head */}
            <ellipse cx="100" cy="96" rx="40" ry="38" fill="#D96B28" />

            {/* Face white patch */}
            <ellipse cx="100" cy="107" rx="24" ry="21" fill="#F2CB88" />

            {/* Eyes */}
            {!blinking ? (
              <>
                {/* Sclera area / pupil */}
                <ellipse cx="84"  cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                <ellipse cx="116" cy="89" rx="8.5" ry="9"   fill="#1A0C06" />
                {/* Warm iris ring */}
                <ellipse cx="84"  cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                <ellipse cx="116" cy="90" rx="5"   ry="5.5" fill="#3A1606" />
                {/* Primary shine */}
                <circle  cx="87"  cy="86" r="2.5"           fill="white"   opacity="0.92" />
                <circle  cx="119" cy="86" r="2.5"           fill="white"   opacity="0.92" />
                {/* Secondary soft shine */}
                <circle  cx="82"  cy="92" r="1.1"           fill="white"   opacity="0.38" />
                <circle  cx="114" cy="92" r="1.1"           fill="white"   opacity="0.38" />
              </>
            ) : (
              <>
                {/* Closed-eye curves */}
                <path d="M 75 89 Q 84 82 93 89" stroke="#1A0C06" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 107 89 Q 116 82 125 89" stroke="#1A0C06" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              </>
            )}

            {/* Nose */}
            <ellipse cx="100" cy="104" rx="5.5" ry="4"   fill="#1A0C06" />
            <ellipse cx="98.5" cy="103" rx="1.8" ry="1.2" fill="#4A2010" />

            {/* Mouth */}
            <path
              d="M 95 109 Q 100 115 105 109"
              stroke="#1A0C06"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />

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
