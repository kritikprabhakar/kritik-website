/**
 * KRITIK PRABHAKAR - AI/ML Engineer Portfolio Engine
 * Pleasing Cyber Preloader, 6 Aesthetic Themes, 3D Hovers, Smart AI Assistant ("Byte") & Interactive Demos
 */

const q = (s, p = document) => p.querySelector(s);
const qa = (s, p = document) => [...p.querySelectorAll(s)];

// ==========================================================================
// PLEASING CYBER PRELOADER ENTRANCE ENGINE
// ==========================================================================

function initCyberPreloader() {
  const preloaderHTML = `
  <div id="preloader" title="Click to skip loading intro">
    <div class="preloader-core">
      <div class="preloader-ring"></div>
      <div class="preloader-ring-inner"></div>
      <div class="preloader-logo">[ KP ]</div>
    </div>
    <div class="font-mono text-sm text-ink font-bold tracking-wider">KRITIK PRABHAKAR</div>
    <div class="font-mono text-xs text-muted mt-1">// AI / Machine Learning Engineer</div>
    <div class="preloader-bar-bg">
      <div class="preloader-bar-fill" id="preloader-bar"></div>
    </div>
    <div class="preloader-status" id="preloader-status">> Initializing neural weights...</div>
    <div class="preloader-percent" id="preloader-percent">0%</div>
    <div class="font-mono text-[10px] text-muted/60 mt-6 cursor-pointer hover:text-cyan transition-colors">[ Click anywhere to skip ]</div>
  </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", preloaderHTML);

  const preloader = q("#preloader");
  const bar = q("#preloader-bar");
  const status = q("#preloader-status");
  const percent = q("#preloader-percent");

  const isNavigating = sessionStorage.getItem("portfolioNavigated");
  const duration = isNavigating ? 400 : 1200; // Quick pulse if navigating internal pages

  sessionStorage.setItem("portfolioNavigated", "true");

  const steps = [
    { p: 20, t: "> Loading PyTorch & CUDA context..." },
    { p: 45, t: "> Initializing computer vision landmarks..." },
    { p: 75, t: "> Connecting Byte AI Companion..." },
    { p: 100, t: "✓ System Ready 🚀" }
  ];

  let currentStep = 0;
  const startTime = performance.now();

  function updatePreloader(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const pVal = Math.floor(progress * 100);

    if (bar) bar.style.width = `${pVal}%`;
    if (percent) percent.textContent = `${pVal}%`;

    if (currentStep < steps.length && pVal >= steps[currentStep].p) {
      if (status) status.textContent = steps[currentStep].t;
      currentStep++;
    }

    if (progress < 1) {
      requestAnimationFrame(updatePreloader);
    } else {
      setTimeout(dismissPreloader, 150);
    }
  }

  function dismissPreloader() {
    if (preloader && !preloader.classList.contains("fade-out")) {
      preloader.classList.add("fade-out");
      setTimeout(() => preloader.remove(), 600);
    }
  }

  preloader.addEventListener("click", dismissPreloader);
  requestAnimationFrame(updatePreloader);
}

// Execute preloader immediately on DOM load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCyberPreloader);
} else {
  initCyberPreloader();
}

// Sound FX Synthesizer (Web Audio API)
let soundEnabled = localStorage.getItem("soundEnabled") === "true";

function playSFX(type = "hover") {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "hover") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(840, ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } else if (type === "click") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === "success") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    }
  } catch (e) {}
}

// Toast Notification System
function showToast(message, icon = "⚡") {
  let container = q(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);
  playSFX("success");

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

// Initialize Year & Navigation
q("#year") && (q("#year").textContent = new Date().getFullYear());

const toggle = q("#nav-toggle"), menu = q("#nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    menu.classList.toggle("hidden", open);
    playSFX("click");
  });
}

// Intersection Observer for Reveal animations & counters
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      if (e.target.dataset.count) {
        animateCounter(e.target);
      }
    }
  });
}, { threshold: 0.12 });

qa(".reveal").forEach((el) => io.observe(el));

function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  let start = 0;
  const duration = 1500;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = start + (target - start) * easeOut;
    el.textContent = current.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// Custom Cyber Cursor
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

const cursor = document.createElement("div");
cursor.id = "cyber-cursor";
const cursorDot = document.createElement("div");
cursorDot.id = "cyber-cursor-dot";
document.body.appendChild(cursor);
document.body.appendChild(cursorDot);

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  updateMascotEyeDirection(mouseX, mouseY);
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.2;
  cursorY += (mouseY - cursorY) * 0.2;
  cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.addEventListener("mouseover", (e) => {
  const target = e.target.closest("a, button, .tag, .panel-hover, .prompt-chip, .cmd-item, .chat-action-btn, .theme-dot");
  if (target) {
    cursor.classList.add("hovering");
    if (!target.dataset.hasSfx) {
      target.dataset.hasSfx = "true";
      target.addEventListener("mouseenter", () => playSFX("hover"));
    }
  } else {
    cursor.classList.remove("hovering");
  }
});

document.addEventListener("click", (e) => {
  const target = e.target.closest("a, button, .btn, .tag, .cmd-item, .prompt-chip, .chat-action-btn, .theme-dot");
  if (target) playSFX("click");
});

// Dynamic 3D Card Tilt & Cursor Spotlight
qa(".panel").forEach((panel) => {
  panel.addEventListener("mousemove", (e) => {
    const rect = panel.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    panel.style.setProperty("--mouse-x", `${x}px`);
    panel.style.setProperty("--mouse-y", `${y}px`);

    if (panel.classList.contains("panel-hover") || panel.dataset.tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      panel.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    }
  });

  panel.addEventListener("mouseleave", () => {
    panel.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
  });
});

// Enhanced Neural Canvas Background
const canvas = q("#neural-bg");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(75, Math.floor(window.innerWidth / 20));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 1
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const themeViolet = getComputedStyle(document.documentElement).getPropertyValue('--violet').trim() || "#8b7cf6";
    const themeCyan = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || "#5eead4";

    for (const p of pts) {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

      const dx = mouseX - p.x;
      const dy = mouseY - p.y;
      const distMouse = Math.hypot(dx, dy);

      if (distMouse < 150) {
        p.x -= (dx / distMouse) * 0.7;
        p.y -= (dy / distMouse) * 0.7;

        ctx.strokeStyle = themeCyan;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.stroke();
      }

      ctx.fillStyle = themeViolet;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(94,234,212,${0.1 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) draw();
}

// ==========================================================================
// AI MASCOT CHARACTER ("BYTE") ENGINE
// ==========================================================================

const mascotSVGContent = `
<div class="mascot-container">
  <div class="speech-bubble" id="mascot-speech">Hi! I'm Byte, Kritik's Smart AI Companion 🤖</div>
  <div class="mascot-character" id="mascot-avatar" title="Click to chat with Kritik's Smart AI Assistant!">
    <div class="orbital-ring"></div>
    <svg class="mascot-svg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="70" fill="url(#botGlow)" opacity="0.4"/>
      <rect x="50" y="55" width="100" height="90" rx="30" fill="#101626" stroke="var(--violet)" stroke-width="4"/>
      <rect x="65" y="70" width="70" height="55" rx="16" fill="#070a12" stroke="var(--cyan)" stroke-width="2"/>
      <g class="mascot-eye-group" id="eye-left-group">
        <circle cx="85" cy="98" r="12" fill="var(--violet)" opacity="0.3"/>
        <circle class="mascot-eye" id="eye-left" cx="85" cy="98" r="7" fill="var(--cyan)"/>
        <circle cx="83" cy="95" r="2.5" fill="#ffffff"/>
      </g>
      <g class="mascot-eye-group" id="eye-right-group">
        <circle cx="115" cy="98" r="12" fill="var(--violet)" opacity="0.3"/>
        <circle class="mascot-eye" id="eye-right" cx="115" cy="98" r="7" fill="var(--cyan)"/>
        <circle cx="113" cy="95" r="2.5" fill="#ffffff"/>
      </g>
      <path id="mascot-mouth" d="M 88 116 Q 100 122 112 116" stroke="var(--amber)" stroke-width="3" stroke-linecap="round" fill="none"/>
      <line x1="100" y1="55" x2="100" y2="35" stroke="var(--violet)" stroke-width="3"/>
      <circle cx="100" cy="30" r="6" fill="var(--amber)">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
      </circle>
      <rect x="40" y="85" width="10" height="30" rx="4" fill="var(--violet)"/>
      <rect x="150" y="85" width="10" height="30" rx="4" fill="var(--violet)"/>
      <defs>
        <radialGradient id="botGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(100 100) scale(70)">
          <stop stop-color="var(--violet)"/>
          <stop offset="1" stop-color="var(--violet)" stop-opacity="0"/>
        </radialGradient>
      </defs>
    </svg>
  </div>
</div>
`;

const heroMascotSlot = q("#hero-mascot-slot");
if (heroMascotSlot) {
  heroMascotSlot.innerHTML = mascotSVGContent;
}

const floatingWidgetSlot = document.createElement("div");
floatingWidgetSlot.className = "floating-mascot-widget";
floatingWidgetSlot.innerHTML = `
  <div class="floating-mascot-btn" id="toggle-chatbot-btn" title="Ask Kritik's AI Assistant">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="2">
      <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/>
      <rect x="4" y="8" width="16" height="12" rx="4"/>
      <circle cx="9" cy="13" r="1.5" fill="var(--amber)"/>
      <circle cx="15" cy="13" r="1.5" fill="var(--amber)"/>
      <path d="M9 17h6"/>
    </svg>
  </div>
`;
document.body.appendChild(floatingWidgetSlot);

function updateMascotEyeDirection(mx, my) {
  const eyes = qa(".mascot-eye");
  eyes.forEach((eye) => {
    const rect = eye.getBoundingClientRect();
    const eyeX = rect.left + rect.width / 2;
    const eyeY = rect.top + rect.height / 2;

    const angle = Math.atan2(my - eyeY, mx - eyeX);
    const dist = Math.min(3.5, Math.hypot(mx - eyeX, my - eyeY) / 45);

    const moveX = Math.cos(angle) * dist;
    const moveY = Math.sin(angle) * dist;

    eye.setAttribute("cx", (parseFloat(eye.getAttribute("id").includes("left") ? "85" : "115") + moveX).toString());
    eye.setAttribute("cy", (98 + moveY).toString());
  });
}

const speechQuotes = [
  "Hi! I'm Byte, Kritik's Smart AI Companion 🤖",
  "Ask me anything about Kritik's PyTorch & CV models! 🧠",
  "Try out the Live AI Playground on the homepage! ⚡",
  "Press Ctrl+K to open the CLI Command Palette! ⌨️",
  "Kritik is open to full-time AI/ML Engineering roles! 🚀"
];

let speechIndex = 0;
setInterval(() => {
  const speechBubble = q("#mascot-speech");
  if (speechBubble) {
    speechIndex = (speechIndex + 1) % speechQuotes.length;
    speechBubble.style.opacity = "0";
    setTimeout(() => {
      speechBubble.textContent = speechQuotes[speechIndex];
      speechBubble.style.opacity = "1";
    }, 300);
  }
}, 6000);

// ==========================================================================
// CLI COMMAND PALETTE (CTRL+K)
// ==========================================================================

const cmdHTML = `
<div class="cmd-overlay" id="cmd-overlay">
  <div class="cmd-dialog">
    <div class="cmd-header">
      <span class="font-mono text-amber text-sm font-bold">kritik-cli ></span>
      <input type="text" class="cmd-input" id="cmd-input" placeholder="Type a command (e.g. 'projects', 'skills', 'theme cyan', 'theme tokyo', 'help')..." autofocus>
      <span class="cmd-shortcut">ESC to close</span>
    </div>
    <div class="cmd-body" id="cmd-body">
      <div class="cmd-item" data-cmd="help"><span>> help</span> <span class="cmd-shortcut">List commands</span></div>
      <div class="cmd-item" data-cmd="projects"><span>> projects</span> <span class="cmd-shortcut">View Work</span></div>
      <div class="cmd-item" data-cmd="skills"><span>> skills</span> <span class="cmd-shortcut">Tech Stack</span></div>
      <div class="cmd-item" data-cmd="about"><span>> about</span> <span class="cmd-shortcut">Profile</span></div>
      <div class="cmd-item" data-cmd="contact"><span>> contact</span> <span class="cmd-shortcut">Get in touch</span></div>
      <div class="cmd-item" data-cmd="theme violet"><span>> theme violet</span> <span class="cmd-shortcut">Violet Core</span></div>
      <div class="cmd-item" data-cmd="theme cyan"><span>> theme cyan</span> <span class="cmd-shortcut">Cyan Matrix</span></div>
      <div class="cmd-item" data-cmd="theme emerald"><span>> theme emerald</span> <span class="cmd-shortcut">Emerald Synth</span></div>
      <div class="cmd-item" data-cmd="theme amber"><span>> theme amber</span> <span class="cmd-shortcut">Amber Gold</span></div>
      <div class="cmd-item" data-cmd="theme tokyo"><span>> theme tokyo</span> <span class="cmd-shortcut">Tokyo Sunset</span></div>
      <div class="cmd-item" data-cmd="theme frost"><span>> theme frost</span> <span class="cmd-shortcut">Nordic Frost</span></div>
      <div class="cmd-item" data-cmd="sudo hire"><span>> sudo hire</span> <span class="cmd-shortcut">Special Command</span></div>
    </div>
  </div>
</div>
`;

document.body.insertAdjacentHTML("beforeend", cmdHTML);

const cmdOverlay = q("#cmd-overlay");
const cmdInput = q("#cmd-input");

function openCmdPalette() {
  cmdOverlay.classList.add("open");
  cmdInput.value = "";
  cmdInput.focus();
  playSFX("click");
}

function closeCmdPalette() {
  cmdOverlay.classList.remove("open");
}

window.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdOverlay.classList.contains("open")) closeCmdPalette();
    else openCmdPalette();
  }
  if (e.key === "Escape" && cmdOverlay.classList.contains("open")) {
    closeCmdPalette();
  }
});

cmdOverlay.addEventListener("click", (e) => {
  if (e.target === cmdOverlay) closeCmdPalette();
});

cmdInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const val = cmdInput.value.trim().toLowerCase();
    executeCommand(val);
  }
});

qa(".cmd-item").forEach((item) => {
  item.addEventListener("click", () => executeCommand(item.dataset.cmd));
});

function executeCommand(cmd) {
  if (!cmd) return;

  if (cmd === "help") {
    showToast("Commands: home, about, projects, skills, experience, education, contact, theme violet|cyan|emerald|amber|tokyo|frost, sudo hire");
  } else if (["home", "about", "projects", "skills", "experience", "education", "contact"].includes(cmd)) {
    closeCmdPalette();
    window.location.href = `${cmd === "home" ? "index" : cmd}.html`;
  } else if (cmd.startsWith("theme ")) {
    const themeName = cmd.split(" ")[1];
    setTheme(themeName);
    showToast(`Switched theme to ${themeName.toUpperCase()}!`, "🎨");
    closeCmdPalette();
  } else if (cmd === "sudo hire") {
    showToast("Access Granted! Kritik is open to full-time AI/ML roles. Contact: contact.html", "🚀");
    closeCmdPalette();
  } else {
    showToast(`Unknown command: '${cmd}'. Type 'help' for options.`, "⚠️");
  }
}

function setTheme(theme) {
  if (theme === "violet") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("portfolioTheme", theme);
}

const savedTheme = localStorage.getItem("portfolioTheme");
if (savedTheme) setTheme(savedTheme);

// Header controls & 6-Theme Palette Bar
const navHeader = q("header .max-w-7xl");
if (navHeader) {
  const controlsGroup = document.createElement("div");
  controlsGroup.className = "hidden md:flex items-center gap-3 ml-4";
  controlsGroup.innerHTML = `
    <div class="theme-selector-bar" title="Switch Theme Palette">
      <div class="theme-dot bg-[#8b7cf6]" data-t="violet" title="Violet Core"></div>
      <div class="theme-dot bg-[#00f2fe]" data-t="cyan" title="Cyan Matrix"></div>
      <div class="theme-dot bg-[#10b981]" data-t="emerald" title="Emerald Synth"></div>
      <div class="theme-dot bg-[#fbbf24]" data-t="amber" title="Amber Gold"></div>
      <div class="theme-dot bg-[#f472b6]" data-t="tokyo" title="Tokyo Sunset"></div>
      <div class="theme-dot bg-[#38bdf8]" data-t="frost" title="Nordic Frost"></div>
    </div>
    <button class="btn py-1 px-2.5 text-xs font-mono" id="sound-toggle-btn" title="Toggle Sound Effects">${soundEnabled ? "🔊" : "🔇"}</button>
    <button class="btn py-1 px-2.5 text-xs font-mono text-amber border-amber/30" id="cmd-trigger-btn" title="Open Command Palette (Ctrl+K)">⌘K</button>
  `;
  navHeader.appendChild(controlsGroup);

  qa(".theme-dot").forEach(dot => {
    dot.addEventListener("click", () => {
      const theme = dot.dataset.t;
      setTheme(theme);
      showToast(`Theme Palette: ${theme.toUpperCase()}`, "🎨");
    });
  });

  q("#sound-toggle-btn")?.addEventListener("click", (e) => {
    soundEnabled = !soundEnabled;
    localStorage.setItem("soundEnabled", String(soundEnabled));
    e.target.textContent = soundEnabled ? "🔊" : "🔇";
    showToast(soundEnabled ? "Sound Enabled" : "Sound Muted", soundEnabled ? "🔊" : "🔇");
  });

  q("#cmd-trigger-btn")?.addEventListener("click", openCmdPalette);
}

// ==========================================================================
// SMART AI ASSISTANT CHATBOT DRAWER WITH NLP INTENT MATCHING
// ==========================================================================

const chatbotHTML = `
<div class="chatbot-drawer" id="chatbot-drawer">
  <div class="chatbot-header">
    <div class="flex items-center gap-2 font-mono text-sm font-semibold">
      <span class="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse"></span>
      Byte — Kritik's Smart AI Assistant
    </div>
    <button class="text-muted hover:text-ink font-mono text-xs" id="close-chatbot-btn">✕</button>
  </div>
  <div class="chatbot-messages" id="chatbot-messages">
    <div class="chat-msg bot">
      Hello! I'm <b>Byte</b>, Kritik's AI assistant. Ask me anything about Kritik's PyTorch & TensorFlow models, Computer Vision work, NLP experience, availability, or how to hire him! 🤖
    </div>
  </div>
  <div class="prompt-chips">
    <button class="prompt-chip" data-question="Who is Kritik?">Who is Kritik?</button>
    <button class="prompt-chip" data-question="Top Skills">Top Skills</button>
    <button class="prompt-chip" data-question="Show Projects">CV & NLP Work</button>
    <button class="prompt-chip" data-question="Is Kritik open to work?">Open to work?</button>
  </div>
  <div class="chatbot-input-area">
    <input type="text" class="chatbot-input" id="chatbot-input" placeholder="Ask anything about Kritik...">
    <button class="btn btn-primary py-2 px-3 text-xs" id="chatbot-send-btn">Send</button>
  </div>
</div>
`;

document.body.insertAdjacentHTML("beforeend", chatbotHTML);

const chatbotDrawer = q("#chatbot-drawer");
const chatbotMessages = q("#chatbot-messages");
const chatbotInput = q("#chatbot-input");
const toggleChatbotBtn = q("#toggle-chatbot-btn");
const closeChatbotBtn = q("#close-chatbot-btn");

if (toggleChatbotBtn) {
  toggleChatbotBtn.addEventListener("click", () => {
    chatbotDrawer.classList.toggle("open");
    playSFX("click");
  });
}

document.addEventListener("click", (e) => {
  if (e.target.closest("#mascot-avatar")) {
    chatbotDrawer.classList.add("open");
    playSFX("click");
  }
});

if (closeChatbotBtn) {
  closeChatbotBtn.addEventListener("click", () => chatbotDrawer.classList.remove("open"));
}

function smartBotRespond(userQuery) {
  const query = userQuery.toLowerCase();

  if (query.includes("who") || query.includes("about") || query.includes("bio")) {
    return {
      text: "<b>Kritik Prabhakar</b> is an AI/ML Developer & Computer Science Engineer. He builds intelligent, practical, and scalable systems spanning Machine Learning, Deep Learning, Computer Vision, NLP, Full-Stack MERN applications, and DevOps deployment.",
      action: { label: "Learn More on About Page →", link: "about.html" }
    };
  } else if (query.includes("skill") || query.includes("stack") || query.includes("pytorch") || query.includes("python") || query.includes("tensorflow") || query.includes("mern")) {
    return {
      text: "Kritik's categorized skills include:<br>• <b>Languages:</b> Python, JavaScript, C/C++, SQL, HTML, CSS<br>• <b>AI & Deep Learning:</b> TensorFlow, Keras, CNN, RNN, Scikit-learn, OpenCV<br>• <b>Full-Stack:</b> React.js, Node.js, Express, Flask, FastAPI, MongoDB<br>• <b>DevOps & Cloud:</b> Docker, Kubernetes, Jenkins, Git/GitHub, GCP",
      action: { label: "View Technical Skills Matrix →", link: "skills.html" }
    };
  } else if (query.includes("project") || query.includes("vision") || query.includes("nlp") || query.includes("model") || query.includes("work") || query.includes("emotion") || query.includes("crop")) {
    return {
      text: "Kritik's 5 featured projects:<br>1. <b>Facial Emotion Recognition</b> (OpenCV + CNN, 7 emotion classes: Angry, Disgust, Fear, Happy, Neutral, Sad, Surprise)<br>2. <b>Crop Disease Detection</b> (Potato leaf Early/Late Blight AI, TF Lite, FastAPI, React, GCP)<br>3. <b>Text Emotion Detection</b> (NLP + RNN text sequence classifier)<br>4. <b>Multilingual Speech Translation</b> (Speech-to-text for Indian regional languages, Flask REST APIs, Docker)<br>5. <b>Socialyse</b> (Full-stack MERN social platform)",
      action: { label: "Explore All 5 Projects →", link: "projects.html" }
    };
  } else if (query.includes("hire") || query.includes("available") || query.includes("role") || query.includes("job") || query.includes("remote")) {
    return {
      text: "<b>Yes! Kritik is actively seeking AI/ML Developer & Engineer roles</b>, computer vision / NLP projects, and full-stack software development opportunities.",
      action: { label: "Get in Touch / Send Email →", link: "contact.html" }
    };
  } else if (query.includes("contact") || query.includes("email") || query.includes("reach") || query.includes("linkedin") || query.includes("github")) {
    return {
      text: "Reach Kritik directly via email at <b>kritikprabhakar.ai@gmail.com</b> or connect via GitHub and LinkedIn!",
      action: { label: "Copy Email Address 📋", copyText: "kritikprabhakar.ai@gmail.com" }
    };
  } else {
    return {
      text: "I'm Byte, Kritik's Smart AI Companion! Ask me about Kritik's <b>7-emotion computer vision model</b>, <b>crop disease AI</b>, <b>speech translation system</b>, <b>MERN stack projects</b>, or <b>how to hire him</b>!",
      action: { label: "Explore Projects →", link: "projects.html" }
    };
  }
}

function handleUserChatMessage(msgText) {
  if (!msgText.trim()) return;

  const userMsg = document.createElement("div");
  userMsg.className = "chat-msg user";
  userMsg.textContent = msgText;
  chatbotMessages.appendChild(userMsg);
  chatbotInput.value = "";
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  const typingMsg = document.createElement("div");
  typingMsg.className = "chat-msg bot font-mono text-xs text-muted";
  typingMsg.innerHTML = `<span class="animate-pulse">Byte is thinking... 🧠</span>`;
  chatbotMessages.appendChild(typingMsg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  setTimeout(() => {
    typingMsg.remove();
    const botData = smartBotRespond(msgText);
    const botMsg = document.createElement("div");
    botMsg.className = "chat-msg bot";
    botMsg.innerHTML = botData.text;

    if (botData.action) {
      const btn = document.createElement("button");
      btn.className = "chat-action-btn";
      btn.innerHTML = botData.action.label;

      if (botData.action.link) {
        btn.addEventListener("click", () => window.location.href = botData.action.link);
      } else if (botData.action.copyText) {
        btn.addEventListener("click", () => {
          navigator.clipboard.writeText(botData.action.copyText);
          showToast(`Copied: ${botData.action.copyText}`, "📋");
        });
      }
      botMsg.appendChild(document.createElement("br"));
      botMsg.appendChild(btn);
    }

    chatbotMessages.appendChild(botMsg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    playSFX("success");
  }, 600);
}

q("#chatbot-send-btn")?.addEventListener("click", () => handleUserChatMessage(chatbotInput.value));
chatbotInput?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleUserChatMessage(chatbotInput.value);
});

qa(".prompt-chip").forEach((chip) => {
  chip.addEventListener("click", () => handleUserChatMessage(chip.dataset.question));
});

qa("[data-copy]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const textToCopy = el.dataset.copy;
    navigator.clipboard.writeText(textToCopy);
    showToast(`Copied: ${textToCopy}`, "📋");
  });
});

// ==========================================================================
// REAL-TIME INTERACTIVE AI MODEL PLAYGROUND ENGINE
// ==========================================================================

function initInteractivePlayground() {
  const playground = q("#model-playground");
  if (!playground) return;

  const cvCanvas = q("#cv-face-canvas");
  if (cvCanvas) {
    renderFaceCanvas(cvCanvas, "Happy");
  }

  const nlpInput = q("#nlp-input-text");
  if (nlpInput) {
    nlpInput.addEventListener("input", () => analyzeNLPSentiment(nlpInput.value));
    analyzeNLPSentiment(nlpInput.value);
  }
}

function renderFaceCanvas(cvCanvas, emotion = "Happy") {
  const ctx = cvCanvas.getContext("2d");
  const w = cvCanvas.width = cvCanvas.offsetWidth || 300;
  const h = cvCanvas.height = 200;

  ctx.clearRect(0, 0, w, h);

  const themeCyan = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || "#5eead4";
  const themeViolet = getComputedStyle(document.documentElement).getPropertyValue('--violet').trim() || "#8b7cf6";
  const themeAmber = getComputedStyle(document.documentElement).getPropertyValue('--amber').trim() || "#ffb454";

  const boxX = w / 2 - 60, boxY = h / 2 - 65, boxW = 120, boxH = 130;
  ctx.strokeStyle = themeCyan;
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  ctx.fillStyle = themeCyan;
  ctx.fillRect(boxX, boxY - 20, 110, 20);
  ctx.fillStyle = "#070a12";
  ctx.font = "10px JetBrains Mono";
  ctx.fillText(`${emotion.toUpperCase()} 98.6%`, boxX + 6, boxY - 6);

  const centerX = w / 2, centerY = h / 2;

  // Eyes
  ctx.fillStyle = themeViolet;
  ctx.beginPath();
  ctx.arc(centerX - 25, centerY - 15, 8, 0, Math.PI * 2);
  ctx.arc(centerX + 25, centerY - 15, 8, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = themeAmber;
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (emotion === "Happy" || emotion === "Joyful") {
    ctx.moveTo(centerX - 35, centerY - 28); ctx.lineTo(centerX - 15, centerY - 30);
    ctx.moveTo(centerX + 15, centerY - 30); ctx.lineTo(centerX + 35, centerY - 28);
  } else if (emotion === "Surprise") {
    ctx.moveTo(centerX - 35, centerY - 34); ctx.lineTo(centerX - 15, centerY - 34);
    ctx.moveTo(centerX + 15, centerY - 34); ctx.lineTo(centerX + 35, centerY - 34);
  } else if (emotion === "Angry") {
    ctx.moveTo(centerX - 35, centerY - 32); ctx.lineTo(centerX - 15, centerY - 24);
    ctx.moveTo(centerX + 15, centerY - 24); ctx.lineTo(centerX + 35, centerY - 32);
  } else if (emotion === "Sad") {
    ctx.moveTo(centerX - 35, centerY - 24); ctx.lineTo(centerX - 15, centerY - 32);
    ctx.moveTo(centerX + 15, centerY - 32); ctx.lineTo(centerX + 35, centerY - 24);
  } else if (emotion === "Fear") {
    ctx.moveTo(centerX - 35, centerY - 30); ctx.lineTo(centerX - 15, centerY - 34);
    ctx.moveTo(centerX + 15, centerY - 34); ctx.lineTo(centerX + 35, centerY - 30);
  } else if (emotion === "Disgust") {
    ctx.moveTo(centerX - 35, centerY - 26); ctx.lineTo(centerX - 15, centerY - 29);
    ctx.moveTo(centerX + 15, centerY - 32); ctx.lineTo(centerX + 35, centerY - 26);
  } else { // Neutral
    ctx.moveTo(centerX - 35, centerY - 28); ctx.lineTo(centerX - 15, centerY - 28);
    ctx.moveTo(centerX + 15, centerY - 28); ctx.lineTo(centerX + 35, centerY - 28);
  }
  ctx.stroke();

  // Mouth
  ctx.beginPath();
  if (emotion === "Happy" || emotion === "Joyful") {
    ctx.arc(centerX, centerY + 10, 22, 0, Math.PI);
  } else if (emotion === "Surprise") {
    ctx.arc(centerX, centerY + 15, 12, 0, Math.PI * 2);
  } else if (emotion === "Angry" || emotion === "Sad") {
    ctx.arc(centerX, centerY + 30, 20, Math.PI, Math.PI * 2);
  } else if (emotion === "Fear") {
    ctx.arc(centerX, centerY + 18, 14, Math.PI, Math.PI * 2);
  } else if (emotion === "Disgust") {
    ctx.moveTo(centerX - 20, centerY + 18);
    ctx.lineTo(centerX, centerY + 24);
    ctx.lineTo(centerX + 20, centerY + 18);
  } else { // Neutral
    ctx.moveTo(centerX - 20, centerY + 20);
    ctx.lineTo(centerX + 20, centerY + 20);
  }
  ctx.stroke();

  // Landmarks
  ctx.fillStyle = themeCyan;
  const landmarks = [
    {x: centerX - 25, y: centerY - 15}, {x: centerX + 25, y: centerY - 15},
    {x: centerX, y: centerY + 2}, {x: centerX - 20, y: centerY + 20}, {x: centerX + 20, y: centerY + 20}
  ];
  for (const pt of landmarks) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function analyzeNLPSentiment(text) {
  const tokenContainer = q("#nlp-tokens-container");
  if (!tokenContainer) return;

  const words = text.trim().split(/\s+/);
  tokenContainer.innerHTML = "";

  const posWords = ["great", "amazing", "fast", "accuracy", "best", "exceptional", "pytorch", "love", "intelligent", "optimized", "value", "building", "tensorflow", "flask"];
  const negWords = ["slow", "failed", "error", "bad", "high", "poor", "lag", "broken", "bug", "crash"];

  let score = 0.5;

  words.forEach((w) => {
    const cleanWord = w.toLowerCase().replace(/[^a-z]/g, "");
    const chip = document.createElement("span");
    chip.className = "token-chip ";

    if (posWords.includes(cleanWord)) {
      chip.className += "token-high";
      score += 0.12;
    } else if (negWords.includes(cleanWord)) {
      chip.className += "token-low";
      score -= 0.12;
    } else {
      chip.className += "token-mid";
    }
    chip.textContent = w;
    tokenContainer.appendChild(chip);
  });

  score = Math.min(0.994, Math.max(0.12, score));
  const percentStr = (score * 100).toFixed(1) + "%";
  const label = score > 0.6 ? "POSITIVE" : score < 0.4 ? "NEGATIVE" : "NEUTRAL";

  const labelEl = q("#nlp-result-label");
  const scoreEl = q("#nlp-result-score");
  const barEl = q("#nlp-prob-bar");

  if (labelEl) labelEl.textContent = `${label} (${score.toFixed(3)})`;
  if (scoreEl) scoreEl.textContent = percentStr;
  if (barEl) barEl.style.width = percentStr;
}

// ==========================================================================
// INTERACTIVE NEURAL TRAINER MINI-GAME ENGINE
// ==========================================================================

let isTrainingActive = false;

function initNeuralTrainerGame() {
  const lrSlider = q("#lr-slider");
  const lrVal = q("#lr-val");
  const epochsSlider = q("#epochs-slider");
  const epochsVal = q("#epochs-val");
  const batchSelect = q("#batch-select");
  const batchVal = q("#batch-val");
  const startBtn = q("#start-train-btn");

  if (lrSlider && lrVal) {
    lrSlider.addEventListener("input", () => lrVal.textContent = lrSlider.value);
  }
  if (epochsSlider && epochsVal) {
    epochsSlider.addEventListener("input", () => epochsVal.textContent = epochsSlider.value);
  }
  if (batchSelect && batchVal) {
    batchSelect.addEventListener("change", () => batchVal.textContent = batchSelect.value);
  }

  if (startBtn) {
    startBtn.addEventListener("click", runNeuralTrainingSimulation);
  }

  const graphCanvas = q("#train-graph-canvas");
  if (graphCanvas) {
    drawLossGraph(graphCanvas, [], []);
  }
}

function runNeuralTrainingSimulation() {
  if (isTrainingActive) return;
  isTrainingActive = true;

  const startBtn = q("#start-train-btn");
  const statusLabel = q("#train-status-label");
  const accVal = q("#train-acc-val");
  const accBar = q("#train-acc-bar");
  const lossVal = q("#train-loss-val");
  const lossBar = q("#train-loss-bar");
  const counterLabel = q("#train-epoch-counter");
  const graphCanvas = q("#train-graph-canvas");

  const totalEpochs = parseInt(q("#epochs-slider")?.value || 20);
  const lr = parseFloat(q("#lr-slider")?.value || 0.001);

  if (startBtn) {
    startBtn.disabled = true;
    startBtn.textContent = "⏳ Training Neural Weights...";
  }

  playSFX("click");
  showToast(`Training CNN Model (${totalEpochs} Epochs, α=${lr})...`, "🧠");

  let currentEpoch = 0;
  const accHistory = [];
  const lossHistory = [];

  let currentLoss = 2.450;
  let currentAcc = 14.2;

  const interval = setInterval(() => {
    currentEpoch++;

    // Calculate progression based on learning rate & epoch index
    const progressFactor = currentEpoch / totalEpochs;
    const stepDecay = Math.max(0.1, 1 - progressFactor * 0.85);
    
    currentLoss = Math.max(0.038, currentLoss - (0.12 + lr * 80) * stepDecay + (Math.random() - 0.5) * 0.04);
    currentAcc = Math.min(99.4, currentAcc + (78 / totalEpochs) + (Math.random() - 0.5) * 1.5);

    accHistory.push(currentAcc);
    lossHistory.push(currentLoss);

    if (statusLabel) {
      statusLabel.textContent = `TRAINING (Epoch ${currentEpoch}/${totalEpochs})`;
      statusLabel.className = "text-amber font-bold text-sm animate-pulse";
    }

    if (counterLabel) counterLabel.textContent = `Epoch ${currentEpoch}/${totalEpochs}`;
    if (accVal) accVal.textContent = `${currentAcc.toFixed(1)}%`;
    if (accBar) accBar.style.width = `${currentAcc.toFixed(1)}%`;
    if (lossVal) lossVal.textContent = currentLoss.toFixed(3);
    if (lossBar) lossBar.style.width = `${Math.min(100, (currentLoss / 2.45) * 100)}%`;

    if (graphCanvas) {
      drawLossGraph(graphCanvas, lossHistory, accHistory);
    }

    playSFX("hover");

    if (currentEpoch >= totalEpochs) {
      clearInterval(interval);
      isTrainingActive = false;

      if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = "✔ Training Complete (Retrain)";
      }

      if (statusLabel) {
        statusLabel.textContent = "OPTIMIZED (99.4% Acc)";
        statusLabel.className = "text-emerald-400 font-bold text-sm";
      }

      playSFX("success");
      showToast(`🎯 Model Converged! Final Acc: ${currentAcc.toFixed(1)}%, Loss: ${currentLoss.toFixed(3)}`, "🏆");
    }
  }, 180);
}

function drawLossGraph(canvas, lossHist, accHist) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width = canvas.offsetWidth || 300;
  const h = canvas.height = canvas.offsetHeight || 100;

  ctx.clearRect(0, 0, w, h);

  const themeCyan = getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim() || "#5eead4";
  const themePink = getComputedStyle(document.documentElement).getPropertyValue('--pink').trim() || "#f472b6";

  // Grid lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 1;
  for (let y = 20; y < h; y += 25) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  if (lossHist.length < 2) return;

  const stepX = w / (lossHist.length - 1);

  // Draw Loss Curve (Pink)
  ctx.strokeStyle = themePink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  lossHist.forEach((loss, i) => {
    const x = i * stepX;
    const y = h - ((loss / 2.5) * (h - 20) + 10);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Draw Accuracy Curve (Cyan)
  ctx.strokeStyle = themeCyan;
  ctx.lineWidth = 2;
  ctx.beginPath();
  accHist.forEach((acc, i) => {
    const x = i * stepX;
    const y = h - ((acc / 100) * (h - 20) + 10);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function initInteractivePlayground() {
  const playground = q("#model-playground");
  if (!playground) return;

  // Tabs switching
  const tabBtns = qa(".playground-tab");
  const cvContent = q("#cv-playground-content");
  const nlpContent = q("#nlp-playground-content");
  const gameContent = q("#game-playground-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetTab = btn.dataset.tab;
      [cvContent, nlpContent, gameContent].forEach((el) => el && el.classList.add("hidden"));

      if (targetTab === "cv" && cvContent) cvContent.classList.remove("hidden");
      if (targetTab === "nlp" && nlpContent) nlpContent.classList.remove("hidden");
      if (targetTab === "game" && gameContent) gameContent.classList.remove("hidden");
      
      playSFX("click");
    });
  });

  // CV Buttons
  qa(".sample-img-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      qa(".sample-img-btn").forEach((b) => b.classList.remove("border-violet/40", "active-sample"));
      btn.classList.add("border-violet/40", "active-sample");

      const emotion = btn.dataset.emotion;
      const score = btn.dataset.score;
      const latency = btn.dataset.latency;

      if (q("#cv-result-label")) q("#cv-result-label").textContent = `${emotion} (Detected)`;
      if (q("#cv-result-score")) q("#cv-result-score").textContent = score;
      if (q("#cv-latency")) q("#cv-latency").textContent = latency;
      if (q("#cv-prob-bar")) q("#cv-prob-bar").style.width = score;

      const cvCanvas = q("#cv-face-canvas");
      if (cvCanvas) renderFaceCanvas(cvCanvas, emotion);
      showToast(`Vision Model: Emotion = ${emotion} (${score})`, "👁️");
      playSFX("click");
    });
  });

  const cvCanvas = q("#cv-face-canvas");
  if (cvCanvas) {
    renderFaceCanvas(cvCanvas, "Happy");
  }

  const nlpInput = q("#nlp-input-text");
  if (nlpInput) {
    nlpInput.addEventListener("input", () => analyzeNLPSentiment(nlpInput.value));
    analyzeNLPSentiment(nlpInput.value);
  }

  initNeuralTrainerGame();
}

function applyInitialProbWidths() {
  qa(".prob-meter-fill").forEach((el) => {
    const w = el.dataset.initialWidth;
    if (w) el.style.width = w;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyInitialProbWidths();
  initInteractivePlayground();
});
setTimeout(initInteractivePlayground, 500);