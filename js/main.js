/* =================================================================
   Para Vitora Matos — interações da carta digital
   JavaScript puro, sem dependências.
   ================================================================= */

/* >>> EDITE AQUI: data em que o relacionamento começou <<<
   Formato: ano, mês (0 = janeiro ... 2 = março), dia                */
const START_DATE = new Date(2026, 2, 25, 0, 0, 0);

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initReveal();
  initCounter();
  initHeroSparkles();
  initFloatingHearts();
  initMusic();
  initCursor();
  initLightbox();
  initLoveButton();
});

/* ---------------- LOADER ---------------- */
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;
  const hide = () => setTimeout(() => loader.classList.add("hidden"), 600);
  if (document.readyState === "complete") hide();
  else window.addEventListener("load", hide);
}

/* ---------------- REVEAL AO SCROLL ---------------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------------- CONTADOR DE TEMPO ---------------- */
function initCounter() {
  const elDays = document.getElementById("cDays");
  const elHours = document.getElementById("cHours");
  const elMins = document.getElementById("cMins");
  if (!elDays || !elHours || !elMins) return;

  const update = () => {
    let diff = Date.now() - START_DATE.getTime();
    if (diff < 0) diff = 0;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor(diff / 3600000) % 24;
    const mins = Math.floor(diff / 60000) % 60;
    elDays.textContent = days;
    elHours.textContent = String(hours).padStart(2, "0");
    elMins.textContent = String(mins).padStart(2, "0");
  };
  update();
  setInterval(update, 1000);
}

/* ---------------- BRILHOS DO HERO ---------------- */
function initHeroSparkles() {
  const box = document.getElementById("heroSparkles");
  if (!box) return;
  const total = 16;
  for (let i = 0; i < total; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    const size = 2 + Math.random() * 5;
    s.style.width = size + "px";
    s.style.height = size + "px";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 4 + "s";
    s.style.animationDuration = 3 + Math.random() * 4 + "s, " + (10 + Math.random() * 8) + "s";
    box.appendChild(s);
  }
}

/* ---------------- CORAÇÕES FLUTUANTES (seção final) ---------------- */
function initFloatingHearts() {
  const box = document.getElementById("finalHearts");
  if (!box) return;
  const emojis = ["💙", "🤍", "💧", "✨"];
  const spawn = () => {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 0.9 + Math.random() * 1.4 + "rem";
    h.style.animationDuration = 6 + Math.random() * 6 + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 12000);
  };
  for (let i = 0; i < 6; i++) setTimeout(spawn, i * 700);
  setInterval(spawn, 1400);
}

/* ---------------- MÚSICA ---------------- */
function initMusic() {
  const btn = document.getElementById("musicBtn");
  const audio = document.getElementById("audio");
  if (!btn || !audio) return;

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()
        .then(() => btn.classList.add("is-playing"))
        .catch(() => {
          btn.title = "Adicione assets/audio/musica.mp3 para tocar";
        });
    } else {
      audio.pause();
      btn.classList.remove("is-playing");
    }
  });
}

/* ---------------- CURSOR SUAVE ---------------- */
function initCursor() {
  const cursor = document.getElementById("cursor");
  if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let cx = x;
  let cy = y;

  window.addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
  });

  const render = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(render);
  };
  render();

  document.querySelectorAll("a, button, .gallery__item, .card").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-active"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
  });
}

/* ---------------- LIGHTBOX DA GALERIA ---------------- */
function initLightbox() {
  const items = document.querySelectorAll(".gallery__item");
  if (!items.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML =
    '<button class="lightbox__close" aria-label="Fechar">&times;</button><img alt="Memória ampliada" />';
  document.body.appendChild(box);

  const img = box.querySelector("img");
  const close = () => box.classList.remove("is-open");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      const src = item.querySelector("img");
      if (!src) return;
      img.src = src.src;
      box.classList.add("is-open");
    });
  });

  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.classList.contains("lightbox__close")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ---------------- BOTÃO "TE AMO" ---------------- */
function initLoveButton() {
  const btn = document.getElementById("loveBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    burstHearts();
    btn.textContent = "Para sempre 💙";
  });

  function burstHearts() {
    const total = 26;
    for (let i = 0; i < total; i++) {
      const h = document.createElement("span");
      h.textContent = Math.random() > 0.5 ? "❤️" : "💙";
      h.style.position = "fixed";
      h.style.left = "50%";
      h.style.bottom = "18%";
      h.style.zIndex = "1500";
      h.style.pointerEvents = "none";
      h.style.fontSize = 0.9 + Math.random() * 1.3 + "rem";
      document.body.appendChild(h);

      const angle = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 190;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 120;

      h.animate(
        [
          { transform: "translate(-50%, 0) scale(0.4)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), ${dy}px) scale(1.1)`, opacity: 0 },
        ],
        { duration: 1400 + Math.random() * 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
      setTimeout(() => h.remove(), 2200);
    }
  }
}
