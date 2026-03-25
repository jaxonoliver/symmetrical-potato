import { useStore } from './store.jsx';
import Room       from './Room.jsx';
import TaskPanel  from './TaskPanel.jsx';
import ShopPanel  from './ShopPanel.jsx';

const TABS = [
  { id: 'room',  label: 'Home',  icon: '🏠' },
  { id: 'tasks', label: 'Goals', icon: '✨' },
  { id: 'shop',  label: 'Shop',  icon: '🛍️' },
];

export default function App() {
  const { state, dispatch } = useStore();
  const { view, points } = state;

  return (
    <div className="app-shell">

      {/* Top bar */}
      <header className="app-header">
        <span className="app-title">Oli</span>
        <div className="points-badge">
          <span className="points-star">⭐</span>
          <span className="points-num">{points}</span>
        </div>
      </header>

      {/* Main content */}
      <main className="app-main">
        {view === 'room'  && <Room />}
        {view === 'tasks' && <TaskPanel />}
        {view === 'shop'  && <ShopPanel />}
      </main>

      {/* Tab bar */}
      <nav className="tab-bar">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn${view === tab.id ? ' active' : ''}`}
            onClick={() => dispatch({ type: 'SET_VIEW', view: tab.id })}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

    </div>
  );
}
