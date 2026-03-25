import { useState }    from 'react';
import { useStore, CATALOG } from './store.jsx';
import './ShopPanel.css';

const SECTIONS = [
  { id: 'furniture', label: 'Furniture' },
  { id: 'outfit',    label: 'Outfits'   },
  { id: 'foxColor',  label: 'Fox Color' },
  { id: 'wall',      label: 'Walls'     },
  { id: 'floor',     label: 'Floors'    },
];

// Fox color swatches
const COLOR_SWATCH = {
  default: '#D96B28',
  white:   '#E0D8D0',
  gray:    '#8A8480',
  red:     '#C03828',
  purple:  '#8858A8',
  yellow:  '#D4A028',
};

export default function ShopPanel() {
  const { state, dispatch } = useStore();
  const { points, owned, fox } = state;
  const [section, setSection] = useState('furniture');
  const [justBought, setJustBought] = useState(null);

  const items = CATALOG.filter(i => i.type === section);

  const buy = (id) => {
    dispatch({ type: 'BUY_ITEM', id });
    setJustBought(id);
    setTimeout(() => setJustBought(null), 1200);
  };

  const equipOutfit = (outfitId) => {
    const current = fox.accessory === outfitId ? null : outfitId;
    dispatch({ type: 'EQUIP_OUTFIT', accessory: current });
  };

  return (
    <div className="panel">
      {/* Header */}
      <div className="panel-header">
        <span className="panel-title">Shop</span>
        <div className="shop-balance">
          <span>⭐</span>
          <span className="balance-num">{points}</span>
        </div>
      </div>

      {/* Section tabs */}
      <div className="shop-tabs">
        {SECTIONS.map(s => (
          <button
            key={s.id}
            className={`shop-tab${section === s.id ? ' active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Item grid */}
      <div className="shop-grid">
        {items.map(item => {
          const isOwned   = owned.includes(item.id);
          const canAfford = points >= item.cost;
          const isEquipped = item.type === 'outfit'    && fox.accessory === item.id;
          const isActive   = item.type === 'foxColor'  && fox.color === item.value;
          const isBought   = justBought === item.id;

          return (
            <div
              key={item.id}
              className={`shop-item card${isOwned ? ' owned' : ''}${isEquipped || isActive ? ' equipped' : ''}${isBought ? ' just-bought' : ''}`}
            >
              {/* Swatch for fox colors */}
              {item.type === 'foxColor' ? (
                <div className="item-swatch" style={{ background: COLOR_SWATCH[item.value] ?? '#ccc' }} />
              ) : (
                <span className="item-emoji">{item.emoji}</span>
              )}

              <span className="item-label">{item.label}</span>
              <span className="item-cost">⭐ {item.cost}</span>

              {!isOwned ? (
                <button
                  className={`btn btn-primary item-btn${!canAfford ? ' cant-afford' : ''}`}
                  onClick={() => buy(item.id)}
                  disabled={!canAfford}
                >
                  {canAfford ? 'Buy' : 'Need more ⭐'}
                </button>
              ) : item.type === 'outfit' ? (
                <button
                  className={`btn item-btn${isEquipped ? ' btn-ghost equipped-btn' : ' btn-green'}`}
                  onClick={() => equipOutfit(item.id)}
                >
                  {isEquipped ? 'Wearing ✓' : 'Wear'}
                </button>
              ) : (
                <span className="owned-badge">
                  {isActive || isEquipped ? 'Active ✓' : 'Owned ✓'}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
