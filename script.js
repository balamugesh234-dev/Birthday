
// ================================
// PASSWORD GATE
// ================================
const passwordGate = document.querySelector("#passwordGate");
const passwordInput = document.querySelector("#passwordInput");
const unlockBtn = document.querySelector("#unlockBtn");
const passwordError = document.querySelector("#passwordError");
const SECRET_PASSWORD = "16213811449";

function unlockBirthday() {
  if (passwordInput.value.trim() === SECRET_PASSWORD) {
    sessionStorage.setItem("birthdayUnlocked", "true");
    passwordGate.classList.add("unlocked");
    document.body.classList.add("birthday-unlocked");
    passwordError.textContent = "";
   setTimeout(() => {
  passwordGate.remove();
  document.body.classList.remove("password-locked");
  document.body.classList.add("birthday-unlocked");
}, 750);
  } else {
    passwordError.textContent = "That’s not the secret number… try again 💗";
    passwordInput.classList.remove("shake");
    void passwordInput.offsetWidth;
    passwordInput.classList.add("shake");
    passwordInput.value = "";
    passwordInput.focus();
  }
}

function initPasswordGate() {
  if (sessionStorage.getItem("birthdayUnlocked") === "true") {
    passwordGate.remove();
    document.body.classList.add("birthday-unlocked");
    return;
  }

  document.body.classList.add("password-locked");
  passwordInput.focus();

  // Button click
  unlockBtn.addEventListener("click", unlockBirthday);

  // Enter key
  passwordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      unlockBirthday();
    }
  });

  // Automatic unlock when full password is typed
}

initPasswordGate();

// ================================
// EASY CUSTOMIZATION
// ================================
const CONFIG = {
  name: "16213811449",
  message:
    "Happy Birthday! I hope this new chapter brings you peace, unforgettable laughter, and all the little things that make life beautiful. Stay happy and never forget how special you are to me. Here’s to a beautiful year ahead filled with happiness and wonderful memories. ✨"
};

// ================================
// DOM
// ================================
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const loader = $("#loader");
const openBtn = $("#openBtn");
const wishBtn = $("#wishBtn");
const wishText = $("#wishText");
const gift = $("#gift");
const giftBtn = $("#giftBtn");
const giftMessage = $("#giftMessage");
const giftCelebrate = $("#giftCelebrate");
const celebrateBtn = $("#celebrateBtn");
const musicBtn = $("#musicBtn");
const music = $("#music");
const menuBtn = $("#menuBtn");
const nav = $("#nav");
const toast = $("#toast");
const typewriter = $("#typewriter");

// ================================
// CUSTOM TEXT
// ================================
$("#nameMini").textContent = CONFIG.name;
$("#finalName").textContent = CONFIG.name;

// ================================
// LOADING
// ================================
window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hide"), 850);
  createParticles();
  observeReveals();
  startTypewriter();
});

// ================================
// OPEN SURPRISE
// ================================
openBtn.addEventListener("click", () => {
  document.body.classList.add("started");
  document.querySelector("#birthday").scrollIntoView({ behavior: "smooth" });
  playMusic();
  confettiBurst(28);
});

