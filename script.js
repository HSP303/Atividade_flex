// ====== Configuráveis ======
// Altere a data/horário do evento abaixo (BRT)
const EVENTO_ISO = '2025-09-30T09:00:00-03:00';

// Utilidades
const $ = (sel) => document.querySelector(sel);

// Atualiza data formatada
const dataEl = $('#data-evento');
if (dataEl) dataEl.textContent = new Date(EVENTO_ISO).toLocaleDateString('pt-BR');

// ====== Countdown ======
const countdownEl = $('#countdown');
function tick() {
  const now = new Date();
  const target = new Date(EVENTO_ISO);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff / (1000*60*60)) % 24);
  const m = Math.floor((diff / (1000*60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  if (countdownEl) countdownEl.textContent = `${d}d ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
if (countdownEl) { tick(); setInterval(tick, 1000); }

// ====== Matrix background ======
(function() {
  const c = document.getElementById('matrix');
  if (!c) return;
  const ctx = c.getContext('2d');
  let w, h, columns, drops; const fontSize = 14;
  const chars = 'アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/\\{}[]#$%&*+-';

  function resize() {
    w = c.width = window.innerWidth; h = c.height = window.innerHeight; columns = Math.floor(w / fontSize); drops = new Array(columns).fill(1);
  }
  window.addEventListener('resize', resize); resize();

  function draw() {
    ctx.fillStyle = 'rgba(10, 15, 13, 0.14)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,255,156,0.8)';
    ctx.font = fontSize + 'px monospace';
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ====== Reveal on scroll ======
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ====== Ano footer ======
const anoEl = document.getElementById('ano');
if (anoEl) anoEl.textContent = new Date().getFullYear();
