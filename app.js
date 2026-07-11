/* ============================================================
   Smart IoT Device Troubleshooting Chatbot — app.js
   IBM Hackathon 2026
   ============================================================ */

'use strict';

/* ---- Loading Screen ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) { ls.classList.add('hidden'); setTimeout(() => ls.remove(), 700); }
  }, 1800);
});

/* ---- Particles ---- */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const PARTICLE_COUNT = 70;

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize); resize();

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x = rand(0, W); this.y = rand(0, H);
    this.r = rand(1, 3); this.alpha = rand(0.1, 0.5);
    this.vx = rand(-0.3, 0.3); this.vy = rand(-0.3, 0.3);
    this.color = Math.random() > 0.6 ? '#0F62FE' : Math.random() > 0.5 ? '#00d4ff' : '#7c5cd8';
  };
  Particle.prototype.draw = function () {
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color; ctx.globalAlpha = this.alpha; ctx.fill(); ctx.globalAlpha = 1;
  };
  Particle.prototype.update = function () {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Draw connection lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(15,98,254,${0.15 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ---- Navbar ---- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  });

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
    });
    navMenu.querySelectorAll('.nav-link').forEach(l => {
      l.addEventListener('click', () => { navMenu.classList.remove('open'); hamburger.classList.remove('open'); });
    });
  }

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let found = '';
    sections.forEach(s => {
      const top = s.getBoundingClientRect().top;
      if (top <= 120) found = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + found);
    });
  }
})();

/* ---- Back to Top ---- */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---- Toast Notifications ---- */
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ---- Scroll Fade-In ---- */
(function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => observer.observe(el));
})();

/* ---- Animated Counters ---- */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const isDecimal = el.dataset.decimal === 'true';
      let start = 0; const duration = 1800;
      const startTime = performance.now();
      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = start + (target - start) * ease;
        el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => observer.observe(el));
})();

/* ---- Animated Bar Chart ---- */
(function initBarChart() {
  const bars = document.querySelectorAll('.bar[data-h]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.height = e.target.dataset.h;
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => { b.style.height = '0'; b.style.transition = 'height 1s cubic-bezier(0.4,0,0.2,1)'; observer.observe(b); });
})();

