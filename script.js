// Customize this message with your own Myanmar New Year wishes.
const GREETING_MESSAGE = `နှစ်သစ်မှာ စိတ်ချမ်းသာ ကိုယ်ကျန်းမာပြီး
လိုအင်ဆန္ဒမှန်သမျှ ပြည့်ဝပါစေ။
နေ့ရက်တိုင်းမှာ ပျော်ရွှင်မှုတွေ၊ အောင်မြင်မှုတွေနဲ့
အမှတ်တရကောင်းလေးတွေ ပြည့်နှက်နေပါစေ။
2027 ခုနှစ်ဟာ မျှော်လင့်ချက်အသစ်တွေနဲ့
လှပတဲ့အစပြုမှုတွေကို ယူဆောင်လာပေးပါစေ။ 💖`;

const screens = [...document.querySelectorAll(".screen")];
const canvas = document.getElementById("celebration-canvas");
const ctx = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let particles = [];
let animationFrame = 0;
let musicOn = false;
let audioContext = null;
let toastTimer;

function showScreen(id) {
  screens.forEach(screen => {
    const active = screen.id === id;
    screen.classList.toggle("active", active);
    screen.setAttribute("aria-hidden", String(!active));
  });
}
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(innerWidth * dpr);
  canvas.height = Math.floor(innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function burst(x, y, amount = 55) {
  const colors = ["#ff79c8", "#8cecff", "#ffd77b", "#a98aff", "#ffffff", "#82f5c4"];
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 4.4;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 55 + Math.random() * 40, maxLife: 95,
      size: 1.5 + Math.random() * 2.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      gravity: .035 + Math.random() * .025
    });
  }
}
function drawParticles() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= .992; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (!reducedMotion) animationFrame = requestAnimationFrame(drawParticles);
}
if (!reducedMotion) drawParticles();

function randomFirework() {
  burst(innerWidth * (.12 + Math.random() * .76), innerHeight * (.12 + Math.random() * .55), 38 + Math.floor(Math.random() * 35));
}
let fireworkTimer = setInterval(() => {
  if (!reducedMotion && document.visibilityState === "visible") randomFirework();
}, 1250);

document.getElementById("openSurprise").addEventListener("click", () => {
  showScreen("giftScreen");
  burst(innerWidth / 2, innerHeight * .55, 65);
});
document.getElementById("giftButton").addEventListener("click", () => {
  const gift = document.getElementById("giftButton");
  if (gift.classList.contains("opening")) return;
  gift.classList.add("opening");
  document.getElementById("tapHint").textContent = "YOUR WISH IS ON ITS WAY…";
  burst(innerWidth / 2, innerHeight * .52, 120);
  setTimeout(() => {
    showScreen("messageScreen");
    revealGreeting();
    for (let i = 0; i < 4; i++) setTimeout(randomFirework, i * 280);
  }, reducedMotion ? 50 : 850);
});
function revealGreeting() {
  const target = document.getElementById("greetingText");
  target.textContent = "";
  // Reveal by Unicode code point so Myanmar characters remain intact.
  const chars = [...GREETING_MESSAGE];
  let index = 0;
  const step = () => {
    target.textContent += chars[index++] || "";
    if (index < chars.length) setTimeout(step, 42);
  };
  step();
}
document.getElementById("replayButton").addEventListener("click", () => {
  document.getElementById("giftButton").classList.remove("opening");
  document.getElementById("tapHint").textContent = "TAP TO OPEN ✨";
  showScreen("home");
  burst(innerWidth / 2, innerHeight * .45, 75);
});
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.getElementById("shareButton").addEventListener("click", async () => {
  const shareData = { title: "Happy New Year 2027 ✨", text: "A little New Year wish for you!", url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(location.href);
      showToast("Link copied! Share it with someone special ✨");
    } else {
      const helper = document.createElement("textarea");
      helper.value = location.href; document.body.appendChild(helper);
      helper.select(); document.execCommand("copy"); helper.remove();
      showToast("Link copied! ✨");
    }
  } catch (error) {
    if (error.name !== "AbortError") showToast("Could not share right now.");
  }
});

// Optional gentle synthesized tones. No audio file or external music is required.
function startAmbientAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { showToast("Audio is not supported in this browser."); return false; }
  audioContext = audioContext || new AudioCtx();
  if (audioContext.state === "suspended") audioContext.resume();
  const master = audioContext.createGain();
  master.gain.value = 0.035; master.connect(audioContext.destination);
  const notes = [261.63, 329.63, 392, 523.25];
  notes.forEach((frequency, i) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine"; oscillator.frequency.value = frequency;
    gain.gain.value = .18 / (i + 1);
    oscillator.connect(gain); gain.connect(master); oscillator.start();
  });
  // Store the master gain so the toggle can mute the sound.
  audioContext._greetingMaster = master;
  return true;
}
document.getElementById("musicToggle").addEventListener("click", () => {
  if (!audioContext) {
    if (!startAmbientAudio()) return;
  }
  musicOn = !musicOn;
  if (audioContext._greetingMaster) audioContext._greetingMaster.gain.setTargetAtTime(musicOn ? .035 : 0, audioContext.currentTime, .08);
  document.getElementById("musicLabel").textContent = musicOn ? "Music On" : "Music Off";
  document.getElementById("musicIcon").textContent = musicOn ? "♫" : "♪";
  document.getElementById("musicToggle").setAttribute("aria-pressed", String(musicOn));
});

// Click anywhere on the celebration background for a small sparkle burst.
document.addEventListener("pointerdown", event => {
  if (event.target.closest("button, a")) return;
  if (!reducedMotion) burst(event.clientX, event.clientY, 12);
});
