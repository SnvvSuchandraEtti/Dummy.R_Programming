(() => {
  const STORAGE_KEY = "r_field_guide_reviewed_v1";
  const THEME_KEY = "r_field_guide_theme_v1";
  const data = window.R_EXERCISES || [];

  const state = {
    category: "All",
    query: "",
    selectedId: data[0]?.id || null,
    reviewed: new Set(loadReviewed()),
  };

  function loadReviewed() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReviewed() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.reviewed]));
    } catch {
      // Ignore storage errors in private mode.
    }
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark") document.documentElement.dataset.theme = "dark";
    } catch {
      // Default to light.
    }
    document.getElementById("theme-toggle").addEventListener("click", () => {
      const isDark = document.documentElement.dataset.theme === "dark";
      if (isDark) {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = "dark";
      }
      try {
        localStorage.setItem(THEME_KEY, isDark ? "light" : "dark");
      } catch {}
    });
  }

  const categories = ["All", "Basics", "Vectors & Math", "Matrices", "Loops & Logic", "Strings & Workspace", "Bar Plots", "Bug Fixed"];

  const searchInput = document.getElementById("search-input");
  const chipsEl = document.getElementById("filter-chips");
  const listEl = document.getElementById("exercise-list");
  const detailEl = document.getElementById("detail-panel");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");

  function filtered() {
    const q = state.query.trim().toLowerCase();
    return data.filter((item) => {
      if (state.category === "Bug Fixed" && !item.bugFix) return false;
      if (state.category !== "All" && state.category !== "Bug Fixed" && item.category !== state.category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.filename.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProgress() {
    const count = data.filter((d) => state.reviewed.has(d.id)).length;
    progressText.textContent = `${count} / ${data.length} reviewed`;
    progressBar.style.width = data.length ? `${Math.round((count / data.length) * 100)}%` : "0%";
  }

  function renderChips() {
    chipsEl.innerHTML = categories
      .map((cat) => {
        const active = state.category === cat ? " active" : "";
        return `<button type="button" class="chip${active}" data-cat="${esc(cat)}" role="tab" aria-selected="${state.category === cat}">${esc(cat)}</button>`;
      })
      .join("");
    chipsEl.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        const visible = filtered();
        if (visible.length && !visible.some((v) => v.id === state.selectedId)) {
          state.selectedId = visible[0].id;
        }
        render();
      });
    });
  }

  function renderList(items) {
    if (!items.length) {
      listEl.innerHTML = `<li class="empty-state">No exercises match your filter. <button type="button" class="btn-ghost" id="clear-filters-btn">Clear</button></li>`;
      const clearBtn = document.getElementById("clear-filters-btn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          state.category = "All";
          state.query = "";
          searchInput.value = "";
          state.selectedId = data[0]?.id || null;
          render();
        });
      }
      return;
    }

    listEl.innerHTML = items
      .map((item) => {
        const active = item.id === state.selectedId ? " active" : "";
        const dotFix = item.bugFix ? `<span class="dot-fix" title="Bug fixed"></span>` : "";
        const dotDone = state.reviewed.has(item.id) ? `<span class="dot-done" title="Reviewed"></span>` : "";
        return `
          <li>
            <button type="button" class="exercise-item${active}" data-id="${esc(item.id)}" role="option" aria-selected="${item.id === state.selectedId}">
              <span>
                <span class="ex-item-title">${esc(item.title)}</span>
                <span class="ex-item-meta">${esc(item.filename)}</span>
              </span>
              <span class="ex-item-badges">${dotFix}${dotDone}</span>
            </button>
          </li>`;
      })
      .join("");

    listEl.querySelectorAll(".exercise-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedId = btn.dataset.id;
        render();
      });
    });
  }

  function renderChartSvg(chart) {
    const w = 620;
    const h = 290;
    const pad = { top: 44, right: 24, bottom: 56, left: 48 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    const allVals = chart.series.flatMap((s) => s.values);
    const maxVal = Math.max(...allVals, 1);
    const yMax = Math.ceil(maxVal / 10) * 10;

    const groups = chart.labels.length;
    const seriesCount = chart.series.length;
    const groupW = plotW / groups;
    const barW = Math.min(34, (groupW * 0.72) / seriesCount);
    const barsTotalW = barW * seriesCount;

    let svg = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(chart.title)}">`;
    svg += `<text x="${w / 2}" y="22" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">${esc(chart.title)}</text>`;

    for (let i = 0; i <= 4; i++) {
      const val = (yMax / 4) * i;
      const y = pad.top + plotH - (val / yMax) * plotH;
      svg += `<line x1="${pad.left}" y1="${y}" x2="${w - pad.right}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" />`;
      svg += `<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" fill="currentColor" fill-opacity="0.65" font-size="11">${Math.round(val)}</text>`;
    }

    chart.labels.forEach((label, gIdx) => {
      const gStart = pad.left + gIdx * groupW + (groupW - barsTotalW) / 2;
      chart.series.forEach((s, sIdx) => {
        const val = s.values[gIdx];
        const bh = (val / yMax) * plotH;
        const x = gStart + sIdx * barW;
        const y = pad.top + plotH - bh;
        svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(4, barW - 2).toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${s.color}"><title>${esc(label)} — ${esc(s.name)}: ${val}</title></rect>`;
      });
      svg += `<text x="${pad.left + gIdx * groupW + groupW / 2}" y="${pad.top + plotH + 18}" text-anchor="middle" fill="currentColor" font-size="11">${esc(label)}</text>`;
    });

    if (seriesCount > 1) {
      let lx = pad.left;
      const ly = h - 14;
      chart.series.forEach((s) => {
        svg += `<rect x="${lx}" y="${ly - 9}" width="10" height="10" rx="2" fill="${s.color}"/>`;
        svg += `<text x="${lx + 14}" y="${ly}" fill="currentColor" font-size="11">${esc(s.name)}</text>`;
        lx += Math.max(76, s.name.length * 7.2 + 26);
      });
    }

    svg += `</svg>`;
    return `<div class="chart-wrap">${svg}</div>`;
  }

  function renderDetail(items) {
    const idx = items.findIndex((d) => d.id === state.selectedId);
    const item = idx >= 0 ? items[idx] : items[0];
    if (!item) {
      detailEl.innerHTML = `<div class="empty-state">No exercise selected.</div>`;
      return;
    }

    const isDone = state.reviewed.has(item.id);
    const prev = idx > 0 ? items[idx - 1] : null;
    const next = idx >= 0 && idx < items.length - 1 ? items[idx + 1] : null;

    detailEl.innerHTML = `
      <div class="detail-header">
        <div>
          <div class="eyebrow-row">
            <span class="badge">${esc(item.category)}</span>
            ${item.bugFix ? `<span class="badge badge-fix">Bug Fixed</span>` : ""}
            ${isDone ? `<span class="badge badge-done">Reviewed</span>` : ""}
          </div>
          <h2>${esc(item.title)}</h2>
          <p class="filename">${esc(item.filename)}</p>
        </div>
        <button type="button" id="toggle-reviewed" class="${isDone ? "btn-secondary" : "btn-primary"}">
          ${isDone ? "Mark unreviewed" : "Mark as reviewed"}
        </button>
      </div>

      <p class="explanation">${esc(item.summary)}</p>

      ${item.bugFix ? `<div class="callout"><strong>Fix applied:</strong> ${esc(item.bugFix)}</div>` : ""}

      <div class="code-card">
        <div class="code-bar">
          <span>${esc(item.filename)}</span>
          <button type="button" class="copy-btn" id="copy-code-btn">Copy R code</button>
        </div>
        <pre><code>${esc(item.code)}</code></pre>
      </div>

      <div class="output-card">
        <h3>${item.chart ? "Chart preview (from script vectors/matrix)" : "Analytical trace (not executed in R)"}</h3>
        ${item.chart ? renderChartSvg(item.chart) : `<pre>${esc(item.trace)}</pre>`}
        <p class="output-note">${esc(item.runNote)}</p>
      </div>

      <div class="nav-row">
        <button type="button" class="btn-secondary" id="prev-btn" ${prev ? "" : "disabled"}>← Previous</button>
        <span class="filename">${idx + 1} of ${items.length} shown · run with <code>Rscript "${esc(item.filename)}"</code></span>
        <button type="button" class="btn-secondary" id="next-btn" ${next ? "" : "disabled"}>Next →</button>
      </div>
    `;

    document.getElementById("toggle-reviewed").addEventListener("click", () => {
      if (state.reviewed.has(item.id)) state.reviewed.delete(item.id);
      else state.reviewed.add(item.id);
      saveReviewed();
      render();
    });

    const copyBtn = document.getElementById("copy-code-btn");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(item.code);
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = "Copy R code"; }, 1400);
      } catch {
        copyBtn.textContent = "Copy manually";
      }
    });

    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    if (prev) prevBtn.addEventListener("click", () => { state.selectedId = prev.id; render(); });
    if (next) nextBtn.addEventListener("click", () => { state.selectedId = next.id; render(); });
  }

  function render() {
    const items = filtered();
    renderProgress();
    renderChips();
    renderList(items);
    renderDetail(items);
  }

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    const visible = filtered();
    if (visible.length && !visible.some((v) => v.id === state.selectedId)) {
      state.selectedId = visible[0].id;
    }
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (document.activeElement === searchInput) return;
    if (e.key === "/") {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    const items = filtered();
    const idx = items.findIndex((d) => d.id === state.selectedId);
    if (e.key === "ArrowRight" && idx >= 0 && idx < items.length - 1) {
      state.selectedId = items[idx + 1].id;
      render();
    } else if (e.key === "ArrowLeft" && idx > 0) {
      state.selectedId = items[idx - 1].id;
      render();
    }
  });

  initTheme();
  render();
})();
