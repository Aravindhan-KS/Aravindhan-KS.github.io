(function () {
  const cfg = window.PORTFOLIO_CONFIG || {};

  // 1. Hydrate shared & page-specific content from config.js
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value) el.textContent = value;
  };

  if (cfg.name) {
    document.title = `Portfolio — ${cfg.name}`;
    setText("nav-name", cfg.name);
  }
  setText("hero-subtitle", cfg.subtitle);
  setText("about-lead", cfg.aboutLead);
  setText("about-body", cfg.aboutBody);
  setText("contact-email-label", cfg.email);

  const emailLink = document.getElementById("email-link");
  if (emailLink && cfg.email) {
    emailLink.href = `mailto:${cfg.email}`;
  }

  const cvBtn = document.getElementById("cv-btn");
  if (cvBtn) {
    if (cfg.cvUrl) cvBtn.href = cfg.cvUrl;
    if (cfg.cvLabel) cvBtn.textContent = cfg.cvLabel;
  }

  const renderList = (id, items) => {
    const ul = document.getElementById(id);
    if (!ul || !Array.isArray(items)) return;
    ul.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  };

  renderList("focus-list", cfg.focus);
  renderList("tools-list", cfg.tools);

  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid && Array.isArray(cfg.projects)) {
    projectsGrid.innerHTML = cfg.projects
      .map(
        (p) => `
      <a class="project-card" href="${escapeAttr(p.url || "#")}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="project-meta">
            <span class="project-tag">${escapeHtml(p.tag || "Project")}</span>
            <span>${escapeHtml(p.year || "")}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title || "Untitled")}</h3>
          <p class="project-desc">${escapeHtml(p.description || "")}</p>
        </div>
        <span class="project-link-hint">Explore &rarr;</span>
      </a>`
      )
      .join("");
  }

  const socialLinks = document.getElementById("social-links");
  if (socialLinks && Array.isArray(cfg.socials)) {
    socialLinks.innerHTML = cfg.socials
      .map(
        (s) =>
          `<a class="social-link" href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
      )
      .join("");
  }

  // 2. Live Discord Status (via Lanyard API) or Random Fallback Status
  const statusTextEl = document.getElementById("hero-status");
  const statusDotEl = document.getElementById("status-dot");

  function setFallbackStatus() {
    const list = Array.isArray(cfg.fallbackStatuses) && cfg.fallbackStatuses.length
      ? cfg.fallbackStatuses
      : ["Building on the web"];
    const pick = list[Math.floor(Math.random() * list.length)];
    if (statusTextEl) statusTextEl.textContent = pick;
  }

  async function loadDiscordStatus() {
    if (!statusTextEl) return;
    if (!cfg.discordUserId) {
      setFallbackStatus();
      return;
    }

    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(cfg.discordUserId)}`);
      if (!res.ok) throw new Error("Lanyard unavailable");
      const json = await res.json();
      const data = json && json.data;
      if (!data) throw new Error("No data");

      const state = data.discord_status || "offline";
      if (statusDotEl) {
        statusDotEl.className = `pulse-dot status-${state}`;
      }

      const activities = Array.isArray(data.activities) ? data.activities : [];
      const richActivity = activities.find((a) => a.type !== 4);
      const custom = activities.find((a) => a.type === 4 && a.state);

      if (richActivity) {
        const typePrefixes = {
          0: "Playing",
          1: "Streaming",
          2: "Listening to",
          3: "Watching",
          5: "Competing in",
        };
        const prefix = typePrefixes[richActivity.type] || "Active:";
        const extra = richActivity.details || richActivity.state;
        statusTextEl.textContent = extra
          ? `${prefix} ${richActivity.name} — ${extra}`
          : `${prefix} ${richActivity.name}`;
      } else if (data.listening_to_spotify && data.spotify) {
        statusTextEl.textContent = `Listening to ${data.spotify.song} — ${data.spotify.artist}`;
      } else if (custom) {
        statusTextEl.textContent = `Discord (${state}): ${custom.state}`;
      } else {
        const labels = {
          online: "Discord: Online",
          idle: "Discord: Idle",
          dnd: "Discord: Do Not Disturb",
          offline: "Discord: Offline",
        };
        statusTextEl.textContent = labels[state] || "Discord: Online";
      }
    } catch {
      setFallbackStatus();
    }
  }

  loadDiscordStatus();
  if (cfg.discordUserId) {
    setInterval(loadDiscordStatus, 30000);
  }

  // 3. Stats Page Hydration (stats.html)
  setText("stats-year-badge", cfg.statsYear);
  setText("stats-subtitle", cfg.statsSubtitle);

  const statsGrid = document.getElementById("stats-grid");
  if (statsGrid && Array.isArray(cfg.statsOverview)) {
    statsGrid.innerHTML = cfg.statsOverview
      .map(
        (item) => `
      <div class="stat-card">
        <div class="stat-label">${escapeHtml(item.label)}</div>
        <div class="stat-value">${escapeHtml(item.value)}</div>
        <div class="stat-note">${escapeHtml(item.note || "")}</div>
      </div>`
      )
      .join("");
  }

  const statsBreakdown = document.getElementById("stats-breakdown");
  if (statsBreakdown && Array.isArray(cfg.statsBreakdown)) {
    statsBreakdown.innerHTML = cfg.statsBreakdown
      .map((row) => {
        const pct = Math.max(0, Math.min(100, Number(row.percent) || 0));
        return `
      <div class="breakdown-row">
        <div class="breakdown-head">
          <span>${escapeHtml(row.label)}</span>
          <span class="breakdown-val">${escapeHtml(row.value)}</span>
        </div>
        <div class="breakdown-track">
          <div class="breakdown-fill" style="width: ${pct}%"></div>
        </div>
      </div>`;
      })
      .join("");
  }

  // 4. Interactive Vector Field Background
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let time = 0;
  let pointer = { x: -9999, y: -9999, active: false };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  window.addEventListener("resize", resize);

  function drawVectorField() {
    const spacing = 38;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const radius = 210;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing;
        const y = r * spacing;

        let angle = Math.sin(x * 0.004 + time * 0.6) * Math.cos(y * 0.004 + time * 0.4) * Math.PI;
        let len = 8;
        let alpha = 0.16;
        let isHot = false;

        if (pointer.active) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const influence = 1 - dist / radius;
            const targetAngle = Math.atan2(dy, dx);
            angle = angle * (1 - influence) + targetAngle * influence;
            len = 8 + influence * 12;
            alpha = 0.16 + influence * 0.62;
            isHot = influence > 0.35;
          }
        }

        const x2 = x + Math.cos(angle) * len;
        const y2 = y + Math.sin(angle) * len;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = isHot
          ? `rgba(217, 107, 67, ${alpha.toFixed(3)})`
          : `rgba(242, 239, 233, ${alpha.toFixed(3)})`;
        ctx.lineWidth = isHot ? 1.5 : 1;
        ctx.stroke();
      }
    }
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);
    if (!prefersReducedMotion) {
      time += 0.016;
    }

    drawVectorField();

    if (!prefersReducedMotion) {
      requestAnimationFrame(frame);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  resize();
  frame();
})();
