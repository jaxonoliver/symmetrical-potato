import { useState, useRef } from 'react';
import { useStore }         from './store.jsx';
import './TaskPanel.css';

// Confetti burst on task completion
function burst(el) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width  / 2;
  const cy = rect.top  + rect.height / 2;
  const colors = ['#D96B28','#F5C842','#6BAA6A','#E05080','#5878C8'];

  for (let i = 0; i < 14; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed; left:${cx}px; top:${cy}px;
      width:8px; height:8px; border-radius:50%;
      background:${colors[i % colors.length]};
      pointer-events:none; z-index:9999;
      transform:translate(-50%,-50%);
    `;
    document.body.appendChild(dot);
    const angle = (i / 14) * Math.PI * 2;
    const dist  = 40 + Math.random() * 50;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    dot.animate(
      [
        { opacity: 1, transform: `translate(-50%,-50%) translate(0,0) scale(1)` },
        { opacity: 0, transform: `translate(-50%,-50%) translate(${tx}px,${ty}px) scale(0)` },
      ],
      { duration: 600, easing: 'cubic-bezier(0,0,0.2,1)', fill: 'forwards' }
    ).onfinish = () => dot.remove();
  }
}

export default function TaskPanel() {
  const { state, dispatch } = useStore();
  const [text, setText]     = useState('');
  const [pts,  setPts]      = useState(10);
  const [adding, setAdding] = useState(false);
  const btnRefs             = useRef({});

  const pending   = state.tasks.filter(t => !t.done);
  const completed = state.tasks.filter(t =>  t.done);

  const handleComplete = (id) => {
    dispatch({ type: 'COMPLETE_TASK', id });
    burst(btnRefs.current[id]);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: 'ADD_TASK', text: text.trim(), pts: Number(pts) });
    setText('');
    setPts(10);
    setAdding(false);
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">Today's Goals</span>
        <button className="btn btn-primary" onClick={() => setAdding(v => !v)}>
          {adding ? 'Cancel' : '+ Add'}
        </button>
      </div>

      {/* Add task form */}
      {adding && (
        <form className="add-task-form card" onSubmit={handleAdd}>
          <input
            className="task-input"
            placeholder="What's your goal?"
            value={text}
            onChange={e => setText(e.target.value)}
            autoFocus
            maxLength={80}
          />
          <div className="pts-row">
            <label className="pts-label">⭐ Points</label>
            <div className="pts-pills">
              {[5, 10, 15, 20, 30].map(v => (
                <button
                  key={v}
                  type="button"
                  className={`pts-pill${pts === v ? ' active' : ''}`}
                  onClick={() => setPts(v)}
                >{v}</button>
              ))}
            </div>
          </div>
          <button className="btn btn-green" type="submit" disabled={!text.trim()}>
            Save Goal
          </button>
        </form>
      )}

      {/* Points earned today */}
      <div className="streak-bar card">
        <span className="streak-label">Points earned</span>
        <span className="streak-pts">
          ⭐ {completed.reduce((s, t) => s + t.pts, 0)}
          <span className="streak-total"> / {state.tasks.reduce((s,t) => s+t.pts,0)}</span>
        </span>
      </div>

      {/* Pending tasks */}
      {pending.length === 0 && (
        <div className="empty-state">
          <span className="empty-emoji">🎉</span>
          <p>All done for today!</p>
        </div>
      )}

      {pending.map(task => (
        <div key={task.id} className="task-card card">
          <div className="task-text">{task.text}</div>
          <div className="task-actions">
            <span className="task-pts">⭐ {task.pts}</span>
            <button
              ref={el => (btnRefs.current[task.id] = el)}
              className="btn btn-green task-done-btn"
              onClick={() => handleComplete(task.id)}
            >
              Done
            </button>
            <button
              className="btn btn-ghost task-del-btn"
              onClick={() => dispatch({ type: 'DELETE_TASK', id: task.id })}
            >✕</button>
          </div>
        </div>
      ))}

      {/* Completed section */}
      {completed.length > 0 && (
        <>
          <p className="section-label">Completed ✓</p>
          {completed.map(task => (
            <div key={task.id} className="task-card task-done card">
              <div className="task-text">{task.text}</div>
              <span className="task-pts muted">⭐ {task.pts}</span>
            </div>
          ))}
          <button
            className="btn btn-ghost reset-btn"
            onClick={() => dispatch({ type: 'RESET_TASKS' })}
          >
            Reset for tomorrow
          </button>
        </>
      )}
    </div>
  );
}