// ================================
// PARTICLES
// ================================
function createParticles() {
  const container = $("#particles");
  const symbols = ["✦", "·", "✧", "♡", "•"];
  for (let i = 0; i < 34; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${8 + Math.random() * 14}s`;
    p.style.animationDelay = `${Math.random() * -16}s`;
    p.style.fontSize = `${7 + Math.random() * 10}px`;
    p.style.opacity = `${0.25 + Math.random() * 0.55}`;
    container.appendChild(p);
  }
}

// ================================
// SCROLL REVEAL
// ================================
function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => observer.observe(el));
}

// ================================
// CANDLES / WISH
// ================================
let wished = false;

wishBtn.addEventListener("click", () => {
  if (wished) return;
  wished = true;

  $$(".cake-candle i").forEach((flame) => {
    flame.style.animation = "none";
    flame.style.opacity = "0";
    flame.style.transform = "scale(.2)";
    flame.style.transition = "all .7s ease";
  });

  wishText.textContent = "Make a wish… ✨";
  document.body.animate(
    [{ filter: "brightness(1)" }, { filter: "brightness(.88)" }, { filter: "brightness(1)" }],
    { duration: 1100, easing: "ease-in-out" }
  );

  setTimeout(() => {
    wishText.textContent = "May your wishes come true! 💫";
    showToast("Wish sent into the universe ✨");
    confettiBurst(55);
  }, 1250);
});

// ================================
// GIFT
// ================================
giftBtn.addEventListener("click", () => {
  gift.classList.add("open");
  giftBtn.textContent = "✨ Opened!";
  setTimeout(() => {
    giftMessage.classList.add("show");
    confettiBurst(75);
  }, 550);
});

giftCelebrate.addEventListener("click", () => {
  document.querySelector("#celebrate").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => confettiBurst(120), 650);
});

// ================================
// FINAL CELEBRATION
// ================================
celebrateBtn.addEventListener("click", () => {
  confettiBurst(160);
  fireworks();
  showToast("Birthday magic activated! 🎉");
});

// ================================
// MUSIC
// ================================
let musicPlaying = false;

async function playMusic() {
  try {
    await music.play();
    musicPlaying = true;
    musicBtn.textContent = "♫";
    musicBtn.setAttribute("aria-label", "Pause music");
  } catch {
    showToast("Add assets/birthday-music.mp3 to enable music 🎵");
  }
}

musicBtn.addEventListener("click", async () => {
  if (!musicPlaying) {
    await playMusic();
  } else {
    music.pause();
    musicPlaying = false;
    musicBtn.textContent = "♪";
    musicBtn.setAttribute("aria-label", "Play music");
  }
});

// ================================
// MOBILE NAV
// ================================
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
$$(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// ================================
// TYPEWRITER
// ================================
function startTypewriter() {
  let i = 0;
  const speed = 28;

  function type() {
    if (i < CONFIG.message.length) {
      typewriter.textContent += CONFIG.message.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      type();
      observer.disconnect();
    }
  }, { threshold: 0.35 });

  observer.observe(typewriter);
}

// ================================
// CONFETTI ENGINE
// ================================
const canvas = $("#celebrationCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animationFrame = null;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function confettiBurst(amount = 80) {
  const pastel = [
    "#f6c7d9", "#d8c9f4", "#cdeee2", "#ffe0c7",
    "#cfe2f8", "#fff1b8", "#ffffff"
  ];

  for (let i = 0; i < amount; i++) {
    particles.push({
      x: Math.random() < 0.5 ? -20 : innerWidth + 20,
      y: innerHeight * (0.25 + Math.random() * 0.45),
      vx: (Math.random() < 0.5 ? 1 : -1) * (3 + Math.random() * 6),
      vy: -3 - Math.random() * 7,
      gravity: 0.12 + Math.random() * 0.08,
      size: 4 + Math.random() * 7,
      rot: Math.random() * 6,
      vr: -0.15 + Math.random() * 0.3,
      life: 100 + Math.random() * 80,
      color: pastel[Math.floor(Math.random() * pastel.length)],
      shape: Math.random() > 0.5 ? "rect" : "circle"
    });
  }

  if (!animationFrame) animateParticles();
}

function animateParticles() {
  animationFrame = requestAnimationFrame(animateParticles);
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  particles = particles.filter((p) => p.life > 0);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.rot += p.vr;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.min(1, p.life / 25);
    ctx.fillStyle = p.color;

    if (p.shape === "rect") {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size * 1.6, p.size);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  });

  if (!particles.length) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
}

// ================================
// MINI FIREWORKS
// ================================
function fireworks() {
  const bursts = 4;
  for (let b = 0; b < bursts; b++) {
    setTimeout(() => {
      const cx = innerWidth * (0.2 + Math.random() * 0.6);
      const cy = innerHeight * (0.18 + Math.random() * 0.35);
      for (let i = 0; i < 32; i++) {
        const angle = (Math.PI * 2 * i) / 32;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * (2 + Math.random() * 3),
          vy: Math.sin(angle) * (2 + Math.random() * 3),
          gravity: .035, size: 3 + Math.random() * 3,
          rot: 0, vr: 0, life: 55 + Math.random() * 30,
          color: ["#fff7d5","#f8d6e6","#d8ccfa","#d4f0e4"][i % 4],
          shape: "circle"
        });
      }
      if (!animationFrame) animateParticles();
    }, b * 420);
  }
}

// ================================
// TOAST
// ================================
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
