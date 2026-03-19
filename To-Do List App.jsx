import { useState, useEffect, useRef, useCallback } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300;1,400&family=Space+Grotesk:wght@300;400;500;600&display=swap');
`;

const STYLES = `
  :root {
    --bg:           #0f0e17;
    --bg2:          #16152a;
    --surface:      #1c1b33;
    --surface2:     #232240;
    --border:       #2e2c52;
    --border-glow:  #5b57e0;
    --ink:          #e8e6ff;
    --ink-soft:     #9997c8;
    --ink-muted:    #5c5a8a;
    --accent:       #7c6ff7;
    --accent2:      #e8667a;
    --accent-glow:  rgba(124,111,247,0.22);
    --gold:         #f0c56e;
    --gold-dim:     rgba(240,197,110,0.12);
    --done:         #3d3b66;
    --shadow-soft:  0 4px 32px rgba(0,0,0,0.45);
    --shadow-card:  0 2px 0 #2e2c52, 0 8px 32px rgba(0,0,0,0.4);
    --radius:       12px;
    --radius-sm:    8px;
  }
  .light {
    --bg:           #f0eef9;
    --bg2:          #e8e4f5;
    --surface:      #ffffff;
    --surface2:     #f5f3ff;
    --border:       #ddd9f5;
    --border-glow:  #7c6ff7;
    --ink:          #1a1835;
    --ink-soft:     #4a4775;
    --ink-muted:    #9997c8;
    --accent:       #6254e8;
    --accent2:      #e8334a;
    --accent-glow:  rgba(98,84,232,0.12);
    --gold:         #c08a00;
    --gold-dim:     rgba(192,138,0,0.08);
    --done:         #c9c5f0;
    --shadow-soft:  0 4px 32px rgba(98,84,232,0.08);
    --shadow-card:  0 2px 0 #ddd9f5, 0 8px 32px rgba(98,84,232,0.10);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Space Grotesk', sans-serif;
    background: var(--bg);
    color: var(--ink);
    min-height: 100vh;
    transition: background 0.4s, color 0.4s;
    -webkit-font-smoothing: antialiased;
  }

  .app-shell {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr min(640px, 100%) 1fr;
    padding: 40px 16px 100px;
  }
  .app-col { grid-column: 2; display: flex; flex-direction: column; }

  /* Header */
  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 28px;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border);
    position: relative;
  }
  .header::after {
    content: '';
    position: absolute;
    bottom: -1px; left: 0;
    width: 60px; height: 2px;
    background: linear-gradient(90deg, var(--accent), transparent);
  }
  .brand h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.8rem, 7vw, 4rem);
    font-weight: 600;
    line-height: 0.95;
    letter-spacing: -0.02em;
    background: linear-gradient(135deg, var(--ink) 30%, var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .brand-tagline {
    font-size: 0.68rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--ink-muted);
    margin-top: 8px;
  }

  /* Dark Toggle */
  .mode-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface);
    color: var(--ink-soft);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s;
    box-shadow: var(--shadow-soft);
    white-space: nowrap;
    margin-top: 4px;
  }
  .mode-toggle:hover {
    border-color: var(--accent);
    color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }
  .toggle-track {
    width: 34px; height: 18px;
    border-radius: 999px;
    background: var(--border);
    position: relative;
    transition: background 0.3s;
    flex-shrink: 0;
  }
  .mode-toggle.on .toggle-track { background: var(--accent); }
  .toggle-thumb {
    position: absolute;
    top: 2px; left: 2px;
    width: 14px; height: 14px;
    border-radius: 50%;
    background: #fff;
    transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
    box-shadow: 0 1px 4px rgba(0,0,0,0.3);
  }
  .mode-toggle.on .toggle-thumb { transform: translateX(16px); }

  /* Stats */
  .stats-section {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 18px 22px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    margin-bottom: 20px;
    box-shadow: var(--shadow-card);
  }
  .progress-ring-wrap { position: relative; flex-shrink: 0; }
  .progress-ring-wrap svg { display: block; }
  .ring-bg { fill: none; stroke: var(--border); stroke-width: 5; }
  .ring-fill {
    fill: none;
    stroke: var(--accent);
    stroke-width: 5;
    stroke-linecap: round;
    transform: rotate(-90deg);
    transform-origin: 50% 50%;
    transition: stroke-dashoffset 0.6s cubic-bezier(0.4,0,0.2,1);
    filter: drop-shadow(0 0 6px var(--accent));
  }
  .ring-pct {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--accent);
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    flex: 1;
  }
  .stat-pill {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
  }
  .stat-label {
    font-size: 0.62rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-muted);
  }
  .stat-value { font-size: 1.5rem; font-weight: 600; color: var(--ink); line-height: 1; }
  .stat-pill.accent .stat-value { color: var(--accent); }
  .stat-pill.gold   .stat-value { color: var(--gold); }

  /* Quote Slideshow */
  .quote-stage {
    position: relative;
    overflow: hidden;
    border-radius: var(--radius);
    margin-bottom: 20px;
    background: linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-card);
  }
  .quote-stage::before {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(135deg, var(--gold-dim) 0%, transparent 60%);
    pointer-events: none;
    border-radius: var(--radius);
    z-index: 0;
  }
  .quote-inner {
    padding: 28px 32px 14px;
    position: relative;
    z-index: 1;
    min-height: 110px;
  }
  .quote-mark {
    font-family: 'Cormorant Garamond', serif;
    font-size: 5rem;
    line-height: 0.55;
    color: var(--gold);
    opacity: 0.3;
    position: absolute;
    top: 14px; left: 20px;
    user-select: none;
    pointer-events: none;
  }
  .quote-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.1rem, 3vw, 1.45rem);
    font-style: italic;
    font-weight: 300;
    line-height: 1.55;
    color: var(--ink);
    padding-left: 8px;
    padding-top: 6px;
    transition: opacity 0.45s ease, transform 0.45s ease;
  }
  .quote-author {
    font-size: 0.68rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold);
    margin-top: 10px;
    padding-left: 8px;
    transition: opacity 0.45s ease;
  }
  .quote-text.fade-out  { opacity: 0; transform: translateY(10px); }
  .quote-text.fade-in   { opacity: 1; transform: translateY(0); }
  .quote-author.fade-out { opacity: 0; }
  .quote-author.fade-in  { opacity: 1; }

  .quote-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 18px 12px;
    position: relative;
    z-index: 1;
  }
  .quote-tag {
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--ink-muted);
    display: flex; align-items: center; gap: 6px;
  }
  .quote-tag::before {
    content: '✦';
    color: var(--gold);
    font-size: 0.55rem;
  }
  .quote-dots { display: flex; gap: 5px; align-items: center; }
  .q-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--border);
    transition: all 0.3s;
    cursor: pointer;
    border: none;
    padding: 0;
  }
  .q-dot.active {
    background: var(--gold);
    width: 16px;
    border-radius: 3px;
    box-shadow: 0 0 6px rgba(240,197,110,0.5);
  }
  .quote-nav { display: flex; gap: 5px; }
  .q-nav-btn {
    width: 26px; height: 26px;
    border-radius: 50%;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--ink-soft);
    font-size: 0.8rem;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .q-nav-btn:hover { border-color: var(--gold); color: var(--gold); }

  .quote-progress-bar {
    height: 3px;
    background: var(--border);
  }
  .quote-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold), var(--accent));
  }

  /* Task Input */
  .input-section { margin-bottom: 16px; }
  .input-group {
    display: flex;
    gap: 10px;
    padding: 6px 6px 6px 20px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 999px;
    box-shadow: var(--shadow-card);
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input-group:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow), var(--shadow-card);
  }
  .input-group.shake { animation: shake 0.35s ease; border-color: var(--accent2); }
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-7px); }
    60%      { transform: translateX(7px); }
  }
  .task-field {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--ink);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
  }
  .task-field::placeholder { color: var(--ink-muted); }
  .add-btn {
    padding: 10px 22px;
    border-radius: 999px;
    border: none;
    background: linear-gradient(135deg, var(--accent), #a066f7);
    color: #fff;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
    box-shadow: 0 2px 12px var(--accent-glow);
    white-space: nowrap;
  }
  .add-btn:hover  { opacity: 0.88; box-shadow: 0 4px 20px var(--accent-glow); }
  .add-btn:active { transform: scale(0.96); }

  /* Filter bar */
  .filter-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }
  .filter-pills { display: flex; gap: 6px; }
  .filter-pill {
    padding: 5px 14px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--ink-muted);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.7rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .filter-pill:hover { color: var(--ink-soft); border-color: var(--ink-muted); }
  .filter-pill.active {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
    box-shadow: 0 2px 12px var(--accent-glow);
  }
  .list-count { font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted); }

  /* Task List */
  .task-list { display: flex; flex-direction: column; gap: 8px; }

  /* Task Item */
  .task-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 15px 16px 15px 18px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow-card);
    transition: background 0.2s, border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    position: relative;
    overflow: hidden;
  }
  .task-item::before {
    content: '';
    position: absolute;
    left: 0; top: 25%; bottom: 25%;
    width: 3px;
    border-radius: 0 2px 2px 0;
    background: var(--accent);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .task-item:hover {
    background: var(--surface2);
    border-color: var(--border-glow);
    transform: translateY(-1px);
    box-shadow: 0 6px 24px rgba(0,0,0,0.3);
  }
  .task-item:hover::before { opacity: 1; }
  .task-item.done-item::before { background: var(--gold); opacity: 0.35; }

  .task-item.entering { animation: popIn 0.36s cubic-bezier(0.22,1,0.36,1) forwards; }
  @keyframes popIn {
    from { opacity: 0; transform: scale(0.94) translateY(-10px); }
    to   { opacity: 1; transform: scale(1)    translateY(0); }
  }
  .task-item.exiting { animation: swipeOut 0.3s ease forwards; overflow: hidden; }
  @keyframes swipeOut {
    from { opacity: 1; transform: translateX(0);    max-height: 80px; margin-bottom: 8px; }
    to   { opacity: 0; transform: translateX(60px); max-height: 0; margin-bottom: 0; padding-top: 0; padding-bottom: 0; border-width: 0; }
  }

  /* Checkbox */
  .check-wrap {
    flex-shrink: 0;
    width: 22px; height: 22px;
    position: relative;
    cursor: pointer;
    display: block;
  }
  .check-wrap input[type=checkbox] { display: none; }
  .check-box {
    width: 22px; height: 22px;
    border-radius: 6px;
    border: 2px solid var(--border);
    background: var(--bg);
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .check-wrap:hover .check-box { border-color: var(--accent); }
  .check-wrap input:checked + .check-box {
    background: linear-gradient(135deg, var(--accent), #a066f7);
    border-color: transparent;
    box-shadow: 0 2px 10px var(--accent-glow);
  }
  .check-icon {
    opacity: 0;
    transform: scale(0.4) rotate(-10deg);
    transition: all 0.2s cubic-bezier(0.34,1.56,0.64,1);
    color: #fff;
    font-size: 0.72rem;
    font-weight: 700;
    line-height: 1;
  }
  .check-wrap input:checked + .check-box .check-icon { opacity: 1; transform: scale(1) rotate(0deg); }

  /* Task text */
  .task-text {
    flex: 1;
    font-size: 0.9rem;
    font-weight: 400;
    line-height: 1.5;
    color: var(--ink);
    transition: color 0.25s;
    word-break: break-word;
  }
  .task-text.completed { color: var(--done); text-decoration: line-through; text-decoration-color: var(--done); }
  .edit-field {
    flex: 1;
    background: var(--bg);
    border: 1.5px solid var(--accent);
    border-radius: 6px;
    padding: 6px 10px;
    color: var(--ink);
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    outline: none;
    box-shadow: 0 0 0 3px var(--accent-glow);
  }

  /* Action buttons */
  .item-actions { display: flex; gap: 5px; opacity: 0; transition: opacity 0.18s; flex-shrink: 0; }
  .task-item:hover .item-actions,
  .task-item:focus-within .item-actions { opacity: 1; }
  .act-btn {
    width: 30px; height: 30px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--ink-muted);
    font-size: 0.8rem;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.18s;
  }
  .act-btn:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-glow); }
  .act-btn.confirm { border-color: #34c774; color: #34c774; }
  .act-btn.confirm:hover { background: rgba(52,199,116,0.12); }
  .act-btn.del:hover { border-color: var(--accent2); color: var(--accent2); background: rgba(232,102,122,0.1); }

  /* Empty State */
  .empty-box {
    padding: 52px 32px;
    text-align: center;
    background: var(--surface);
    border: 1px dashed var(--border);
    border-radius: var(--radius);
    margin-top: 4px;
  }
  .empty-icon { font-size: 3.2rem; margin-bottom: 12px; }
  .empty-title { font-family: 'Cormorant Garamond', serif; font-size: 1.55rem; font-weight: 600; color: var(--ink); margin-bottom: 6px; }
  .empty-sub { font-size: 0.78rem; letter-spacing: 0.06em; color: var(--ink-muted); }

  /* Footer */
  .list-footer { display: flex; justify-content: flex-end; margin-top: 14px; }
  .clear-btn {
    background: none; border: none;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase;
    color: var(--ink-muted); cursor: pointer;
    text-decoration: underline; text-underline-offset: 4px;
    transition: color 0.2s; padding: 4px 0;
  }
  .clear-btn:hover { color: var(--accent2); }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;

// an array of all the quotes that will be displayed as a slideshow
const ALL_QUOTES = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Small steps every day lead to giant leaps over time.", author: "Anonymous" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { text: "Productivity is never an accident — it is always the result of commitment to excellence.", author: "Paul J. Meyer" },
  { text: "The most difficult thing is the decision to act; the rest is merely tenacity.", author: "Amelia Earhart" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
];
// shuffle once at module load 
const QUOTES = [...ALL_QUOTES].sort(() => Math.random() - 0.5);   //quotes will be showed in a random order
const DURATION = 20; 


function QuoteSlideshow() {
  const [idx,      setIdx]      = useState(0);
  const [visible,  setVisible]  = useState(true);
  const [progress, setProgress] = useState(0);
  const rafRef   = useRef(null);
  const tmrRef   = useRef(null);
  const startRef = useRef(performance.now());

  const navigate = useCallback((nextIdx) => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(tmrRef.current);
    setVisible(false);
    setTimeout(() => {
      setIdx(nextIdx);
      setProgress(0);
      startRef.current = performance.now();
      setVisible(true);
    }, 480);
  }, []);

  const goNext = useCallback(() => navigate((idx + 1) % QUOTES.length), [idx, navigate]);
  const goPrev = useCallback(() => navigate((idx - 1 + QUOTES.length) % QUOTES.length), [idx, navigate]);

  useEffect(() => {
    if (!visible) return;
    startRef.current = performance.now();

    const tick = (now) => {
      const pct = Math.min(((now - startRef.current) / (DURATION * 1000)) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        tmrRef.current = setTimeout(() => {
          setVisible(false);
          setTimeout(() => {
            setIdx(i => (i + 1) % QUOTES.length);
            setProgress(0);
            startRef.current = performance.now();
            setVisible(true);
          }, 480);
        }, 80);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(rafRef.current); clearTimeout(tmrRef.current); };
  }, [idx, visible]);

  const q  = QUOTES[idx];
  const cls = visible ? "fade-in" : "fade-out";
  const DOT_COUNT = Math.min(QUOTES.length, 10);

  return (
    <div className="quote-stage">
      <div className="quote-inner">
        <div className="quote-mark">"</div>
        <div className={`quote-text ${cls}`}>{q.text}</div>
        <div className={`quote-author ${cls}`}>— {q.author}</div>
      </div>

      <div className="quote-footer">
        <div className="quote-tag">Daily Spark</div>
        <div className="quote-dots">
          {Array.from({ length: DOT_COUNT }, (_, i) => (
            <button key={i} className={`q-dot${i === idx % DOT_COUNT ? " active" : ""}`}
              onClick={() => navigate(i)} />
          ))}
        </div>
        <div className="quote-nav">
          <button className="q-nav-btn" onClick={goPrev} title="Previous">‹</button>
          <button className="q-nav-btn" onClick={goNext} title="Next">›</button>
        </div>
      </div>

      <div className="quote-progress-bar">
        <div className="quote-progress-fill"
          style={{ width: `${progress}%`, transition: progress === 0 ? "none" : "width 0.08s linear" }} />
      </div>
    </div>
  );
}


function ProgressRing({ pct }) {   // this is usd for the management of the process completion ring
  const r = 26;  
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="progress-ring-wrap">
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle className="ring-bg" cx="32" cy="32" r={r} />
        <circle className="ring-fill" cx="32" cy="32" r={r}
          strokeDasharray={c} strokeDashoffset={offset} />
      </svg>
      <div className="ring-pct">{Math.round(pct)}%</div>
    </div>
  );
}


