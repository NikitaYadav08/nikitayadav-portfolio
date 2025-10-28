/* Animated tech icons floating background */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const icons = [
  "🐍", "☕", "💻", "🖥️", "📊", "🧠", "⚙️", "📁", "🌐", "🗄️",
  "🪄", "🧩", "🌀", "💡", "🔐"
];

let particles = [];
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
  particles = Array.from({ length: 40 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    size: 20 + Math.random() * 16,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    icon: icons[Math.floor(Math.random() * icons.length)],
    alpha: 0.15 + Math.random() * 0.25
  }));
}
resize();
window.addEventListener("resize", resize);

function draw() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;
    if (p.x < -30) p.x = W + 30;
    if (p.x > W + 30) p.x = -30;
    if (p.y < -30) p.y = H + 30;
    if (p.y > H + 30) p.y = -30;
    ctx.globalAlpha = p.alpha;
    ctx.font = `${p.size}px "Segoe UI Emoji"`;
    ctx.fillStyle = "#00fff2";
    ctx.fillText(p.icon, p.x, p.y);
  });
  requestAnimationFrame(draw);
}
draw();
