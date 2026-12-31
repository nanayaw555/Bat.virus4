// WebSocket for fake live activity
const ws = new WebSocket(`ws://${window.location.host}`);

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'count') {
    document.getElementById('victim-count').textContent = data.value;
  }
  if (data.type === 'drop') {
    const drop = document.createElement('div');
    drop.className = 'drop-alert';
    drop.innerHTML = `⚡ ${data.player} DROPPED — CLAIM IN 5 SECONDS!`;
    document.body.appendChild(drop);
    setTimeout(() => drop.remove(), 5000);
  }
};

// WhatsApp auto-popup after 10s
setTimeout(() => {
  if (!sessionStorage.whatsappShown) {
    window.open(`https://wa.me/${window.WHATSAPP}?text=I%20need%20help%20with%20my%20free%20player`, '_blank');
    sessionStorage.whatsappShown = true;
  }
}, 10000);

// Auto-scroll fake testimonials
setInterval(() => {
  const container = document.getElementById('testimonials');
  container.scrollLeft += 200;
}, 4000);

// Prevent right-click + inspect
document.addEventListener('contextmenu', e => e.preventDefault());
document.onkeydown = function(e) {
  if (e.keyCode === 123) return false;
  if (e.ctrlKey && e.shiftKey && e.keyCode === 'I'.charCodeAt(0)) return false;
};