function TaskInput({ onAdd }) {
  const [val,   setVal]   = useState("");
  const [shake, setShake] = useState(false);
  const ref = useRef(null);

  const submit = () => {
    if (!val.trim()) { 
      setShake(true); ref.current?.focus(); 
      return; }
    onAdd(val.trim());
    setVal("");
  };

  return (
    <div className="input-section">
      <div className={`input-group${shake ? " shake" : ""}`} onAnimationEnd={() => setShake(false)}>
        <input ref={ref} className="task-field"
          placeholder="What needs to be done today?"
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === "Enter" && submit()} />
        <button className="add-btn" onClick={submit}>+ Add Task</button>
      </div>
    </div>
  );
}

// ── TaskItem ─────────────────────────────────────────────────────────────────
function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing,  setEditing]  = useState(false);
  const [draft,    setDraft]    = useState(task.text);
  const [entering, setEntering] = useState(true);
  const [exiting,  setExiting]  = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setEntering(false), 400);
    return () => clearTimeout(t);
  }, []);

  const save = () => { if (draft.trim()) onEdit(task.id, draft.trim()); setEditing(false); };
  const del  = () => { setExiting(true); setTimeout(() => onDelete(task.id), 290); };

  return (
    <div className={[
      "task-item",
      task.done ? "done-item" : "",
      entering  ? "entering" : "",
      exiting   ? "exiting"  : "",
    ].filter(Boolean).join(" ")}>
      <label className="check-wrap">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <div className="check-box"><span className="check-icon">✓</span></div>
      </label>

      {editing
        ? <input className="edit-field" value={draft} autoFocus
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") setEditing(false); }} />
        : <span className={`task-text${task.done ? " completed" : ""}`}>{task.text}</span>
      }

      <div className="item-actions">
        {editing
          ? <button className="act-btn confirm" onClick={save} title="Save">✓</button>
          : <button className="act-btn" onClick={() => { setDraft(task.text); setEditing(true); }} title="Edit">✎</button>
        }
        <button className="act-btn del" onClick={del} title="Delete">✕</button>
      </div>
    </div>
  );
}