/* ---- Chatbot ---- */
(function initChatbot() {
  const body = document.getElementById('chat-body');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send');
  const clearBtn = document.getElementById('chat-clear');
  if (!body || !input || !sendBtn) return;

  const botResponses = {
    wifi: {
      issue: "WiFi Connectivity Issue",
      steps: ["Check if the device is within WiFi range (< 15m from router).", "Verify SSID and password are correct in the device config.", "Restart the device and router.", "Check if 2.4GHz band is enabled (many IoT devices don't support 5GHz).", "Ensure firewall/MAC filtering isn't blocking the device.", "Update firmware to the latest version."],
      docs: "ESP32 WiFi Troubleshooting Guide v2.3",
      confidence: "94%"
    },
    bluetooth: {
      issue: "Bluetooth Pairing Issue",
      steps: ["Clear Bluetooth cache on host device.", "Power cycle both devices.", "Ensure devices are within 10m of each other.", "Check if Bluetooth Classic or BLE is needed.", "Re-pair by removing the existing pairing."],
      docs: "BLE Connectivity Manual v1.8",
      confidence: "91%"
    },
    offline: {
      issue: "Device Offline / Unreachable",
      steps: ["Ping the device IP to check network presence.", "Verify MQTT broker connection string.", "Check device power supply.", "Review last heartbeat timestamp in dashboard.", "Factory reset if no connection for > 24h."],
      docs: "IoT Device Recovery Guide v3.1",
      confidence: "89%"
    },
    firmware: {
      issue: "Firmware Update Required",
      steps: ["Backup current device configuration.", "Download latest firmware from manufacturer portal.", "Use OTA update if supported.", "Flash via USB-UART bridge if OTA fails.", "Verify firmware hash after flashing."],
      docs: "Firmware Management Handbook v4.0",
      confidence: "97%"
    },
    sensor: {
      issue: "Sensor Failure / Bad Readings",
      steps: ["Check sensor wiring (VCC, GND, DATA pins).", "Verify I²C/SPI address is correct.", "Replace sensor if physical damage is visible.", "Check pull-up resistors on I²C lines.", "Run sensor self-test command."],
      docs: "Sensor Diagnostics Reference v2.7",
      confidence: "88%"
    },
    mqtt: {
      issue: "MQTT Connection Error",
      steps: ["Confirm broker host, port (1883 / 8883 TLS), and credentials.", "Check QoS level compatibility.", "Verify topic subscription matches publish pattern.", "Inspect broker logs for rejected connections.", "Ensure certificate is valid for TLS brokers."],
      docs: "MQTT Protocol Troubleshooting v1.5",
      confidence: "93%"
    },
    default: {
      issue: "General IoT Diagnosis",
      steps: ["Describe the exact error message or symptom.", "Identify the device model and firmware version.", "Check power supply stability (use a multimeter).", "Review device logs for stack traces or error codes.", "Consult the device datasheet for pin configurations."],
      docs: "IoT General Troubleshooting Compendium",
      confidence: "82%"
    }
  };

  function detectCategory(text) {
    const t = text.toLowerCase();
    if (t.includes('wifi') || t.includes('wi-fi') || t.includes('ssid') || t.includes('router')) return 'wifi';
    if (t.includes('bluetooth') || t.includes('ble') || t.includes('pair')) return 'bluetooth';
    if (t.includes('offline') || t.includes('unreachable') || t.includes('not connect')) return 'offline';
    if (t.includes('firmware') || t.includes('update') || t.includes('flash') || t.includes('ota')) return 'firmware';
    if (t.includes('sensor') || t.includes('reading') || t.includes('i2c') || t.includes('spi')) return 'sensor';
    if (t.includes('mqtt') || t.includes('broker') || t.includes('subscribe') || t.includes('topic')) return 'mqtt';
    return 'default';
  }

  function createMsg(text, type, time) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;
    const ts = time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (type === 'bot') {
      msg.innerHTML = `
        <div class="msg-avatar bot-av">🤖</div>
        <div class="msg-content">
          <div class="msg-bubble">${text}</div>
          <span class="msg-time">${ts}</span>
        </div>`;
    } else {
      msg.innerHTML = `
        <div class="msg-avatar user-av">👤</div>
        <div class="msg-content">
          <div class="msg-bubble">${escapeHtml(text)}</div>
          <span class="msg-time">${ts}</span>
        </div>`;
    }
    return msg;
  }

  function escapeHtml(t) {
    const d = document.createElement('div'); d.textContent = t; return d.innerHTML;
  }

  function showTyping() {
    const el = document.createElement('div');
    el.id = 'typing-msg'; el.className = 'chat-msg bot';
    el.innerHTML = `<div class="msg-avatar bot-av">🤖</div><div class="msg-content"><div class="msg-bubble"><div class="typing-indicator"><div class="typing-dots"><span></span><span></span><span></span></div></div></div></div>`;
    body.appendChild(el); scrollChat();
  }
  function removeTyping() { const el = document.getElementById('typing-msg'); if (el) el.remove(); }
  function scrollChat() { body.scrollTop = body.scrollHeight; }

  function buildBotResponse(category, original) {
    const d = botResponses[category];
    const steps = d.steps.map(s => `<li>${s}</li>`).join('');
    return `
      <strong>🔍 Detected Issue: ${d.issue}</strong><br><br>
      <strong>📋 Step-by-Step Diagnosis:</strong>
      <ul style="padding-left:1.2rem;margin-top:0.5rem">${steps}</ul>
      <br>📚 <strong>Reference:</strong> <code>${d.docs}</code><br>
      ✅ <strong>AI Confidence:</strong> ${d.confidence}<br><br>
      <em style="color:var(--text-muted)">Need more details? Ask a follow-up question.</em>`;
  }

  function sendMessage(text) {
    if (!text || !text.trim()) return;
    body.appendChild(createMsg(text, 'user'));
    input.value = ''; input.style.height = '44px';
    scrollChat(); showTyping();
    const category = detectCategory(text);
    setTimeout(() => {
      removeTyping();
      body.appendChild(createMsg(buildBotResponse(category, text), 'bot'));
      scrollChat();
    }, 1400 + Math.random() * 600);
  }

  sendBtn.addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input.value); } });
  input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; });

  if (clearBtn) clearBtn.addEventListener('click', () => {
    body.innerHTML = '';
    body.appendChild(createMsg('Chat cleared. How can I help you troubleshoot your IoT device?', 'bot'));
  });

  // Quick category buttons
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.query;
      if (q) sendMessage(q);
    });
  });
})();

