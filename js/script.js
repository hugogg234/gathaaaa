// Feliz 2027 para Gatha — interações do site

const friendshipMusic = document.getElementById("friendshipMusic");
const musicPlayer = document.getElementById("musicPlayer");

musicPlayer.addEventListener("click", async () => {
  if (friendshipMusic.paused) {
    try {
      await friendshipMusic.play();
      musicPlayer.classList.add("is-playing");
      musicPlayer.setAttribute("aria-label", "Pausar Rises the Moon");
      musicPlayer.querySelector(".track small").textContent = "PLAYING NOW";
    } catch {
      musicPlayer.querySelector(".track small").textContent = "TOQUE PARA REPRODUZIR";
    }
  } else {
    friendshipMusic.pause();
    musicPlayer.classList.remove("is-playing");
    musicPlayer.setAttribute("aria-label", "Tocar Rises the Moon");
    musicPlayer.querySelector(".track small").textContent = "PAUSADO";
  }
});

friendshipMusic.addEventListener("ended", () => {
  musicPlayer.classList.remove("is-playing");
  musicPlayer.setAttribute("aria-label", "Tocar Rises the Moon");
  musicPlayer.querySelector(".track small").textContent = "REPRODUZIR NOVAMENTE";
});

// Contagem regressiva para a virada no horário de Brasília.
const targetDate = new Date("2027-01-01T00:00:00-03:00").getTime();
const countdown = document.getElementById("countdown");

function updateCountdown() {
  const distance = targetDate - Date.now();

  if (distance <= 0) {
    countdown.innerHTML = '<p class="quote">Feliz 2027, Gatha! 🎆</p>';
    return;
  }

  document.getElementById("days").textContent = String(Math.floor(distance / 86400000)).padStart(2, "0");
  document.getElementById("hours").textContent = String(Math.floor(distance / 3600000) % 24).padStart(2, "0");
  document.getElementById("minutes").textContent = String(Math.floor(distance / 60000) % 60).padStart(2, "0");
  document.getElementById("seconds").textContent = String(Math.floor(distance / 1000) % 60).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Abrir e fechar a carta.
const openLetterButton = document.getElementById("openLetter");
const letter = document.getElementById("letter");

openLetterButton.addEventListener("click", () => {
  const willOpen = letter.hidden;
  letter.hidden = !willOpen;
  openLetterButton.setAttribute("aria-expanded", String(willOpen));
  openLetterButton.innerHTML = willOpen
    ? 'Fechar mensagem <span>💌</span>'
    : 'Abrir minha mensagem <span>💌</span>';

  if (willOpen) {
    setTimeout(() => letter.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    launchFirework(window.innerWidth / 2, window.innerHeight * 0.45);
  }
});

// Fogos de artifício em canvas.
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [];
let animationFrame;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchFirework(x, y) {
  const colors = ["#c49aff", "#ffffff", "#e8a9ff", "#8b7cff", "#ffd6f6"];
  const count = 48;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.2 + Math.random() * 3.8;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.009 + Math.random() * 0.012,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 1.2 + Math.random() * 1.7
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.vx *= 0.992;
    p.life -= p.decay;
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  animationFrame = requestAnimationFrame(animateFireworks);
}
animateFireworks();

// Alguns fogos discretos ao abrir a página.
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    launchFirework(
      window.innerWidth * (0.2 + Math.random() * 0.6),
      window.innerHeight * (0.15 + Math.random() * 0.35)
    );
  }, 500 + i * 650);
}

// Fogos ocasionais, sem exagerar.
setInterval(() => {
  if (Math.random() > 0.45) {
    launchFirework(
      window.innerWidth * (0.15 + Math.random() * 0.7),
      window.innerHeight * (0.12 + Math.random() * 0.45)
    );
  }
}, 2400);
