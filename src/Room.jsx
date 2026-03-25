import { useStore }         from './store.jsx';
import { FURNITURE_DEFS }  from './furniture.jsx';
import Fox                  from './Fox.jsx';
import './Room.css';

// Floor rendering helpers
function WoodFloor({ w, h }) {
  const planks = [];
  const plankW = 38;
  for (let x = 0; x < w; x += plankW) {
    planks.push(
      <rect key={x} x={x} y={0} width={plankW - 1} height={h}
            fill={x % (plankW * 2) === 0 ? '#C4955A' : '#B88A50'} />
    );
  }
  return <g>{planks}</g>;
}

function TileFloor({ w, h }) {
  const size = 30;
  const tiles = [];
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      const odd = ((x / size) + (y / size)) % 2 === 0;
      tiles.push(
        <rect key={`${x},${y}`} x={x} y={y} width={size} height={size}
              fill={odd ? '#E8E0D8' : '#D4CCC4'}
              stroke="#C8C0B8" strokeWidth="0.5" />
      );
    }
  }
  return <g>{tiles}</g>;
}

function CarpetFloor({ w, h }) {
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} fill="#B87060" />
      {/* Subtle woven texture lines */}
      {Array.from({ length: Math.ceil(h / 6) }).map((_, i) => (
        <line key={i} x1={0} y1={i * 6} x2={w} y2={i * 6}
              stroke="#A06050" strokeWidth="0.8" opacity="0.4" />
      ))}
      {Array.from({ length: Math.ceil(w / 6) }).map((_, i) => (
        <line key={i} x1={i * 6} y1={0} x2={i * 6} y2={h}
              stroke="#A06050" strokeWidth="0.8" opacity="0.25" />
      ))}
    </g>
  );
}

// Render a single placed furniture item
function FurnitureItem({ item }) {
  const def = FURNITURE_DEFS[item.type];
  if (!def) return null;
  return (
    <g transform={`translate(${item.x}, ${item.y})`}>
      {def.render()}
    </g>
  );
}

export default function Room() {
  const { state } = useStore();
  const { fox, room } = state;

  const W = 400;  // room SVG width
  const H = 300;  // room SVG height
  const WALL_H   = 190;
  const FLOOR_H  = H - WALL_H;

  // Split items: wall-mounted (bed, window, mirror, dresser, bookshelf, lamp) vs floor (rug, plant)
  const WALL_ITEMS  = new Set(['bed', 'window', 'mirror', 'dresser', 'bookshelf', 'lamp']);
  const wallItems   = room.placedItems.filter(i => WALL_ITEMS.has(i.type));
  const floorItems  = room.placedItems.filter(i => !WALL_ITEMS.has(i.type));

  return (
    <div className="room-wrap">
      <svg
        className="room-svg"
        viewBox={`0 0 ${W} ${H}`}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* ── Wall ── */}
        <rect x={0} y={0} width={W} height={WALL_H} fill={room.wallColor} />

        {/* Wall shadow / depth trim */}
        <rect x={0} y={WALL_H - 10} width={W} height={10}
              fill="rgba(0,0,0,0.06)" />

        {/* Baseboard */}
        <rect x={0} y={WALL_H - 8} width={W} height={8}
              fill="#E0CCB0" />

        {/* ── Wall items ── */}
        {wallItems.map(item => <FurnitureItem key={item.id} item={item} />)}

        {/* ── Floor ── */}
        <g transform={`translate(0, ${WALL_H})`}>
          {room.floorType === 'wood'   && <WoodFloor   w={W} h={FLOOR_H} />}
          {room.floorType === 'tile'   && <TileFloor   w={W} h={FLOOR_H} />}
          {room.floorType === 'carpet' && <CarpetFloor w={W} h={FLOOR_H} />}
          {room.floorType === 'dark'   && (
            <g>
              {Array.from({ length: Math.ceil(W / 34) }).map((_, i) => (
                <rect key={i} x={i * 34} y={0} width={33} height={FLOOR_H}
                      fill={i % 2 === 0 ? '#6A4830' : '#5A3820'} />
              ))}
            </g>
          )}
        </g>

        {/* ── Floor shadow under fox ── */}
        <ellipse cx="200" cy={WALL_H + 90} rx="52" ry="12"
                 fill="rgba(0,0,0,0.10)" />

        {/* ── Floor items (rug behind fox, plants in front) ── */}
        {floorItems.filter(i => i.type === 'rug').map(item => (
          <FurnitureItem key={item.id} item={{ ...item, y: item.y + WALL_H }} />
        ))}

        {/* ── Fox placeholder area (Fox is HTML overlaid, not inline SVG) ── */}
        {/* SVG overlay — floor plants on top of fox shadow */}
        {floorItems.filter(i => i.type === 'plant').map(item => (
          <FurnitureItem key={item.id} item={{ ...item, y: item.y + WALL_H }} />
        ))}
      </svg>

      {/* Fox rendered as HTML on top of the SVG via CSS positioning */}
      <div className="fox-stage">
        <Fox color={fox.color} accessory={fox.accessory} />
      </div>
    </div>
  );
}