// ── TaskList ──────────────────────────────────────────────────────────────────
function TaskList({ tasks, filter, onToggle, onDelete, onEdit }) {
  const list = tasks.filter(t =>
    filter === "active" ? !t.done : filter === "completed" ? t.done : true
  );

  if (!list.length) {
    const EMPTIES = {
      all:       ["🌿", "Nothing here yet",       "Add your first task above to get started."],
      active:    ["🎉", "All clear!",              "Every task is checked off — well done."],
      completed: ["📋", "No completed tasks yet",  "Check off a task to see it here."],
    };
    const [icon, title, sub] = EMPTIES[filter];
    return (
      <div className="empty-box">
        <div className="empty-icon">{icon}</div>
        <div className="empty-title">{title}</div>
        <div className="empty-sub">{sub}</div>
      </div>
    );
  }

  return (
    <div className="task-list">
      {list.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
let _id = Date.now();
const uid = () => ++_id;

export default function App() {
  const [light,  setLight]  = useState(false);
  const [filter, setFilter] = useState("all");
  const [tasks,  setTasks]  = useState([
    { id: uid(), text: "Read a chapter of a great book 📖",  done: false },
    { id: uid(), text: "Ship the redesigned feature",          done: true  },
    { id: uid(), text: "Take a long walk outside 🌿",          done: false },
    { id: uid(), text: "Review pull requests",                 done: false },
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  const add    = text      => setTasks(p => [{ id: uid(), text, done: false }, ...p]);
  const toggle = id        => setTasks(p => p.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const del    = id        => setTasks(p => p.filter(t => t.id !== id));
  const edit   = (id, txt) => setTasks(p => p.map(t => t.id === id ? { ...t, text: txt } : t));
  const clear  = ()        => setTasks(p => p.filter(t => !t.done));

  const total     = tasks.length;
  const done      = tasks.filter(t => t.done).length;
  const remaining = total - done;
  const pct       = total ? Math.round((done / total) * 100) : 0;

  const filtered  = tasks.filter(t =>
    filter === "active" ? !t.done : filter === "completed" ? t.done : true
  );

  return (
    <>
      <style>{FONTS}</style>
      <style>{STYLES}</style>

      <div className="app-shell">
        <div className="app-col">

          {/* Header */}
          <header className="header">
            <div className="brand">
              <h1>Focus.</h1>
              <p className="brand-tagline">Your day, your rules</p>
            </div>
            <button className={`mode-toggle${light ? " on" : ""}`} onClick={() => setLight(l => !l)}>
              {light ? "☀ Light" : "☽ Dark"}
              <div className="toggle-track"><div className="toggle-thumb" /></div>
            </button>
          </header>

          {/* Quote Slideshow */}
          <QuoteSlideshow />

          {/* Stats */}
          <div className="stats-section">
            <ProgressRing pct={pct} />
            <div className="stats-grid">
              <div className="stat-pill">
                <span className="stat-label">Total</span>
                <span className="stat-value">{total}</span>
              </div>
              <div className="stat-pill accent">
                <span className="stat-label">Remaining</span>
                <span className="stat-value">{remaining}</span>
              </div>
              <div className="stat-pill gold">
                <span className="stat-label">Done</span>
                <span className="stat-value">{done}</span>
              </div>
            </div>
          </div>

          {/* Input */}
          <TaskInput onAdd={add} />

          {/* Filter bar */}
          <div className="filter-bar">
            <div className="filter-pills">
              {["all", "active", "completed"].map(f => (
                <button key={f} className={`filter-pill${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
            <span className="list-count">{filtered.length} task{filtered.length !== 1 ? "s" : ""}</span>
          </div>

          {/* Task List */}
          <TaskList tasks={tasks} filter={filter} onToggle={toggle} onDelete={del} onEdit={edit} />

          {/* Clear completed */}
          {done > 0 && (
            <div className="list-footer">
              <button className="clear-btn" onClick={clear}>Clear {done} completed</button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