/* ---- Documentation Search ---- */
(function initDocSearch() {
  const input = document.getElementById('doc-search-input');
  const resultsEl = document.getElementById('doc-results');
  if (!input || !resultsEl) return;

  const docs = [
    { title: 'ESP32 WiFi Configuration Guide', device: 'ESP32', category: 'Connectivity', summary: 'Complete guide for connecting ESP32 to WiFi networks, including static IP, WPA2 enterprise, and troubleshooting common errors.', icon: '📡' },
    { title: 'Raspberry Pi GPIO & Sensor Setup', device: 'Raspberry Pi', category: 'Hardware', summary: 'Covers GPIO pin mapping, I²C/SPI protocols, PWM control, and interfacing DHT11, DHT22, and BMP280 sensors.', icon: '🍓' },
    { title: 'Arduino OTA Firmware Update', device: 'Arduino', category: 'Firmware', summary: 'Step-by-step instructions for enabling and performing Over-The-Air firmware updates on Arduino Uno, Mega, and Nano.', icon: '⚡' },
    { title: 'MQTT Broker Setup & Security', device: 'All Devices', category: 'Protocol', summary: 'How to configure Mosquitto MQTT broker, set up TLS certificates, manage ACLs, and debug connection issues.', icon: '🔗' },
    { title: 'Smart Bulb Pairing & Control API', device: 'Smart Bulbs', category: 'Smart Home', summary: 'Pairing procedures for Philips Hue, LIFX, and Tuya smart bulbs, including REST API integration examples.', icon: '💡' },
    { title: 'NodeMCU Zigbee Stack Configuration', device: 'NodeMCU', category: 'Zigbee', summary: 'Setting up Zigbee coordinator, pairing end devices, configuring mesh topology, and debugging PAN ID conflicts.', icon: '🕸️' },
    { title: 'Smart Camera RTSP Stream Setup', device: 'Smart Camera', category: 'Video', summary: 'How to enable RTSP on Tapo, Wyze, and Reolink cameras, integrate with VLC and Home Assistant, and resolve stream drops.', icon: '📷' },
    { title: 'Industrial IoT MODBUS RTU Guide', device: 'Industrial IoT', category: 'Protocol', summary: 'Complete MODBUS RTU/TCP implementation for PLC communication, register mapping, and CRC error resolution.', icon: '🏭' },
  ];

  function render(filtered) {
    resultsEl.innerHTML = filtered.map(d => `
      <div class="doc-card fade-in visible">
        <div class="doc-card-icon">${d.icon}</div>
        <div class="doc-card-content">
          <div class="doc-card-title">${highlight(d.title, input.value)}</div>
          <div class="doc-meta">
            <span class="doc-tag">${d.device}</span>
            <span class="doc-tag">${d.category}</span>
          </div>
          <div class="doc-summary">${d.summary}</div>
          <div class="doc-actions">
            <button class="doc-btn doc-btn-primary" onclick="showToast('Opening documentation...','info')">📖 Open Docs</button>
            <button class="doc-btn doc-btn-outline" onclick="showToast('Downloading PDF...','success')">⬇️ PDF</button>
          </div>
        </div>
      </div>`).join('');
  }

  function highlight(text, query) {
    if (!query.trim()) return text;
    const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(re, '<mark style="background:rgba(15,98,254,0.3);color:var(--cyan);border-radius:2px">$1</mark>');
  }

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    const filtered = q ? docs.filter(d => d.title.toLowerCase().includes(q) || d.device.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.summary.toLowerCase().includes(q)) : docs;
    render(filtered);
  });

  render(docs);
})();

/* ---- FAQ Accordion ---- */
(function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-question');
    const a = item.querySelector('.faq-answer');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        other.classList.remove('open'); other.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });
})();

/* ---- Testimonials Slider ---- */
(function initSlider() {
  const track = document.getElementById('slider-track');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0; let timer;

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }

  function startAuto() { timer = setInterval(next, 4000); }
  function stopAuto() { clearInterval(timer); }

  if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); }));

  goTo(0); startAuto();
})();

/* ---- Contact Form ---- */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name=name]').value.trim();
    const email = form.querySelector('[name=email]').value.trim();
    if (!name) { showToast('Please enter your name.', 'error'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Please enter a valid email address.', 'error'); return; }
    showToast(`Message sent! We'll be in touch, ${name}.`, 'success');
    form.reset();
  });
})();

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
