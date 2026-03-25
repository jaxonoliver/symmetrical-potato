// SVG furniture pieces — each returns a <g> sized to fit a bounding box.
// Keep colours warm/pastel so they blend with the room palette.

export const FURNITURE_DEFS = {

  bed: {
    w: 100, h: 70,
    render: () => (
      <g>
        {/* Frame */}
        <rect x="0" y="16" width="100" height="54" rx="5" fill="#9A7A6A" />
        {/* Headboard */}
        <rect x="0" y="0"  width="100" height="24" rx="5" fill="#B09080" />
        {/* Blanket */}
        <rect x="4" y="44" width="92" height="24" rx="4" fill="#D4B8A0" />
        <rect x="4" y="44" width="92" height="8"  rx="3" fill="#E0C8B0" />
        {/* Pillows */}
        <rect x="8"  y="22" width="36" height="20" rx="5" fill="#F8F0E8" />
        <rect x="56" y="22" width="36" height="20" rx="5" fill="#F8F0E8" />
      </g>
    ),
  },

  lamp: {
    w: 42, h: 90,
    render: () => (
      <g>
        {/* Shade */}
        <path d="M 6 24 L 36 24 L 30 2 L 12 2 Z" fill="#F0DDB0" />
        <ellipse cx="21" cy="24" rx="15" ry="5" fill="#D8C090" />
        {/* Glow */}
        <ellipse cx="21" cy="22" rx="12" ry="4" fill="#FFFBE0" opacity="0.7" />
        {/* Pole */}
        <rect x="19" y="24" width="4" height="54" fill="#C4A070" />
        {/* Base */}
        <ellipse cx="21" cy="80" rx="12" ry="7" fill="#A88060" />
      </g>
    ),
  },

  plant: {
    w: 52, h: 75,
    render: () => (
      <g>
        {/* Pot */}
        <path d="M 12 54 L 16 75 L 36 75 L 40 54 Z" fill="#B07850" />
        <rect x="10" y="50" width="32" height="6" rx="2" fill="#C89060" />
        {/* Stems */}
        <line x1="26" y1="50" x2="26" y2="30" stroke="#6A8A44" strokeWidth="2" />
        <line x1="26" y1="42" x2="14" y2="28" stroke="#6A8A44" strokeWidth="2" />
        <line x1="26" y1="38" x2="38" y2="24" stroke="#6A8A44" strokeWidth="2" />
        {/* Leaves */}
        <ellipse cx="26" cy="24" rx="12" ry="9"  fill="#6AAA50" transform="rotate(-10 26 24)" />
        <ellipse cx="12" cy="22" rx="10" ry="8"  fill="#5A9A44" transform="rotate(20 12 22)" />
        <ellipse cx="38" cy="18" rx="10" ry="8"  fill="#7AB860" transform="rotate(-20 38 18)" />
        <ellipse cx="24" cy="14" rx="9"  ry="7"  fill="#6AAA50" transform="rotate(5 24 14)" />
      </g>
    ),
  },

  dresser: {
    w: 78, h: 74,
    render: () => (
      <g>
        {/* Body */}
        <rect x="0" y="0" width="78" height="74" rx="5" fill="#9A7A62" />
        {/* Drawer 1 */}
        <rect x="5" y="5"  width="68" height="28" rx="3" fill="#B09078" />
        <circle cx="39" cy="19" r="5" fill="#D4B090" />
        <circle cx="39" cy="19" r="2.5" fill="#A87A50" />
        {/* Drawer 2 */}
        <rect x="5" y="38" width="68" height="28" rx="3" fill="#B09078" />
        <circle cx="39" cy="52" r="5" fill="#D4B090" />
        <circle cx="39" cy="52" r="2.5" fill="#A87A50" />
        {/* Top surface */}
        <rect x="0" y="0" width="78" height="5" rx="3" fill="#C4A882" />
      </g>
    ),
  },

  window: {
    w: 70, h: 85,
    render: () => (
      <g>
        {/* Sky outside */}
        <rect x="4" y="4" width="62" height="77" rx="2" fill="#AEDAF0" />
        {/* Clouds */}
        <ellipse cx="22" cy="20" rx="12" ry="7" fill="white" opacity="0.8" />
        <ellipse cx="50" cy="30" rx="10" ry="6" fill="white" opacity="0.7" />
        {/* Sun */}
        <circle cx="54" cy="16" r="8" fill="#FFE070" opacity="0.9" />
        {/* Frame */}
        <rect x="0" y="0" width="70" height="85" rx="4" fill="none" stroke="#C4A070" strokeWidth="6" />
        {/* Pane dividers */}
        <line x1="35" y1="4"  x2="35" y2="81" stroke="#C4A070" strokeWidth="4" />
        <line x1="4"  y1="42" x2="66" y2="42" stroke="#C4A070" strokeWidth="4" />
        {/* Curtains */}
        <path d="M 0 0 Q 10 20 5 85" fill="#E8C8A0" opacity="0.85" />
        <path d="M 70 0 Q 60 20 65 85" fill="#E8C8A0" opacity="0.85" />
      </g>
    ),
  },

  bookshelf: {
    w: 72, h: 100,
    render: () => (
      <g>
        {/* Body */}
        <rect x="0" y="0" width="72" height="100" rx="4" fill="#9A7A58" />
        {/* Shelf 1 */}
        <rect x="3" y="30" width="66" height="4" fill="#7A5A38" />
        {/* Shelf 2 */}
        <rect x="3" y="65" width="66" height="4" fill="#7A5A38" />
        {/* Books row 1 */}
        <rect x="6"  y="4"  width="9"  height="25" rx="1" fill="#D06050" />
        <rect x="17" y="8"  width="8"  height="21" rx="1" fill="#5080C0" />
        <rect x="27" y="5"  width="10" height="24" rx="1" fill="#60A060" />
        <rect x="39" y="7"  width="8"  height="22" rx="1" fill="#D0A040" />
        <rect x="49" y="4"  width="9"  height="25" rx="1" fill="#A060A0" />
        <rect x="60" y="6"  width="8"  height="23" rx="1" fill="#E07840" />
        {/* Books row 2 */}
        <rect x="6"  y="35" width="10" height="29" rx="1" fill="#4898C0" />
        <rect x="18" y="38" width="8"  height="26" rx="1" fill="#C05858" />
        <rect x="28" y="35" width="9"  height="29" rx="1" fill="#78B060" />
        <rect x="39" y="37" width="8"  height="27" rx="1" fill="#D4904C" />
        <rect x="49" y="35" width="9"  height="29" rx="1" fill="#9060B0" />
        <rect x="60" y="38" width="8"  height="26" rx="1" fill="#5870C0" />
        {/* Bottom shelf items */}
        <rect x="6"  y="70" width="18" height="26" rx="2" fill="#C8A870" />
        <circle cx="42" cy="83" r="12" fill="#D4A060" />
        <rect x="56" y="70" width="12" height="26" rx="2" fill="#A07850" />
      </g>
    ),
  },

  rug: {
    w: 120, h: 60,
    render: () => (
      <g>
        <ellipse cx="60" cy="30" rx="60" ry="30" fill="#C87050" />
        <ellipse cx="60" cy="30" rx="50" ry="24" fill="#D88060" />
        <ellipse cx="60" cy="30" rx="40" ry="18" fill="#C87050" />
        <ellipse cx="60" cy="30" rx="30" ry="12" fill="#D88060" />
        <ellipse cx="60" cy="30" rx="18" ry="7"  fill="#C87050" />
        {/* Fringe lines */}
        {[-5,-3,-1,1,3,5].map((o,i) => (
          <g key={i}>
            <line x1={4+i*2} y1="28" x2={-2+i*2} y2="38" stroke="#B86040" strokeWidth="1.2" opacity="0.6" />
            <line x1={116-i*2} y1="28" x2={122-i*2} y2="38" stroke="#B86040" strokeWidth="1.2" opacity="0.6" />
          </g>
        ))}
      </g>
    ),
  },

  mirror: {
    w: 54, h: 80,
    render: () => (
      <g>
        {/* Frame */}
        <rect x="0" y="0" width="54" height="80" rx="27" fill="#C4A070" />
        {/* Mirror surface */}
        <rect x="6" y="6" width="42" height="68" rx="21" fill="#E8F0F5" />
        {/* Reflection shimmer */}
        <rect x="12" y="10" width="10" height="28" rx="5" fill="white" opacity="0.35" />
        <rect x="12" y="42" width="10" height="10" rx="4" fill="white" opacity="0.2"  />
      </g>
    ),
  },

};
