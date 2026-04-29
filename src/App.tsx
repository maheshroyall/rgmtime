import { useState, useEffect, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Exo+2:wght@300;400;600;700;800&family=Share+Tech+Mono&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --blue-deep: #0a1628;
    --blue-dark: #0d1f3c;
    --blue-mid: #1a3a6b;
    --blue-bright: #1e5fc2;
    --blue-electric: #2979ff;
    --blue-glow: #4da6ff;
    --gold: #ffc107;
    --gold-light: #ffe066;
    --red-sos: #e53935;
    --red-hot: #ff1744;
    --green-safe: #00e676;
    --green-mid: #00c853;
    --white: #ffffff;
    --white-dim: rgba(255,255,255,0.7);
    --white-faint: rgba(255,255,255,0.1);
    --card-bg: rgba(13,31,60,0.85);
    --card-border: rgba(41,121,255,0.3);
    --glow-blue: 0 0 24px rgba(41,121,255,0.5);
    --glow-red: 0 0 24px rgba(229,57,53,0.6);
    --glow-green: 0 0 20px rgba(0,230,118,0.5);
    --glow-gold: 0 0 20px rgba(255,193,7,0.5);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Exo 2', sans-serif;
    background: var(--blue-deep);
    color: var(--white);
    overflow-x: hidden;
  }

  /* ===== SCROLLBAR ===== */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--blue-dark); }
  ::-webkit-scrollbar-thumb { background: var(--blue-electric); border-radius: 3px; }

  /* ===== HERO ===== */
  .hero {
    min-height: 100vh;
    background: linear-gradient(135deg, #060e1f 0%, #0a1628 40%, #0d2247 100%);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    position: relative; overflow: hidden; padding: 2rem;
    text-align: center;
  }

  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(41,121,255,0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(41,121,255,0.08) 1px, transparent 1px);
    background-size: 60px 60px;
    animation: gridShift 20s linear infinite;
  }
  @keyframes gridShift {
    from { transform: translateY(0); }
    to { transform: translateY(60px); }
  }

  .hero-glow {
    position: absolute;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(41,121,255,0.15) 0%, transparent 70%);
    border-radius: 50%;
    top: 50%; left: 50%; transform: translate(-50%, -60%);
    animation: pulse 4s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.6; transform: translate(-50%, -60%) scale(1); }
    50% { opacity: 1; transform: translate(-50%, -60%) scale(1.1); }
  }

  .hero-badge {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: rgba(41,121,255,0.15);
    border: 1px solid rgba(41,121,255,0.4);
    padding: 0.4rem 1.2rem; border-radius: 50px;
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.75rem; color: var(--blue-glow);
    letter-spacing: 2px; text-transform: uppercase;
    margin-bottom: 1.5rem;
    position: relative; z-index: 1;
    animation: fadeDown 0.6s ease both;
  }
  .hero-badge::before {
    content: ''; width: 8px; height: 8px;
    background: var(--green-safe); border-radius: 50%;
    box-shadow: var(--glow-green);
    animation: blink 1.5s ease-in-out infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

  .hero-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 700; line-height: 1;
    position: relative; z-index: 1;
    animation: fadeDown 0.8s ease 0.1s both;
  }
  .hero-title span {
    background: linear-gradient(135deg, #4da6ff 0%, #ffffff 50%, #ffc107 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero-title .accent { color: var(--gold); -webkit-text-fill-color: var(--gold); }

  .hero-sub {
    font-size: 1.1rem; color: var(--white-dim); margin: 1rem 0 2.5rem;
    max-width: 500px; font-weight: 300; line-height: 1.6;
    position: relative; z-index: 1;
    animation: fadeDown 0.8s ease 0.2s both;
  }

  .hero-cta {
    display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;
    position: relative; z-index: 1;
    animation: fadeDown 0.8s ease 0.3s both;
  }

  .btn-primary {
    padding: 0.85rem 2.2rem;
    background: linear-gradient(135deg, var(--blue-electric), #1565c0);
    border: none; border-radius: 8px; color: white;
    font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700;
    cursor: pointer; letter-spacing: 1px;
    box-shadow: var(--glow-blue);
    transition: all 0.3s ease;
    position: relative; overflow: hidden;
  }
  .btn-primary::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 0 40px rgba(41,121,255,0.7); }
  .btn-primary:hover::before { opacity: 1; }

  .btn-outline {
    padding: 0.85rem 2.2rem;
    background: transparent;
    border: 2px solid rgba(41,121,255,0.5);
    border-radius: 8px; color: var(--blue-glow);
    font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 600;
    cursor: pointer; letter-spacing: 1px;
    transition: all 0.3s ease;
  }
  .btn-outline:hover {
    border-color: var(--blue-glow); background: rgba(41,121,255,0.1);
    transform: translateY(-3px);
  }

  .hero-stats {
    display: flex; gap: 3rem; margin-top: 4rem;
    position: relative; z-index: 1;
    animation: fadeDown 0.8s ease 0.4s both;
    flex-wrap: wrap; justify-content: center;
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Rajdhani', sans-serif; font-size: 2.2rem; font-weight: 700;
    color: var(--gold); display: block;
  }
  .stat-label { font-size: 0.75rem; color: var(--white-dim); letter-spacing: 1px; text-transform: uppercase; }

  /* ===== NAV ===== */
  .nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 1rem 2rem;
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(6,14,31,0.9);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(41,121,255,0.15);
    transition: all 0.3s;
  }
  .nav-logo {
    font-family: 'Rajdhani', sans-serif; font-size: 1.5rem; font-weight: 700;
    display: flex; align-items: center; gap: 0.5rem;
  }
  .nav-logo .logo-icon {
    width: 36px; height: 36px;
    background: linear-gradient(135deg, var(--blue-electric), #0d47a1);
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; box-shadow: var(--glow-blue);
  }
  .nav-links {
    display: flex; gap: 2rem; list-style: none;
  }
  .nav-links a {
    color: var(--white-dim); text-decoration: none;
    font-size: 0.9rem; letter-spacing: 0.5px;
    transition: color 0.3s;
    font-weight: 500;
  }
  .nav-links a:hover { color: var(--blue-glow); }

  /* ===== SECTION COMMON ===== */
  .section {
    padding: 6rem 2rem;
    max-width: 1200px; margin: 0 auto;
  }
  .section-tag {
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.7rem; letter-spacing: 3px; text-transform: uppercase;
    color: var(--blue-glow); margin-bottom: 0.75rem;
    display: flex; align-items: center; gap: 0.75rem;
  }
  .section-tag::before { content: '//'; color: var(--gold); }
  .section-title {
    font-family: 'Rajdhani', sans-serif;
    font-size: clamp(2rem, 4vw, 3rem); font-weight: 700;
    line-height: 1.1; margin-bottom: 1rem;
  }
  .section-desc { color: var(--white-dim); max-width: 500px; line-height: 1.7; font-weight: 300; }

  /* ===== FEATURE CARDS ===== */
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem; margin-top: 4rem;
  }

  .feature-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 16px; padding: 1.75rem;
    backdrop-filter: blur(10px);
    position: relative; overflow: hidden;
    transition: all 0.4s ease;
    cursor: pointer;
  }
  .feature-card::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(41,121,255,0.05) 0%, transparent 60%);
    opacity: 0; transition: opacity 0.4s;
  }
  .feature-card:hover {
    border-color: rgba(41,121,255,0.6);
    transform: translateY(-6px);
    box-shadow: var(--glow-blue);
  }
  .feature-card:hover::before { opacity: 1; }

  .feature-card.danger { border-color: rgba(229,57,53,0.3); }
  .feature-card.danger:hover { border-color: rgba(255,23,68,0.7); box-shadow: var(--glow-red); }
  .feature-card.success { border-color: rgba(0,230,118,0.2); }
  .feature-card.success:hover { border-color: rgba(0,230,118,0.6); box-shadow: var(--glow-green); }
  .feature-card.gold { border-color: rgba(255,193,7,0.2); }
  .feature-card.gold:hover { border-color: rgba(255,193,7,0.6); box-shadow: var(--glow-gold); }

  .card-icon {
    width: 52px; height: 52px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem; margin-bottom: 1.2rem;
  }
  .card-icon.blue { background: rgba(41,121,255,0.15); }
  .card-icon.red { background: rgba(229,57,53,0.15); }
  .card-icon.green { background: rgba(0,230,118,0.12); }
  .card-icon.gold { background: rgba(255,193,7,0.12); }

  .card-title {
    font-family: 'Rajdhani', sans-serif; font-size: 1.3rem; font-weight: 700;
    margin-bottom: 0.5rem;
  }
  .card-desc { color: var(--white-dim); font-size: 0.9rem; line-height: 1.6; font-weight: 300; }

  /* ===== LIVE DASHBOARD ===== */
  .dashboard-wrap {
    background: var(--blue-dark);
    padding: 6rem 0; overflow: hidden;
    border-top: 1px solid rgba(41,121,255,0.1);
    border-bottom: 1px solid rgba(41,121,255,0.1);
  }
  .dashboard-inner {
    max-width: 1200px; margin: 0 auto; padding: 0 2rem;
  }
  .dashboard-grid {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: auto auto;
    gap: 1.25rem; margin-top: 3rem;
  }

  .dash-card {
    background: rgba(10,22,40,0.9);
    border: 1px solid rgba(41,121,255,0.2);
    border-radius: 14px; padding: 1.5rem;
    position: relative; overflow: hidden;
  }
  .dash-card.wide { grid-column: span 2; }
  .dash-card.tall { grid-row: span 2; }

  .dash-label {
    font-family: 'Share Tech Mono', monospace;
    font-size: 0.65rem; letter-spacing: 2px; text-transform: uppercase;
    color: var(--white-dim); margin-bottom: 0.75rem;
  }
  .dash-value {
    font-family: 'Rajdhani', sans-serif; font-size: 3rem; font-weight: 700;
    line-height: 1; color: var(--blue-glow);
  }
  .dash-value.danger { color: var(--red-hot); }
  .dash-value.safe { color: var(--green-safe); }
  .dash-value.gold { color: var(--gold); }
  .dash-unit { font-size: 1rem; color: var(--white-dim); margin-left: 0.25rem; }

  .speed-gauge {
    position: relative; width: 160px; height: 160px; margin: 0 auto;
  }
  .gauge-svg { width: 100%; height: 100%; }

  .status-pill {
    display: inline-flex; align-items: center; gap: 0.5rem;
    padding: 0.3rem 0.85rem; border-radius: 50px;
    font-size: 0.78rem; font-weight: 600; margin-top: 0.75rem;
    letter-spacing: 0.5px;
  }
  .status-pill.alert { background: rgba(229,57,53,0.2); color: #ff6b6b; border: 1px solid rgba(229,57,53,0.4); }
  .status-pill.safe { background: rgba(0,230,118,0.15); color: var(--green-safe); border: 1px solid rgba(0,230,118,0.3); }
  .status-pill.warn { background: rgba(255,193,7,0.15); color: var(--gold); border: 1px solid rgba(255,193,7,0.3); }
  .status-pill::before { content:''; width:6px;height:6px;border-radius:50%;background:currentColor;animation:blink 1.5s infinite; }

  .mini-map {
    height: 120px; background: linear-gradient(135deg, #0d2a1a, #0a2212);
    border-radius: 10px; position: relative; overflow: hidden; margin-top: 0.75rem;
  }
  .map-road {
    position: absolute; left: 50%; transform: translateX(-50%);
    top: 0; bottom: 0; width: 30px;
    background: rgba(255,255,255,0.06);
  }
  .map-route {
    position: absolute; left: 50%; transform: translateX(-50%);
    top: 0; bottom: 0; width: 4px;
    background: linear-gradient(to bottom, var(--green-safe), var(--blue-electric));
    border-radius: 2px;
    box-shadow: 0 0 10px var(--green-safe);
  }
  .map-rider {
    position: absolute; left: 50%; transform: translateX(-50%);
    width: 14px; height: 14px; border-radius: 50%;
    background: var(--gold); box-shadow: var(--glow-gold);
    animation: riderMove 3s ease-in-out infinite;
  }
  @keyframes riderMove {
    0%,100%{ top: 60%; } 50%{ top: 40%; }
  }
  .map-label {
    position: absolute; top: 0.5rem; right: 0.5rem;
    font-family: 'Share Tech Mono', monospace; font-size: 0.6rem;
    color: var(--green-safe); letter-spacing: 1px;
  }

  .progress-bar {
    height: 6px; background: rgba(255,255,255,0.08);
    border-radius: 3px; margin-top: 0.75rem; overflow: hidden;
  }
  .progress-fill {
    height: 100%; border-radius: 3px;
    background: linear-gradient(90deg, var(--blue-electric), var(--blue-glow));
    transition: width 1s ease;
    box-shadow: 0 0 10px rgba(41,121,255,0.5);
  }
  .progress-fill.gold { background: linear-gradient(90deg, #f57f17, var(--gold)); }
  .progress-fill.green { background: linear-gradient(90deg, var(--green-mid), var(--green-safe)); }

  /* ===== SOS SECTION ===== */
  .sos-section {
    text-align: center; padding: 6rem 2rem;
    background: linear-gradient(135deg, #1a0000, #0d0000, var(--blue-deep));
    position: relative; overflow: hidden;
  }
  .sos-bg-glow {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%,-50%);
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(229,57,53,0.12) 0%, transparent 70%);
    border-radius: 50%;
    animation: pulse 3s ease-in-out infinite;
  }
  .sos-btn-wrap {
    position: relative; display: inline-block; margin: 3rem 0;
  }
  .sos-ring {
    position: absolute; inset: -20px; border-radius: 50%;
    border: 2px solid rgba(229,57,53,0.3);
    animation: sosRing 2s ease-in-out infinite;
  }
  .sos-ring:nth-child(2) { inset: -40px; animation-delay: 0.5s; opacity: 0.5; }
  .sos-ring:nth-child(3) { inset: -60px; animation-delay: 1s; opacity: 0.25; }
  @keyframes sosRing {
    0% { transform: scale(0.9); opacity: 1; }
    100% { transform: scale(1.2); opacity: 0; }
  }
  .sos-btn {
    width: 160px; height: 160px; border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #ef5350, #b71c1c);
    border: 4px solid #ef5350;
    box-shadow: 0 0 60px rgba(229,57,53,0.7), inset 0 4px 20px rgba(255,255,255,0.15);
    font-family: 'Rajdhani', sans-serif; font-size: 2.5rem; font-weight: 700;
    color: white; cursor: pointer;
    transition: all 0.2s ease;
    position: relative; z-index: 5;
    display: flex; align-items: center; justify-content: center;
  }
  .sos-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 0 80px rgba(255,23,68,0.9), inset 0 4px 20px rgba(255,255,255,0.2);
  }
  .sos-btn:active { transform: scale(0.97); }

  .sos-actions {
    display: flex; gap: 1.5rem; justify-content: center; flex-wrap: wrap;
    margin-top: 2rem;
  }
  .sos-action-card {
    background: rgba(229,57,53,0.08);
    border: 1px solid rgba(229,57,53,0.25);
    border-radius: 12px; padding: 1.25rem 1.75rem;
    text-align: center; min-width: 160px;
    transition: all 0.3s;
  }
  .sos-action-card:hover {
    background: rgba(229,57,53,0.15);
    border-color: rgba(229,57,53,0.5);
    transform: translateY(-4px);
  }
  .sos-action-icon { font-size: 2rem; margin-bottom: 0.5rem; }
  .sos-action-label { font-size: 0.85rem; color: var(--white-dim); }

  /* ===== REWARDS ===== */
  .rewards-wrap {
    padding: 6rem 2rem;
    max-width: 1200px; margin: 0 auto;
  }
  .rewards-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 3rem; margin-top: 3rem; align-items: start;
  }
  .leaderboard {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 16px; overflow: hidden;
  }
  .lb-header {
    padding: 1.25rem 1.5rem;
    background: rgba(41,121,255,0.1);
    border-bottom: 1px solid var(--card-border);
    font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700;
    display: flex; align-items: center; justify-content: space-between;
  }
  .lb-row {
    display: flex; align-items: center; gap: 1rem;
    padding: 1rem 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    transition: background 0.2s;
  }
  .lb-row:hover { background: rgba(41,121,255,0.06); }
  .lb-rank {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 0.85rem;
    flex-shrink: 0;
  }
  .lb-rank.gold-rank { background: linear-gradient(135deg,#f9a825,#ffd54f); color: #333; }
  .lb-rank.silver-rank { background: linear-gradient(135deg,#90a4ae,#cfd8dc); color: #333; }
  .lb-rank.bronze-rank { background: linear-gradient(135deg,#a1887f,#d7ccc8); color: #333; }
  .lb-rank.other-rank { background: rgba(255,255,255,0.1); color: var(--white-dim); }
  .lb-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, var(--blue-mid), var(--blue-bright));
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
  }
  .lb-name { flex: 1; font-weight: 600; font-size: 0.95rem; }
  .lb-points {
    font-family: 'Rajdhani', sans-serif; font-weight: 700;
    color: var(--gold); font-size: 1.1rem;
  }
  .lb-badge { font-size: 0.75rem; }

  .rewards-panel { display: flex; flex-direction: column; gap: 1.25rem; }
  .reward-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 14px; padding: 1.5rem;
    display: flex; gap: 1.25rem; align-items: center;
    transition: all 0.3s;
  }
  .reward-card:hover { border-color: rgba(255,193,7,0.4); box-shadow: var(--glow-gold); transform: translateX(6px); }
  .reward-icon { font-size: 2.5rem; flex-shrink: 0; }
  .reward-title { font-family: 'Rajdhani', sans-serif; font-weight: 700; font-size: 1.15rem; }
  .reward-desc { color: var(--white-dim); font-size: 0.85rem; margin-top: 0.25rem; }
  .reward-pts {
    margin-left: auto; font-family: 'Rajdhani', sans-serif;
    font-size: 1.5rem; font-weight: 700; color: var(--gold);
    flex-shrink: 0; text-align: right;
  }
  .reward-pts small { display: block; font-size: 0.65rem; color: var(--white-dim); font-family: 'Exo 2', sans-serif; }

  /* ===== ALERTS FEED ===== */
  .alerts-feed {
    position: fixed; bottom: 2rem; right: 2rem; z-index: 200;
    display: flex; flex-direction: column; gap: 0.75rem;
    max-width: 320px;
  }
  .alert-toast {
    background: rgba(10,22,40,0.95);
    border-radius: 12px; padding: 1rem 1.25rem;
    display: flex; gap: 0.75rem; align-items: flex-start;
    backdrop-filter: blur(16px);
    animation: toastIn 0.4s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
  @keyframes toastIn {
    from { opacity: 0; transform: translateX(40px); }
    to { opacity: 1; transform: translateX(0); }
  }
  .alert-toast.sos { border-left: 4px solid var(--red-hot); }
  .alert-toast.warn { border-left: 4px solid var(--gold); }
  .alert-toast.safe { border-left: 4px solid var(--green-safe); }
  .toast-icon { font-size: 1.25rem; flex-shrink: 0; margin-top: 1px; }
  .toast-title { font-weight: 700; font-size: 0.9rem; margin-bottom: 0.2rem; }
  .toast-msg { font-size: 0.8rem; color: var(--white-dim); line-height: 1.4; }
  .toast-time { font-family: 'Share Tech Mono', monospace; font-size: 0.65rem; color: rgba(255,255,255,0.3); margin-top: 0.25rem; }
  .toast-close {
    margin-left: auto; background: none; border: none; color: var(--white-dim);
    cursor: pointer; font-size: 1rem; padding: 0; flex-shrink: 0;
  }

  /* ===== MODAL ===== */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 300;
    background: rgba(0,0,0,0.8); backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    padding: 2rem;
    animation: fadeIn 0.3s ease;
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .modal {
    background: var(--blue-dark);
    border: 1px solid var(--card-border);
    border-radius: 20px; padding: 2.5rem;
    max-width: 480px; width: 100%;
    text-align: center;
    animation: scaleIn 0.3s ease;
    position: relative;
  }
  @keyframes scaleIn { from{transform:scale(0.9);opacity:0} to{transform:scale(1);opacity:1} }
  .modal-close {
    position: absolute; top: 1rem; right: 1rem;
    background: rgba(255,255,255,0.08); border: none; color: white;
    width: 32px; height: 32px; border-radius: 50%; cursor: pointer;
    font-size: 1rem; display: flex; align-items: center; justify-content: center;
  }
  .modal-title { font-family: 'Rajdhani', sans-serif; font-size: 1.75rem; font-weight: 700; margin-bottom: 0.5rem; }
  .modal-desc { color: var(--white-dim); font-size: 0.95rem; line-height: 1.6; }

  /* ===== FATIGUE CHECKER ===== */
  .fatigue-section {
    padding: 6rem 2rem;
    background: linear-gradient(180deg, var(--blue-deep), var(--blue-dark));
  }
  .fatigue-inner { max-width: 800px; margin: 0 auto; text-align: center; }
  .fatigue-timer {
    font-family: 'Share Tech Mono', monospace;
    font-size: 4rem; color: var(--blue-glow);
    margin: 2rem 0;
    text-shadow: var(--glow-blue);
  }
  .fatigue-bar-wrap {
    background: rgba(255,255,255,0.06); border-radius: 12px; height: 20px;
    overflow: hidden; margin: 1.5rem 0; position: relative;
  }
  .fatigue-fill {
    height: 100%; border-radius: 12px;
    transition: width 0.5s ease, background 0.5s ease;
  }
  .fatigue-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2rem; }
  .btn-danger {
    padding: 0.85rem 2rem;
    background: linear-gradient(135deg, var(--red-sos), #8b0000);
    border: none; border-radius: 8px; color: white;
    font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700;
    cursor: pointer; box-shadow: var(--glow-red);
    transition: all 0.3s;
  }
  .btn-danger:hover { transform: translateY(-3px); box-shadow: 0 0 40px rgba(229,57,53,0.8); }
  .btn-success {
    padding: 0.85rem 2rem;
    background: linear-gradient(135deg, #00695c, #00897b);
    border: none; border-radius: 8px; color: white;
    font-family: 'Rajdhani', sans-serif; font-size: 1.1rem; font-weight: 700;
    cursor: pointer; box-shadow: var(--glow-green);
    transition: all 0.3s;
  }
  .btn-success:hover { transform: translateY(-3px); }

  /* ===== FOOTER ===== */
  .footer {
    background: #060e1f;
    border-top: 1px solid rgba(41,121,255,0.15);
    padding: 3rem 2rem; text-align: center;
  }
  .footer-logo {
    font-family: 'Rajdhani', sans-serif; font-size: 1.75rem; font-weight: 700;
    margin-bottom: 1rem;
  }
  .footer-desc { color: var(--white-dim); font-size: 0.9rem; margin-bottom: 2rem; max-width: 500px; margin-left: auto; margin-right: auto; }
  .footer-bottom { font-size: 0.75rem; color: rgba(255,255,255,0.2); margin-top: 2rem; }

  /* ===== ANIMATIONS ===== */
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* ===== RESPONSIVE ===== */
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .dashboard-grid { grid-template-columns: 1fr 1fr; }
    .dash-card.wide { grid-column: span 2; }
    .rewards-grid { grid-template-columns: 1fr; }
    .hero-stats { gap: 1.5rem; }
    .alerts-feed { max-width: 280px; right: 1rem; bottom: 1rem; }
  }
  @media (max-width: 480px) {
    .dashboard-grid { grid-template-columns: 1fr; }
    .dash-card.wide { grid-column: span 1; }
  }

  /* ===== ACTIVE DELIVERY BANNER ===== */
  .delivery-banner {
    background: linear-gradient(90deg, rgba(0,200,83,0.12), rgba(0,230,118,0.06));
    border: 1px solid rgba(0,230,118,0.25);
    border-radius: 12px; padding: 1rem 1.5rem;
    display: flex; align-items: center; gap: 1rem;
    margin-bottom: 1.5rem; flex-wrap: wrap;
  }
  .delivery-dot {
    width: 12px; height: 12px; border-radius: 50%;
    background: var(--green-safe); box-shadow: var(--glow-green);
    animation: blink 1s infinite; flex-shrink: 0;
  }
  .delivery-text { flex: 1; }
  .delivery-title { font-weight: 700; font-size: 0.95rem; color: var(--green-safe); }
  .delivery-sub { font-size: 0.8rem; color: var(--white-dim); }

  /* ===== SCROLL INDICATOR ===== */
  .scroll-indicator {
    position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
    color: var(--white-dim); font-size: 0.75rem; letter-spacing: 2px;
    text-transform: uppercase; animation: float 2s ease-in-out infinite;
  }
  @keyframes float { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)} }
  .scroll-arrow { font-size: 1.2rem; }
`;

const LEADERBOARD = [
  { rank: 1, name: "Ravi Kumar", pts: 4820, emoji: "🏍️", badge: "🥇" },
  { rank: 2, name: "Priya Singh", pts: 4310, emoji: "🛵", badge: "🥈" },
  { rank: 3, name: "Amit Patel", pts: 3980, emoji: "🚚", badge: "🥉" },
  { rank: 4, name: "Sunita Rao", pts: 3450, emoji: "🏍️", badge: "⭐" },
  { rank: 5, name: "Kiran Das", pts: 2870, emoji: "🛵", badge: "⭐" },
];

const REWARDS = [
  { icon: "🏆", title: "Zero Incident Month", desc: "Complete 30 days without any accident", pts: 500 },
  { icon: "⚡", title: "Speed Compliance", desc: "Stay under limits for 100 deliveries", pts: 200 },
  { icon: "😴", title: "Rest Champion", desc: "Take all scheduled breaks for a week", pts: 150 },
  { icon: "🛡️", title: "SOS Responder", desc: "Help a fellow rider in distress", pts: 300 },
];

interface Toast {
  id: number;
  type: "sos" | "warn" | "safe";
  icon: string;
  title: string;
  msg: string;
  time: string;
}

let toastIdCounter = 0;

export default function App() {
  const [speed, setSpeed] = useState(47);
  const [points, setPoints] = useState(3240);
  const [deliveries] = useState(12);
  const [isDelivering, setIsDelivering] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showSosModal, setShowSosModal] = useState(false);
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);
  const [sosActive, setSosActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(3 * 60 * 60 + 30 * 60);
  const sosRef = useRef<number | null>(null);

  // Simulate live speed changes
  useEffect(() => {
    const iv = setInterval(() => {
      setSpeed(s => {
        const delta = (Math.random() - 0.5) * 8;
        return Math.max(0, Math.min(80, Math.round(s + delta)));
      });
    }, 2000);
    return () => clearInterval(iv);
  }, []);

  // Simulate riding timer
  useEffect(() => {
    const iv = setInterval(() => {
      setTimerSeconds(t => t + 1);
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  // Auto-alerts
  useEffect(() => {
    const ALERTS: Omit<Toast, "id" | "time">[] = [
      { type: "warn", icon: "⚠️", title: "Risky Zone Ahead", msg: "High accident area in 300m. Slow down." },
      { type: "safe", icon: "✅", title: "+50 Points Earned", msg: "Great driving for the past 30 mins!" },
      { type: "warn", icon: "😴", title: "Fatigue Alert", msg: "You've been riding 3.5 hrs. Consider a break." },
      { type: "safe", icon: "🛡️", title: "Safe Route Found", msg: "New route avoids heavy traffic zone." },
      { type: "sos", icon: "🚨", title: "Accident Nearby", msg: "Rider #247 triggered SOS 0.8km away." },
    ];
    let i = 0;
    const fire = () => {
      const a = ALERTS[i % ALERTS.length];
      addToast(a);
      i++;
    };
    fire();
    const iv = setInterval(fire, 7000);
    return () => clearInterval(iv);
  }, []);

  const addToast = (a: Omit<Toast, "id" | "time">) => {
    const id = ++toastIdCounter;
    const now = new Date();
    const time = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setToasts(t => [...t.slice(-3), { ...a, id, time }]);
    setTimeout(() => removeToast(id), 6000);
  };

  const removeToast = (id: number) => {
    setToasts(t => t.filter(x => x.id !== id));
  };

  const triggerSOS = () => {
    setShowSosModal(true);
    setSosCountdown(9);
  };

  useEffect(() => {
    if (sosCountdown === null) return;
    if (sosCountdown <= 0) {
      setSosActive(true);
      setShowSosModal(false);
      setSosCountdown(null);
      addToast({ type: "sos", icon: "🚨", title: "SOS SENT!", msg: "Emergency team notified. Help is on the way." });
      return;
    }
    sosRef.current = setTimeout(() => setSosCountdown(c => (c ?? 1) - 1), 1000);
    return () => clearTimeout(sosRef.current!);
  }, [sosCountdown]);

  const cancelSOS = () => {
    clearTimeout(sosRef.current!);
    setSosCountdown(null);
    setShowSosModal(false);
    addToast({ type: "safe", icon: "✅", title: "SOS Cancelled", msg: "Glad you're okay! Stay safe out there." });
  };

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const fatiguePct = Math.min(100, (timerSeconds / (5 * 3600)) * 100);
  const fatigueColor =
    fatiguePct < 50 ? "#00e676" : fatiguePct < 75 ? "#ffc107" : "#ff1744";

  const speedColor = speed > 60 ? "#ff1744" : speed > 40 ? "#ffc107" : "#00e676";
  const speedPct = (speed / 80) * 100;

  // SVG Gauge
  const r = 66;
  const cx = 80; const cy = 80;
  const startAngle = 220;
  const toRad = (deg: number) => deg * (Math.PI / 180);
  const describeArc = (start: number, end: number) => {
    const s = toRad(start); const e = toRad(end);
    const x1 = cx + r * Math.cos(s); const y1 = cy - r * Math.sin(s);
    const x2 = cx + r * Math.cos(e); const y2 = cy - r * Math.sin(e);
    const large = Math.abs(start - end) > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 0 ${x2} ${y2}`;
  };
  const needleAngle = startAngle - (speedPct / 100) * (startAngle - (-40));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <div className="logo-icon">🛡️</div>
          <span>Smart<span style={{ color: "var(--gold)" }}>Safety</span></span>
        </div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
          <li><a href="#sos">SOS</a></li>
          <li><a href="#fatigue">Fatigue</a></li>
          <li><a href="#rewards">Rewards</a></li>
        </ul>
        <button className="btn-primary" style={{ padding: "0.6rem 1.5rem", fontSize: "0.9rem" }}
          onClick={() => { setIsDelivering(v => !v); addToast(isDelivering ? { type: "warn", icon: "⏸️", title: "Delivery Paused", msg: "Stay safe. Resume when ready." } : { type: "safe", icon: "🚀", title: "Delivery Started!", msg: "Have a safe ride. We're watching." }); }}>
          {isDelivering ? "⏸ Pause" : "▶ Start"}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" style={{ paddingTop: "80px" }}>
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-badge">🔴 LIVE — Real-Time Safety System</div>
        <h1 className="hero-title">
          <span>Smart</span><br />
          <span className="accent">Safety</span><br />
          <span>Assistant</span>
        </h1>
        <p className="hero-sub">
          AI-powered protection for delivery workers. Live monitoring, accident detection, SOS alerts — all in one.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" })}>
            🚀 View Dashboard
          </button>
          <button className="btn-outline" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Features
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">98%</span>
            <span className="stat-label">Safety Rate</span>
          </div>
          <div className="stat">
            <span className="stat-num">2.4s</span>
            <span className="stat-label">SOS Response</span>
          </div>
          <div className="stat">
            <span className="stat-num">50K+</span>
            <span className="stat-label">Active Riders</span>
          </div>
          <div className="stat">
            <span className="stat-num">₹0</span>
            <span className="stat-label">Cost to Rider</span>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="section-tag">Core Modules</div>
        <h2 className="section-title">Everything to Keep<br /><span style={{ color: "var(--blue-glow)" }}>Riders Safe</span></h2>
        <p className="section-desc">Six intelligent systems working together in real-time to protect every delivery worker on the road.</p>

        <div className="features-grid">
          <div className="feature-card">
            <div className="card-icon blue">📍</div>
            <div className="card-title">Live GPS Monitoring</div>
            <div className="card-desc">Real-time speed tracking, location sharing, and risky zone alerts as you ride. Know what's ahead before you get there.</div>
          </div>
          <div className="feature-card danger">
            <div className="card-icon red">💥</div>
            <div className="card-title">Accident Detection</div>
            <div className="card-desc">AI detects sudden impact via accelerometer. Auto-counts down 9 seconds, then blasts SOS to emergency contacts if no response.</div>
          </div>
          <div className="feature-card">
            <div className="card-icon blue">🗺️</div>
            <div className="card-title">Safe Route Suggestion</div>
            <div className="card-desc">Avoids accident-prone zones, heavy traffic, and dangerous road conditions. Always finds the safest path to your destination.</div>
          </div>
          <div className="feature-card">
            <div className="card-icon blue">😴</div>
            <div className="card-title">Fatigue Alert System</div>
            <div className="card-desc">Tracks continuous riding hours and alerts you when it's time to rest. Your safety &gt; your delivery time. Always.</div>
          </div>
          <div className="feature-card success">
            <div className="card-icon green">🆘</div>
            <div className="card-title">Emergency SOS</div>
            <div className="card-desc">One tap sends your location to emergency services, your company, and nearby riders. Help is never more than 2.4 seconds away.</div>
          </div>
          <div className="feature-card gold">
            <div className="card-icon gold">🏆</div>
            <div className="card-title">Rewards for Safe Driving</div>
            <div className="card-desc">Earn points for every safe delivery. Redeem for fuel vouchers, bonuses, and exclusive badges. Safe riding pays off literally.</div>
          </div>
        </div>
      </section>

      {/* LIVE DASHBOARD */}
      <div className="dashboard-wrap" id="dashboard">
        <div className="dashboard-inner">
          <div className="section-tag">Live Feed</div>
          <h2 className="section-title">Your Rider <span style={{ color: "var(--blue-glow)" }}>Dashboard</span></h2>

          {isDelivering && (
            <div className="delivery-banner" style={{ marginTop: "1.5rem" }}>
              <div className="delivery-dot" />
              <div className="delivery-text">
                <div className="delivery-title">🟢 DELIVERY MODE ACTIVE</div>
                <div className="delivery-sub">Monitoring your ride in real-time. All systems online.</div>
              </div>
              <span style={{ fontFamily: "'Share Tech Mono', monospace", color: "var(--green-safe)", fontSize: "0.85rem" }}>
                {fmt(timerSeconds)} elapsed
              </span>
            </div>
          )}

          <div className="dashboard-grid">
            {/* Speed Gauge */}
            <div className="dash-card">
              <div className="dash-label">Current Speed</div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <svg width="160" height="160" viewBox="0 0 160 160" className="gauge-svg">
                  <path d={describeArc(220, -40)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" strokeLinecap="round" />
                  <path d={describeArc(220, 220 - (speedPct / 100) * 260)} fill="none" stroke={speedColor} strokeWidth="12" strokeLinecap="round"
                    style={{ filter: `drop-shadow(0 0 8px ${speedColor})`, transition: "all 0.5s ease" }} />
                  <line
                    x1={cx} y1={cy}
                    x2={cx + 52 * Math.cos(toRad(needleAngle))}
                    y2={cy - 52 * Math.sin(toRad(needleAngle))}
                    stroke="white" strokeWidth="3" strokeLinecap="round"
                    style={{ transition: "all 0.5s ease" }}
                  />
                  <circle cx={cx} cy={cy} r="6" fill="white" />
                  <text x={cx} y={cy + 28} textAnchor="middle" fill={speedColor} fontSize="28" fontFamily="Rajdhani, sans-serif" fontWeight="700"
                    style={{ transition: "fill 0.5s" }}>
                    {speed}
                  </text>
                  <text x={cx} y={cy + 44} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="Share Tech Mono, monospace">
                    km/h
                  </text>
                </svg>
                <div className={`status-pill ${speed > 60 ? "alert" : speed > 40 ? "warn" : "safe"}`}>
                  {speed > 60 ? "🚨 Over Speed Limit" : speed > 40 ? "⚠️ Moderate Speed" : "✅ Safe Speed"}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="dash-card wide">
              <div className="dash-label">Live Route</div>
              <div className="mini-map" style={{ height: "180px" }}>
                <div className="map-road" />
                <div className="map-route" />
                <div className="map-rider" />
                <div className="map-label">LIVE GPS</div>
                <div style={{ position: "absolute", bottom: "0.75rem", left: "0.75rem", fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", color: "rgba(255,255,255,0.4)" }}>
                  17.3850° N, 78.4867° E · Hyderabad
                </div>
                <div style={{ position: "absolute", top: "50%", right: "1rem", transform: "translateY(-50%)", background: "rgba(0,200,83,0.15)", border: "1px solid rgba(0,230,118,0.3)", borderRadius: "8px", padding: "0.4rem 0.75rem" }}>
                  <div style={{ fontSize: "0.65rem", color: "var(--green-safe)", fontFamily: "Share Tech Mono, monospace" }}>✅ SAFER ROUTE</div>
                  <div style={{ fontSize: "0.55rem", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>Suggested</div>
                </div>
              </div>
            </div>

            {/* Deliveries */}
            <div className="dash-card">
              <div className="dash-label">Today's Deliveries</div>
              <div className="dash-value safe">{deliveries}</div>
              <span style={{ color: "var(--white-dim)", fontSize: "0.8rem" }}>completed</span>
              <div className="progress-bar" style={{ marginTop: "1rem" }}>
                <div className="progress-fill green" style={{ width: `${(deliveries / 20) * 100}%` }} />
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--white-dim)", marginTop: "0.5rem" }}>Target: 20 deliveries</div>
            </div>

            {/* Points */}
            <div className="dash-card">
              <div className="dash-label">Safety Points</div>
              <div className="dash-value gold">{points.toLocaleString()}</div>
              <div className="progress-bar">
                <div className="progress-fill gold" style={{ width: `${(points / 5000) * 100}%` }} />
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--white-dim)", marginTop: "0.5rem" }}>Next reward at 3,500 pts</div>
              <button className="btn-primary" style={{ marginTop: "0.75rem", fontSize: "0.8rem", padding: "0.5rem 1rem", width: "100%" }}
                onClick={() => { setPoints(p => p + 50); addToast({ type: "safe", icon: "⭐", title: "+50 Points!", msg: "Safe riding streak bonus earned." }); }}>
                + Claim Bonus
              </button>
            </div>

            {/* Ride Hours */}
            <div className="dash-card wide">
              <div className="dash-label">Continuous Riding Time</div>
              <div style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
                <div>
                  <div className="dash-value" style={{ color: fatiguePct > 75 ? "var(--red-hot)" : fatiguePct > 50 ? "var(--gold)" : "var(--blue-glow)" }}>
                    {fmt(timerSeconds).slice(0, 5)}
                  </div>
                  <span style={{ color: "var(--white-dim)", fontSize: "0.8rem" }}>hrs:min</span>
                </div>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--white-dim)", marginBottom: "0.5rem" }}>
                    <span>Fatigue Level</span><span>{Math.round(fatiguePct)}%</span>
                  </div>
                  <div className="fatigue-bar-wrap" style={{ margin: 0 }}>
                    <div className="fatigue-fill" style={{ width: `${fatiguePct}%`, background: `linear-gradient(90deg, #00e676, ${fatigueColor})` }} />
                  </div>
                  <div style={{ marginTop: "0.5rem" }}>
                    <span className={`status-pill ${fatiguePct > 75 ? "alert" : fatiguePct > 50 ? "warn" : "safe"}`}>
                      {fatiguePct > 75 ? "Take a Break Now!" : fatiguePct > 50 ? "Break Recommended" : "Fully Alert"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SOS SECTION */}
      <div className="sos-section" id="sos">
        <div className="sos-bg-glow" />
        <div className="section-tag" style={{ justifyContent: "center" }}>Emergency System</div>
        <h2 className="section-title" style={{ marginBottom: "0.5rem" }}>
          Emergency <span style={{ color: "var(--red-sos)" }}>SOS</span>
        </h2>
        <p style={{ color: "var(--white-dim)", fontSize: "0.95rem", maxWidth: "450px", margin: "0 auto" }}>
          One press alerts emergency services, your company support team, and nearby riders — all simultaneously.
        </p>

        <div className="sos-btn-wrap">
          {[0, 1, 2].map(i => <div key={i} className="sos-ring" />)}
          <button className="sos-btn" onClick={triggerSOS} disabled={sosActive}>
            {sosActive ? "📡" : "SOS"}
          </button>
        </div>

        {sosActive && (
          <div style={{ background: "rgba(229,57,53,0.15)", border: "1px solid rgba(229,57,53,0.4)", borderRadius: "12px", padding: "1rem 2rem", display: "inline-block", marginBottom: "2rem" }}>
            <div style={{ color: "var(--red-hot)", fontWeight: 700, fontFamily: "Rajdhani, sans-serif", fontSize: "1.2rem" }}>
              🚨 SOS ALERT ACTIVE — Help is on the way!
            </div>
            <button onClick={() => { setSosActive(false); addToast({ type: "safe", icon: "✅", title: "SOS Cleared", msg: "Emergency cancelled. Stay safe!" }); }}
              style={{ marginTop: "0.5rem", background: "none", border: "1px solid rgba(255,255,255,0.3)", color: "white", borderRadius: "6px", padding: "0.3rem 1rem", cursor: "pointer", fontSize: "0.85rem" }}>
              I'm OK — Cancel
            </button>
          </div>
        )}

        <div className="sos-actions">
          <div className="sos-action-card">
            <div className="sos-action-icon">🚑</div>
            <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>Emergency Services</div>
            <div className="sos-action-label">Ambulance + Police</div>
          </div>
          <div className="sos-action-card">
            <div className="sos-action-icon">🏢</div>
            <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>Support Team</div>
            <div className="sos-action-label">Company notified instantly</div>
          </div>
          <div className="sos-action-card">
            <div className="sos-action-icon">🏍️</div>
            <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>Nearby Riders</div>
            <div className="sos-action-label">Alert sent to 3 riders</div>
          </div>
          <div className="sos-action-card">
            <div className="sos-action-icon">📍</div>
            <div style={{ fontWeight: 700, marginBottom: "0.25rem" }}>Live Location</div>
            <div className="sos-action-label">Shared continuously</div>
          </div>
        </div>
      </div>

      {/* FATIGUE SECTION */}
      <div className="fatigue-section" id="fatigue">
        <div className="fatigue-inner">
          <div className="section-tag" style={{ justifyContent: "center" }}>Fatigue Management</div>
          <h2 className="section-title">Know When to <span style={{ color: "var(--gold)" }}>Rest</span></h2>
          <p style={{ color: "var(--white-dim)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.7 }}>
            Drowsy driving causes 20% of all road accidents. SmartSafety tracks your continuous ride time and mandates breaks automatically.
          </p>

          <div className="fatigue-timer">{fmt(timerSeconds)}</div>

          <div style={{ fontSize: "0.85rem", color: "var(--white-dim)", marginBottom: "0.75rem" }}>
            Fatigue Level — {Math.round(fatiguePct)}% of max recommended ride time
          </div>
          <div className="fatigue-bar-wrap">
            <div className="fatigue-fill" style={{ width: `${fatiguePct}%`, background: `linear-gradient(90deg, #00e676, #ffc107, ${fatigueColor})` }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginTop: "2rem", maxWidth: "600px", margin: "2rem auto 0" }}>
            {[["🟢", "0–2h", "Fresh & Alert"], ["🟡", "2–4h", "Take a break soon"], ["🔴", "4h+", "Mandatory rest!"]].map(([icon, time, label]) => (
              <div key={time} style={{ textAlign: "center", background: "rgba(255,255,255,0.04)", borderRadius: "10px", padding: "1rem" }}>
                <div style={{ fontSize: "1.5rem" }}>{icon}</div>
                <div style={{ fontFamily: "Rajdhani, sans-serif", fontWeight: 700, fontSize: "1rem", marginTop: "0.25rem" }}>{time}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--white-dim)", marginTop: "0.2rem" }}>{label}</div>
              </div>
            ))}
          </div>

          <div className="fatigue-actions">
            <button className="btn-success" onClick={() => { setTimerSeconds(0); addToast({ type: "safe", icon: "☕", title: "Break Started!", msg: "Great choice. Rest up and come back fresh." }); }}>
              ☕ Log Break — Reset Timer
            </button>
            <button className="btn-danger" onClick={() => addToast({ type: "warn", icon: "⚠️", title: "Ride Continued", msg: "Please take a break within 30 minutes." })}>
              ⚡ Continue Anyway
            </button>
          </div>
        </div>
      </div>

      {/* REWARDS */}
      <div className="rewards-wrap" id="rewards">
        <div className="section-tag">Incentive Program</div>
        <h2 className="section-title">Rewards for <span style={{ color: "var(--gold)" }}>Safe Driving</span></h2>
        <p className="section-desc">Safety pays — literally. Earn points on every safe delivery and redeem for real rewards.</p>

        <div className="rewards-grid">
          {/* Leaderboard */}
          <div>
            <div className="leaderboard">
              <div className="lb-header">
                🏆 Weekly Leaderboard
                <span style={{ fontSize: "0.75rem", color: "var(--white-dim)", fontFamily: "Exo 2" }}>This Week</span>
              </div>
              {LEADERBOARD.map(r => (
                <div key={r.rank} className="lb-row">
                  <div className={`lb-rank ${r.rank === 1 ? "gold-rank" : r.rank === 2 ? "silver-rank" : r.rank === 3 ? "bronze-rank" : "other-rank"}`}>
                    {r.rank}
                  </div>
                  <div className="lb-avatar">{r.emoji}</div>
                  <div className="lb-name">{r.name}</div>
                  <div className="lb-badge">{r.badge}</div>
                  <div className="lb-points">{r.pts.toLocaleString()} pts</div>
                </div>
              ))}
              <div className="lb-row" style={{ background: "rgba(41,121,255,0.08)", borderTop: "1px solid rgba(41,121,255,0.2)" }}>
                <div className="lb-rank other-rank">You</div>
                <div className="lb-avatar">🏍️</div>
                <div className="lb-name" style={{ color: "var(--blue-glow)", fontWeight: 700 }}>You</div>
                <div className="lb-badge">⭐</div>
                <div className="lb-points" style={{ color: "var(--blue-glow)" }}>{points.toLocaleString()} pts</div>
              </div>
            </div>
          </div>

          {/* Reward cards */}
          <div className="rewards-panel">
            {REWARDS.map(r => (
              <div key={r.title} className="reward-card">
                <div className="reward-icon">{r.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="reward-title">{r.title}</div>
                  <div className="reward-desc">{r.desc}</div>
                </div>
                <div className="reward-pts">
                  +{r.pts}
                  <small>points</small>
                </div>
              </div>
            ))}
            <div style={{ textAlign: "center", marginTop: "0.5rem" }}>
              <button className="btn-primary" style={{ width: "100%" }} onClick={() => addToast({ type: "safe", icon: "🎁", title: "Redeeming Points!", msg: "Your 500 pts fuel voucher is being processed." })}>
                🎁 Redeem My {points.toLocaleString()} Points
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">
          🛡️ Smart<span style={{ color: "var(--gold)" }}>Safety</span>
        </div>
        <div className="footer-desc">
          Real-Time Safety System for Delivery Workers. Protecting every rider, every delivery, every day.
        </div>
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", fontSize: "0.85rem", color: "var(--white-dim)" }}>
          <span>📍 Hyderabad, India</span>
          <span>📞 Emergency: 112</span>
          <span>🛡️ ISO 27001 Certified</span>
          <span>⚡ 99.9% Uptime</span>
        </div>
        <div className="footer-bottom">© 2026 SmartSafety. Built with ❤️ for delivery heroes.</div>
      </footer>

      {/* TOAST ALERTS */}
      <div className="alerts-feed">
        {toasts.map(t => (
          <div key={t.id} className={`alert-toast ${t.type}`}>
            <span className="toast-icon">{t.icon}</span>
            <div style={{ flex: 1 }}>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.msg}</div>
              <div className="toast-time">{t.time}</div>
            </div>
            <button className="toast-close" onClick={() => removeToast(t.id)}>×</button>
          </div>
        ))}
      </div>

      {/* SOS MODAL */}
      {showSosModal && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={cancelSOS}>×</button>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🚨</div>
            <div className="modal-title" style={{ color: "var(--red-hot)" }}>ACCIDENT DETECTED!</div>
            <div className="modal-desc" style={{ marginTop: "0.5rem" }}>
              Sending SOS in <strong style={{ color: "var(--red-hot)", fontSize: "2rem", fontFamily: "Rajdhani, sans-serif" }}>{sosCountdown}</strong> seconds...
            </div>
            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", justifyContent: "center" }}>
              <button className="btn-success" onClick={cancelSOS}>✅ I'M OK</button>
              <button className="btn-danger" onClick={() => { clearTimeout(sosRef.current!); setSosCountdown(0); }}>🆘 SEND SOS NOW</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}