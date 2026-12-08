/*
 * Motor mínimo de gráficas animadas sobre <canvas>, con estética tipo Manim/3Blue1Brown.
 * Cada visualización se registra como VIZ.registry[nombre] = (contenedor) => función de limpieza.
 */
(function () {
  "use strict";

  const C = {
    bg: "#0b0e13",
    grid: "rgba(255,255,255,0.06)",
    axis: "#6b7686",
    text: "#ecedee",
    muted: "#8b96a5",
    blue: "#58c4dd",
    yellow: "#f4d35e",
    green: "#83c167",
    red: "#fc6255",
    purple: "#a684c9",
    teal: "#5cd0b3",
    gold: "#e1a158",
    pink: "#e07ab0",
    white: "#ffffff",
  };
  const SERIF = '"Latin Modern Roman","CMU Serif",Georgia,"Times New Roman",serif';
  const SANS = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif';

  const active = new Set();

  function cleanupAll() {
    active.forEach((fn) => { try { fn(); } catch (e) { /* ignorar */ } });
    active.clear();
  }

  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const rgba = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };

  /** Crea el marco de una visualización: canvas + barra de controles + leyenda. */
  function frame(host, opts = {}) {
    const box = document.createElement("div");
    box.className = "viz" + (opts.tall ? " tall" : "");
    const canvas = document.createElement("canvas");
    box.appendChild(canvas);
    const controls = document.createElement("div");
    controls.className = "controls";
    box.appendChild(controls);
    let caption = null;
    if (opts.caption) {
      caption = document.createElement("div");
      caption.className = "caption";
      caption.innerHTML = opts.caption;
      box.appendChild(caption);
    }
    host.appendChild(box);
    const ctx = canvas.getContext("2d");
    const f = { box, canvas, ctx, controls, caption, W: 0, H: 0, dpr: 1, dirty: true };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      f.W = w; f.H = h; f.dpr = dpr; f.dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    f.clear = () => {
      ctx.fillStyle = C.bg;
      ctx.fillRect(0, 0, f.W, f.H);
    };
    f.destroy = () => ro.disconnect();
    return f;
  }

  /** Bucle de animación; draw(t, dt) se llama en cada cuadro. Devuelve stop(). */
  function loop(draw) {
    let id = 0, t0 = performance.now(), last = t0, alive = true;
    const step = (now) => {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw((now - t0) / 1000, dt);
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => { alive = false; cancelAnimationFrame(id); };
  }

  function slider(controls, { label, min, max, step, value, fmt, onInput }) {
    const lab = document.createElement("label");
    const out = document.createElement("b");
    const inp = document.createElement("input");
    inp.type = "range"; inp.min = min; inp.max = max; inp.step = step; inp.value = value;
    const show = () => { out.textContent = fmt ? fmt(+inp.value) : (+inp.value).toString(); };
    inp.addEventListener("input", () => { show(); onInput && onInput(+inp.value); });
    lab.innerHTML = `<span>${label}</span>`;
    lab.appendChild(inp); lab.appendChild(out);
    controls.appendChild(lab);
    show();
    return inp;
  }

  function seg(controls, items, value, onChange) {
    const wrap = document.createElement("div");
    wrap.className = "seg";
    items.forEach(([val, text]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = text;
      if (val === value) b.classList.add("on");
      b.addEventListener("click", () => {
        wrap.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        onChange(val);
      });
      wrap.appendChild(b);
    });
    controls.appendChild(wrap);
    return wrap;
  }

  function button(controls, text, onClick) {
    const wrap = document.createElement("div");
    wrap.className = "seg";
    const b = document.createElement("button");
    b.type = "button"; b.textContent = text;
    b.addEventListener("click", onClick);
    wrap.appendChild(b);
    controls.appendChild(wrap);
    return b;
  }

  function readout(controls) {
    const s = document.createElement("span");
    s.className = "readout";
    controls.appendChild(s);
    return s;
  }

  /** Sistema de coordenadas dentro de un rectángulo del canvas. */
  class Plot {
    constructor(ctx, rect, dom) {
      this.ctx = ctx;
      this.r = rect;
      this.d = dom;
    }
    X(x) { const { x: rx, w } = this.r; return rx + ((x - this.d.xmin) / (this.d.xmax - this.d.xmin)) * w; }
    Y(y) { const { y: ry, h } = this.r; return ry + h - ((y - this.d.ymin) / (this.d.ymax - this.d.ymin)) * h; }
    clip(fn) {
      const c = this.ctx; c.save();
      c.beginPath(); c.rect(this.r.x, this.r.y, this.r.w, this.r.h); c.clip();
      fn(); c.restore();
    }
    grid(dx, dy) {
      const c = this.ctx; c.save(); c.strokeStyle = C.grid; c.lineWidth = 1;
      if (dx) for (let x = Math.ceil(this.d.xmin / dx) * dx; x <= this.d.xmax + 1e-9; x += dx) {
        c.beginPath(); c.moveTo(this.X(x), this.r.y); c.lineTo(this.X(x), this.r.y + this.r.h); c.stroke();
      }
      if (dy) for (let y = Math.ceil(this.d.ymin / dy) * dy; y <= this.d.ymax + 1e-9; y += dy) {
        c.beginPath(); c.moveTo(this.r.x, this.Y(y)); c.lineTo(this.r.x + this.r.w, this.Y(y)); c.stroke();
      }
      c.restore();
    }
    axes(o = {}) {
      const c = this.ctx; c.save();
      c.strokeStyle = C.axis; c.fillStyle = C.axis; c.lineWidth = 1.5;
      const x0 = o.x0 !== undefined ? o.x0 : clamp(0, this.d.xmin, this.d.xmax);
      const y0 = o.y0 !== undefined ? o.y0 : clamp(0, this.d.ymin, this.d.ymax);
      const ax = this.X(x0), ay = this.Y(y0);
      const L = this.r.x, R = this.r.x + this.r.w, T = this.r.y, B = this.r.y + this.r.h;
      c.beginPath(); c.moveTo(L, ay); c.lineTo(R, ay); c.stroke();
      c.beginPath(); c.moveTo(R + 7, ay); c.lineTo(R - 2, ay - 4); c.lineTo(R - 2, ay + 4); c.fill();
      if (!o.noY) {
        c.beginPath(); c.moveTo(ax, B); c.lineTo(ax, T); c.stroke();
        c.beginPath(); c.moveTo(ax, T - 7); c.lineTo(ax - 4, T + 2); c.lineTo(ax + 4, T + 2); c.fill();
      }
      c.font = `13px ${SANS}`; c.fillStyle = C.muted;
      (o.xticks || []).forEach((t) => {
        const [v, lab] = Array.isArray(t) ? t : [t, String(t)];
        const px = this.X(v);
        c.beginPath(); c.moveTo(px, ay - 3); c.lineTo(px, ay + 3); c.strokeStyle = C.axis; c.stroke();
        c.textAlign = "center"; c.textBaseline = "top"; c.fillText(lab, px, ay + 6);
      });
      (o.yticks || []).forEach((t) => {
        const [v, lab] = Array.isArray(t) ? t : [t, String(t)];
        const py = this.Y(v);
        c.beginPath(); c.moveTo(ax - 3, py); c.lineTo(ax + 3, py); c.strokeStyle = C.axis; c.stroke();
        c.textAlign = "right"; c.textBaseline = "middle"; c.fillText(lab, ax - 7, py);
      });
      c.font = `italic 17px ${SERIF}`; c.fillStyle = C.text;
      if (o.xlabel) { c.textAlign = "right"; c.textBaseline = "bottom"; c.fillText(o.xlabel, R + 4, ay - 8); }
      if (o.ylabel && !o.noY) { c.textAlign = "left"; c.textBaseline = "top"; c.fillText(o.ylabel, ax + 9, T - 4); }
      c.restore();
    }
    curve(f, o = {}) {
      const c = this.ctx;
      const a = o.from !== undefined ? o.from : this.d.xmin;
      const b = o.to !== undefined ? o.to : this.d.xmax;
      const n = o.n || 400;
      this.clip(() => {
        c.save();
        c.strokeStyle = o.color || C.blue; c.lineWidth = o.width || 3;
        c.lineJoin = "round"; c.lineCap = "round";
        if (o.dash) c.setLineDash(o.dash);
        if (o.alpha !== undefined) c.globalAlpha = o.alpha;
        c.beginPath();
        let pen = false;
        for (let i = 0; i <= n; i++) {
          const x = a + ((b - a) * i) / n;
          const y = f(x);
          if (!isFinite(y) || (o.mask && !o.mask(x, y))) { pen = false; continue; }
          const px = this.X(x), py = this.Y(y);
          if (!pen) { c.moveTo(px, py); pen = true; } else c.lineTo(px, py);
        }
        c.stroke();
        c.restore();
      });
    }
    poly(pts, o = {}) {
      const c = this.ctx;
      this.clip(() => {
        c.save();
        c.beginPath();
        pts.forEach(([x, y], i) => (i ? c.lineTo(this.X(x), this.Y(y)) : c.moveTo(this.X(x), this.Y(y))));
        if (o.close) c.closePath();
        if (o.fill) { c.fillStyle = o.fill; c.fill(); }
        if (o.color) {
          c.strokeStyle = o.color; c.lineWidth = o.width || 3; c.lineJoin = "round";
          if (o.dash) c.setLineDash(o.dash);
          c.stroke();
        }
        c.restore();
      });
    }
    fillBetween(f, g, o = {}) {
      const a = o.from !== undefined ? o.from : this.d.xmin;
      const b = o.to !== undefined ? o.to : this.d.xmax;
      const n = o.n || 300;
      const top = [], bot = [];
      for (let i = 0; i <= n; i++) {
        const x = a + ((b - a) * i) / n;
        top.push([x, f(x)]); bot.push([x, g(x)]);
      }
      this.poly(top.concat(bot.reverse()), { fill: o.fill || rgba(C.blue, 0.25), close: true });
    }
    vband(x0, x1, color) {
      const c = this.ctx;
      this.clip(() => {
        c.fillStyle = color;
        c.fillRect(this.X(x0), this.r.y, this.X(x1) - this.X(x0), this.r.h);
      });
    }
    hband(y0, y1, color) {
      const c = this.ctx;
      this.clip(() => {
        c.fillStyle = color;
        c.fillRect(this.r.x, this.Y(y1), this.r.w, this.Y(y0) - this.Y(y1));
      });
    }
    hline(y, o = {}) {
      const c = this.ctx; c.save();
      c.strokeStyle = o.color || C.muted; c.lineWidth = o.width || 1.5;
      if (o.dash !== null) c.setLineDash(o.dash || [6, 5]);
      c.beginPath(); c.moveTo(this.X(o.from !== undefined ? o.from : this.d.xmin), this.Y(y));
      c.lineTo(this.X(o.to !== undefined ? o.to : this.d.xmax), this.Y(y)); c.stroke(); c.restore();
    }
    vline(x, o = {}) {
      const c = this.ctx; c.save();
      c.strokeStyle = o.color || C.muted; c.lineWidth = o.width || 1.5;
      if (o.dash !== null) c.setLineDash(o.dash || [6, 5]);
      c.beginPath(); c.moveTo(this.X(x), this.Y(o.from !== undefined ? o.from : this.d.ymin));
      c.lineTo(this.X(x), this.Y(o.to !== undefined ? o.to : this.d.ymax)); c.stroke(); c.restore();
    }
    dot(x, y, r = 6, color = C.yellow) {
      const c = this.ctx; c.save();
      c.fillStyle = color; c.shadowColor = color; c.shadowBlur = 12;
      c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, Math.PI * 2); c.fill(); c.restore();
    }
    text(s, x, y, o = {}) {
      text(this.ctx, s, this.X(x) + (o.dx || 0), this.Y(y) + (o.dy || 0), o);
    }
  }

  function text(ctx, s, px, py, o = {}) {
    ctx.save();
    ctx.fillStyle = o.color || C.text;
    const size = o.size || 16;
    ctx.font = o.sans ? `${o.bold ? "700 " : ""}${size}px ${SANS}` : `${o.italic === false ? "" : "italic "}${size}px ${SERIF}`;
    ctx.textAlign = o.align || "left";
    ctx.textBaseline = o.base || "middle";
    ctx.fillText(s, px, py);
    ctx.restore();
  }

  function arrow(ctx, x1, y1, x2, y2, color, width = 2.5, head = 9) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(a) * head * 0.7, y2 - Math.sin(a) * head * 0.7); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(a - 0.42), y2 - head * Math.sin(a - 0.42));
    ctx.lineTo(x2 - head * Math.cos(a + 0.42), y2 - head * Math.sin(a + 0.42));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /** Registra una visualización: build(frame) devuelve opcionalmente una función de limpieza. */
  function define(name, opts, build) {
    registry[name] = (host) => {
      const f = frame(host, opts);
      const stop = build(f) || (() => {});
      const clean = () => { stop(); f.destroy(); };
      active.add(clean);
      return clean;
    };
  }

  const registry = {};

  window.VIZ = {
    C, SERIF, SANS, registry, define, frame, loop, slider, seg, button, readout,
    Plot, text, arrow, clamp, lerp, smooth, rgba, cleanupAll,
  };
})();
