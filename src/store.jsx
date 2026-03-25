import { createContext, useContext, useReducer, useEffect } from 'react';

// ── Shop catalog ──────────────────────────────────────────────────────────────

export const CATALOG = [
  // Furniture
  { id: 'bed',        type: 'furniture', label: 'Cozy Bed',       cost: 80,  emoji: '🛏️' },
  { id: 'lamp',       type: 'furniture', label: 'Floor Lamp',     cost: 40,  emoji: '💡' },
  { id: 'plant',      type: 'furniture', label: 'Potted Plant',   cost: 30,  emoji: '🌿' },
  { id: 'dresser',    type: 'furniture', label: 'Dresser',        cost: 60,  emoji: '🗄️' },
  { id: 'window',     type: 'furniture', label: 'Window',         cost: 50,  emoji: '🪟' },
  { id: 'bookshelf',  type: 'furniture', label: 'Bookshelf',      cost: 55,  emoji: '📚' },
  { id: 'rug',        type: 'furniture', label: 'Cozy Rug',       cost: 35,  emoji: '🟫' },
  { id: 'mirror',     type: 'furniture', label: 'Mirror',         cost: 45,  emoji: '🪞' },
  // Fox accessories
  { id: 'bow',        type: 'outfit',    label: 'Bow Tie',        cost: 25,  emoji: '🎀' },
  { id: 'hat',        type: 'outfit',    label: 'Cozy Beanie',    cost: 35,  emoji: '🧢' },
  { id: 'scarf',      type: 'outfit',    label: 'Warm Scarf',     cost: 30,  emoji: '🧣' },
  { id: 'glasses',    type: 'outfit',    label: 'Glasses',        cost: 20,  emoji: '👓' },
  // Fox colors
  { id: 'color_white',   type: 'foxColor', label: 'Snow Fox',     cost: 50,  emoji: '⬜', value: 'white'  },
  { id: 'color_gray',    type: 'foxColor', label: 'Stone Fox',    cost: 50,  emoji: '🩶', value: 'gray'   },
  { id: 'color_red',     type: 'foxColor', label: 'Ruby Fox',     cost: 60,  emoji: '❤️', value: 'red'    },
  { id: 'color_purple',  type: 'foxColor', label: 'Dusk Fox',     cost: 60,  emoji: '💜', value: 'purple' },
  { id: 'color_yellow',  type: 'foxColor', label: 'Sunlit Fox',   cost: 60,  emoji: '💛', value: 'yellow' },
  // Wall paints
  { id: 'wall_peach',    type: 'wall',     label: 'Peach',        cost: 20,  emoji: '🍑', value: '#F2C8A8' },
  { id: 'wall_sage',     type: 'wall',     label: 'Sage',         cost: 20,  emoji: '🌿', value: '#B8CCAF' },
  { id: 'wall_lavender', type: 'wall',     label: 'Lavender',     cost: 20,  emoji: '💜', value: '#CEC3E0' },
  { id: 'wall_sky',      type: 'wall',     label: 'Sky',          cost: 20,  emoji: '💙', value: '#AECFE0' },
  { id: 'wall_butter',   type: 'wall',     label: 'Butter',       cost: 20,  emoji: '💛', value: '#E8DFA0' },
  // Floors
  { id: 'floor_dark',    type: 'floor',    label: 'Dark Wood',    cost: 30,  emoji: '🟫', value: 'dark'   },
  { id: 'floor_tile',    type: 'floor',    label: 'Tile',         cost: 30,  emoji: '⬜', value: 'tile'   },
  { id: 'floor_carpet',  type: 'floor',    label: 'Carpet',       cost: 25,  emoji: '🟥', value: 'carpet' },
];

// Preset positions so bought furniture lands in a nice spot
const FURNITURE_POSITIONS = {
  bed:       { x: 40,  y: 25 },
  lamp:      { x: 295, y: 18 },
  plant:     { x: 305, y: 95 },
  dresser:   { x: 8,   y: 55 },
  window:    { x: 148, y: 8  },
  bookshelf: { x: 8,   y: 115 },
  rug:       { x: 115, y: 155 },
  mirror:    { x: 298, y: 65 },
};

// ── Default state ─────────────────────────────────────────────────────────────

const DEFAULT = {
  points: 60,
  fox:  { color: 'default', accessory: null },
  room: { wallColor: '#F2DFD0', floorType: 'wood', placedItems: [] },
  tasks: [
    { id: '1', text: 'Drink a glass of water',     done: false, pts: 10 },
    { id: '2', text: 'Take a short walk outside',  done: false, pts: 20 },
    { id: '3', text: 'Do something kind today',    done: false, pts: 15 },
    { id: '4', text: "Write one thing you're grateful for", done: false, pts: 15 },
  ],
  owned: [],
  view: 'room',
};

function load() {
  try {
    const raw = localStorage.getItem('oli_v1');
    if (!raw) return DEFAULT;
    const saved = JSON.parse(raw);
    // Merge so new default fields are always present
    return {
      ...DEFAULT,
      ...saved,
      fox:  { ...DEFAULT.fox,  ...saved.fox  },
      room: { ...DEFAULT.room, ...saved.room },
    };
  } catch {
    return DEFAULT;
  }
}

// ── Reducer ───────────────────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {

    case 'SET_VIEW':
      return { ...state, view: action.view };

    case 'ADD_TASK':
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { id: Date.now().toString(), text: action.text, done: false, pts: action.pts ?? 10 },
        ],
      };

    case 'COMPLETE_TASK': {
      const task = state.tasks.find(t => t.id === action.id);
      if (!task || task.done) return state;
      return {
        ...state,
        points: state.points + task.pts,
        tasks: state.tasks.map(t => t.id === action.id ? { ...t, done: true } : t),
      };
    }

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.id) };

    case 'RESET_TASKS':
      return { ...state, tasks: state.tasks.map(t => ({ ...t, done: false })) };

    case 'BUY_ITEM': {
      const item = CATALOG.find(i => i.id === action.id);
      if (!item || state.points < item.cost || state.owned.includes(item.id)) return state;

      let next = {
        ...state,
        points: state.points - item.cost,
        owned: [...state.owned, item.id],
      };
      if (item.type === 'wall')     next = { ...next, room: { ...next.room, wallColor: item.value } };
      if (item.type === 'floor')    next = { ...next, room: { ...next.room, floorType: item.value } };
      if (item.type === 'foxColor') next = { ...next, fox: { ...next.fox, color: item.value } };
      if (item.type === 'furniture') {
        const pos = FURNITURE_POSITIONS[item.id] ?? { x: 80 + Math.random() * 180, y: 40 };
        next = {
          ...next,
          room: {
            ...next.room,
            placedItems: [
              ...next.room.placedItems.filter(p => p.type !== item.id),
              { id: `${item.id}_${Date.now()}`, type: item.id, x: pos.x, y: pos.y },
            ],
          },
        };
      }
      return next;
    }

    case 'EQUIP_OUTFIT':
      return { ...state, fox: { ...state.fox, accessory: action.accessory } };

    case 'MOVE_ITEM':
      return {
        ...state,
        room: {
          ...state.room,
          placedItems: state.room.placedItems.map(i =>
            i.id === action.id ? { ...i, x: action.x, y: action.y } : i
          ),
        },
      };

    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, load);
  useEffect(() => {
    localStorage.setItem('oli_v1', JSON.stringify(state));
  }, [state]);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useStore() {
  return useContext(Ctx);
}
