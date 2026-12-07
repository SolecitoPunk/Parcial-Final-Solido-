/* Visualizaciones: dia/paramagnetismo, ferromagnetismo, antiferro y ferrimagnetismo */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text, arrow } = VIZ;

  const coth = (x) => (Math.abs(x) < 1e-6 ? 1e6 : 1 / Math.tanh(x));
  const brillouin = (J, x) => {
    if (Math.abs(x) < 1e-6) return ((J + 1) / (3 * J)) * x;
    const a = (2 * J + 1) / (2 * J);
    return a * coth(a * x) - (1 / (2 * J)) * coth(x / (2 * J));
  };
  const langevin = (x) => (Math.abs(x) < 1e-4 ? x / 3 : coth(x) - 1 / x);

  // ---------- Función de Brillouin ----------
  define("brillouin", {
    caption:
      "<i>M</i>/<i>M<sub>s</sub></i> = <i>B<sub>J</sub></i>(<i>x</i>) con <i>x</i> = <i>g J μ<sub>B</sub> B</i>/<i>k<sub>B</sub>T</i>. Para <i>J</i> = ½ es tanh <i>x</i>; para <i>J</i> → ∞ tiende a la función de Langevin (clásica). " +
      "La pendiente inicial (<i>J</i>+1)/3<i>J</i> da la ley de Curie; para <i>x</i> grande todo satura.",
  }, (F) => {
    let J = 3.5;
    const Js = [0.5, 1, 1.5, 2, 2.5, 3.5, 7, 100];
    slider(F.controls, { label: "J", min: 0, max: Js.length - 1, step: 1, value: 5, fmt: (i) => (Js[i] >= 100 ? "∞ (Langevin)" : Js[i] === 0.5 ? "1/2" : Js[i] % 1 ? `${Js[i] * 2}/2` : String(Js[i])), onInput: (i) => (J = Js[i]) });
    let xs = 2;
    slider(F.controls, { label: "x = gJμB·B/kT", min: 0, max: 8, step: 0.05, value: xs, fmt: (v) => v.toFixed(2), onInput: (v) => (xs = v) });
    const out = VIZ.readout(F.controls);
    return loop(() => {
      F.clear();
      const p = new Plot(F.ctx, { x: 56, y: 26, w: F.W - 90, h: F.H - 62 }, { xmin: 0, xmax: 8, ymin: 0, ymax: 1.1 });
      p.grid(1, 0.25);
      p.axes({ xlabel: "x", ylabel: "M/Ms", xticks: [2, 4, 6, 8], yticks: [[0.5, "0,5"], [1, "1"]] });
      p.hline(1, { color: C.muted });
      [0.5, 1.5, 3.5].forEach((j) => p.curve((x) => brillouin(j, x), { color: C.muted, width: 1, alpha: 0.6 }));
      p.curve((x) => langevin(x), { color: C.purple, width: 1.5, dash: [5, 4] });
      const f = J >= 100 ? langevin : (x) => brillouin(J, x);
      const slope = J >= 100 ? 1 / 3 : (J + 1) / (3 * J);
      p.curve((x) => slope * x, { color: C.yellow, width: 1.5, dash: [4, 4], to: 1 / slope });
      p.curve(f, { color: C.blue, width: 3.2 });
      p.dot(xs, f(xs), 6, C.yellow);
      p.text("Curie (lineal)", 0.25, Math.min(1.02, slope * 2.4), { color: C.yellow, size: 13, sans: true });
      p.text("Langevin", 6.2, langevin(6.2) - 0.07, { color: C.purple, size: 13, sans: true });
      out.textContent = `M/Ms = ${f(xs).toFixed(3)} · pendiente inicial (J+1)/3J = ${slope.toFixed(3)}`;
    });
  });

  // ---------- Precesión de Larmor y Lenz atómico ----------
  define("larmor", {
    caption:
      "Al encender <b>B</b>, el momento angular <b>L</b> precesa alrededor del campo con ω<sub>L</sub> = eB/2m. Esa precesión es una corriente extra cuyo momento " +
      "Δ<b>m</b> (rojo) apunta <b>contra</b> B sin importar el sentido de giro de la órbita: por eso todo átomo es diamagnético.",
  }, (F) => {
    let B = 1;
    slider(F.controls, { label: "B", min: 0.2, max: 2, step: 0.05, value: B, fmt: (v) => v.toFixed(2), onInput: (v) => (B = v) });
    let phi = 0;
    return loop((t, dt) => {
      F.clear();
      phi += dt * 1.4 * B;
      const cx = F.W * 0.5, cy = F.H * 0.62, R = Math.min(F.W, F.H) * 0.32;
      const tilt = 0.55; // ángulo de L respecto a B
      // eje y campo B
      for (let i = -3; i <= 3; i++) {
        const x = cx + i * 46;
        arrow(F.ctx, x, F.H - 10, x, 26, rgba(C.blue, 0.25), 1.5, 8);
      }
      text(F.ctx, "B", cx + 3 * 46 + 16, 36, { color: C.blue, size: 22 });
      // cono de precesión (elipse)
      const hz = R * Math.cos(tilt), rr = R * Math.sin(tilt);
      F.ctx.save(); F.ctx.strokeStyle = rgba(C.yellow, 0.35); F.ctx.setLineDash([4, 5]); F.ctx.lineWidth = 1.5;
      F.ctx.beginPath(); F.ctx.ellipse(cx, cy - hz, rr, rr * 0.3, 0, 0, Math.PI * 2); F.ctx.stroke(); F.ctx.restore();
      const tipx = cx + rr * Math.cos(phi), tipy = cy - hz + rr * 0.3 * Math.sin(phi);
      arrow(F.ctx, cx, cy, tipx, tipy, C.yellow, 3.5, 13);
      text(F.ctx, "L", tipx + 10, tipy - 10, { color: C.yellow, size: 22 });
      // órbita electrónica (perpendicular a L, proyectada)
      F.ctx.save(); F.ctx.strokeStyle = rgba(C.green, 0.6); F.ctx.lineWidth = 1.5;
      F.ctx.beginPath(); F.ctx.ellipse(cx, cy, R * 0.55, R * 0.16, Math.atan2(tipx - cx, -(tipy - cy)) * 0.6, 0, Math.PI * 2); F.ctx.stroke(); F.ctx.restore();
      const ea = t * 5;
      const ex = cx + R * 0.55 * Math.cos(ea), ey = cy + R * 0.16 * Math.sin(ea);
      F.ctx.save(); F.ctx.fillStyle = C.green; F.ctx.shadowColor = C.green; F.ctx.shadowBlur = 10;
      F.ctx.beginPath(); F.ctx.arc(ex, ey, 5, 0, Math.PI * 2); F.ctx.fill(); F.ctx.restore();
      // núcleo
      F.ctx.fillStyle = C.red; F.ctx.beginPath(); F.ctx.arc(cx, cy, 7, 0, Math.PI * 2); F.ctx.fill();
      // momento inducido
      const dm = 26 + 22 * B;
      arrow(F.ctx, cx - R * 1.05, cy - 10, cx - R * 1.05, cy - 10 + dm, C.red, 4, 13);
      text(F.ctx, "Δm ∝ −B", cx - R * 1.05 - 8, cy - 26, { color: C.red, size: 18, align: "center" });
      text(F.ctx, `ω_L = eB/2m ∝ ${B.toFixed(2)}`, 20, 22, { color: C.muted, size: 14, sans: true });
    });
  });

  // ---------- Campo medio: m = tanh(m/t) ----------
  define("meanField", {
    caption:
      "Solución gráfica de la ecuación autoconsistente de Weiss para <i>S</i> = ½: <i>m</i> = tanh(<i>m</i>/<i>t</i>) con <i>t</i> = <i>T</i>/<i>T<sub>c</sub></i>. " +
      "Para <i>t</i> > 1 la única intersección es <i>m</i> = 0. En <i>t</i> = 1 la recta es tangente y para <i>t</i> < 1 aparecen dos soluciones ±<i>m</i> (dos dominios).",
  }, (F) => {
    let tt = 0.8;
    slider(F.controls, { label: "t = T/Tc", min: 0.05, max: 1.6, step: 0.01, value: tt, fmt: (v) => v.toFixed(2), onInput: (v) => (tt = v) });
    const out = VIZ.readout(F.controls);
    const solve = (t) => { let m = 1; for (let i = 0; i < 400; i++) m = Math.tanh(m / t); return m < 1e-4 ? 0 : m; };
    return loop(() => {
      F.clear();
      const W = F.W, H = F.H;
      const p = new Plot(F.ctx, { x: 46, y: 24, w: W * 0.55 - 60, h: H - 58 }, { xmin: -1.3, xmax: 1.3, ymin: -1.2, ymax: 1.2 });
      p.axes({ xlabel: "m", ylabel: "", xticks: [[-1, "−1"], [1, "1"]], yticks: [[-1, "−1"], [1, "1"]] });
      p.curve((m) => Math.tanh(m / tt), { color: C.gold, width: 3 });
      p.curve((m) => m, { color: C.text, width: 1.8 });
      const ms = solve(tt);
      p.dot(0, 0, 5, ms ? C.muted : C.yellow);
      if (ms) { p.dot(ms, ms, 7, C.yellow); p.dot(-ms, -ms, 7, C.yellow); }
      p.text("tanh(m/t)", 0.45, 1.08, { color: C.gold, size: 15 });
      const q = new Plot(F.ctx, { x: W * 0.6 + 20, y: 24, w: W * 0.4 - 50, h: H - 58 }, { xmin: 0, xmax: 1.6, ymin: 0, ymax: 1.1 });
      q.axes({ xlabel: "T/Tc", ylabel: "Ms(T)/Ms(0)", xticks: [[1, "1"]], yticks: [[1, "1"]] });
      q.curve((t) => solve(t), { color: C.gold, from: 0.02, to: 1.6, n: 160 });
      q.vline(1, { color: C.muted });
      q.dot(tt, ms, 6, C.yellow);
      out.textContent = ms ? `t = ${tt.toFixed(2)} < 1 → m = ±${ms.toFixed(3)} (orden espontáneo)` : `t = ${tt.toFixed(2)} ≥ 1 → m = 0 (paramagneto)`;
    });
  });

  // ---------- Ising 2D por Monte Carlo (Metropolis) ----------
  define("ising", {
    tall: true,
    caption:
      "Modelo de Ising 2D, <i>H</i> = −<i>J</i> Σ <i>s<sub>i</sub>s<sub>j</sub></i>, simulado con Metropolis (temperatura en unidades de <i>J</i>/<i>k<sub>B</sub></i>). " +
      "La solución exacta de Onsager da <i>T<sub>c</sub></i> ≈ 2,27; el campo medio predice 4. Por debajo de <i>T<sub>c</sub></i> crecen dominios y |<i>m</i>| se aleja de 0.",
  }, (F) => {
    const N = 90;
    let T = 2.0;
    const s = new Int8Array(N * N);
    const randomize = () => { for (let i = 0; i < s.length; i++) s[i] = Math.random() < 0.5 ? 1 : -1; };
    const allUp = () => s.fill(1);
    randomize();
    slider(F.controls, { label: "T (J/kB)", min: 0.5, max: 5, step: 0.05, value: T, fmt: (v) => v.toFixed(2), onInput: (v) => (T = v) });
    VIZ.button(F.controls, "desordenar", randomize);
    VIZ.button(F.controls, "todo ↑", allUp);
    const out = VIZ.readout(F.controls);
    const off = document.createElement("canvas"); off.width = N; off.height = N;
    const octx = off.getContext("2d");
    const img = octx.createImageData(N, N);
    const hist = [];
    return loop(() => {
      const w4 = Math.exp(-4 / T), w8 = Math.exp(-8 / T);
      for (let k = 0; k < N * N * 2; k++) {
        const i = (Math.random() * N) | 0, j = (Math.random() * N) | 0;
        const idx = i * N + j;
        const nb = s[((i + 1) % N) * N + j] + s[((i - 1 + N) % N) * N + j] + s[i * N + ((j + 1) % N)] + s[i * N + ((j - 1 + N) % N)];
        const dE = 2 * s[idx] * nb;
        if (dE <= 0 || (dE === 4 && Math.random() < w4) || (dE === 8 && Math.random() < w8)) s[idx] = -s[idx];
      }
      let M = 0;
      for (let i = 0; i < s.length; i++) {
        M += s[i];
        const up = s[i] > 0;
        img.data[4 * i] = up ? 225 : 52; img.data[4 * i + 1] = up ? 140 : 70; img.data[4 * i + 2] = up ? 70 : 112; img.data[4 * i + 3] = 255;
      }
      octx.putImageData(img, 0, 0);
      F.clear();
      const side = Math.min(F.H - 20, F.W * 0.55);
      F.ctx.imageSmoothingEnabled = false;
      F.ctx.drawImage(off, 10, 10, side, side);
      const m = M / (N * N);
      hist.push(Math.abs(m)); if (hist.length > 400) hist.shift();
      const p = new Plot(F.ctx, { x: side + 60, y: 30, w: F.W - side - 90, h: F.H - 70 }, { xmin: 0, xmax: 400, ymin: 0, ymax: 1 });
      p.axes({ xlabel: "pasos", ylabel: "|m|", yticks: [[0.5, "0,5"], [1, "1"]], xticks: [] });
      p.poly(hist.map((v, i) => [i, v]), { color: C.gold, width: 2 });
      const tag = T < 2.269 ? "T < Tc (Onsager): fase ordenada" : "T > Tc: fase desordenada";
      out.textContent = `m = ${m.toFixed(3)} · ${tag}`;
    });
  });

  // ---------- Susceptibilidad de para/ferro/antiferro/ferri ----------
  define("chiCurves", {
    tall: true,
    caption:
      "Arriba: cadena de espines del orden elegido. Abajo: 1/χ o χ frente a <i>T</i> (temperatura de orden = 1). Para: recta por el origen. Ferro: corta en +<i>T<sub>c</sub></i>. " +
      "Antiferro: corta en −θ y χ tiene una cúspide en <i>T<sub>N</sub></i> (bajo <i>T<sub>N</sub></i>: χ<sub>⊥</sub> constante y χ<sub>∥</sub> → 0). Ferri: hipérbola de Néel.",
  }, (F) => {
    let type = "anti", mode = "inv";
    seg(F.controls, [["para", "Para"], ["ferro", "Ferro"], ["anti", "Antiferro"], ["ferri", "Ferri"]], type, (v) => (type = v));
    seg(F.controls, [["inv", "1/χ"], ["chi", "χ"]], mode, (v) => (mode = v));
    const theta = 1.6;
    const inv = {
      para: (T) => T,
      ferro: (T) => (T > 1 ? T - 1 : NaN),
      anti: (T) => (T > 1 ? (T + theta) / 2 : NaN),
      ferri: (T) => (T > 1 ? (T * T - 1) / (1.5 * T - Math.SQRT2) : NaN),
    };
    const chiTN = 2 / (1 + theta);
    const chiPar = (T) => (T < 1 ? chiTN * Math.pow(T, 1.6) : NaN);
    const chiPerp = (T) => (T < 1 ? chiTN : NaN);
    const colors = { para: C.blue, ferro: C.gold, anti: C.green, ferri: C.pink };

    return loop((t) => {
      F.clear();
      const W = F.W, H = F.H;
      // cadena de espines
      const n = 12, y0 = 52, dx = (W - 80) / (n - 1);
      for (let i = 0; i < n; i++) {
        const x = 40 + i * dx;
        let ang = -Math.PI / 2, len = 30, col = colors[type];
        if (type === "para") ang = -Math.PI / 2 + 1.3 * Math.sin(t * 1.7 + i * 2.1) + 0.8 * Math.sin(t * 0.9 + i * 1.3);
        if (type === "anti" && i % 2) ang = Math.PI / 2;
        if (type === "ferri" && i % 2) { ang = Math.PI / 2; len = 16; col = C.purple; }
        const ex = x + Math.cos(ang) * len, ey = y0 + Math.sin(ang) * len;
        F.ctx.fillStyle = "#2a3442"; F.ctx.beginPath(); F.ctx.arc(x, y0, 5, 0, Math.PI * 2); F.ctx.fill();
        arrow(F.ctx, x - (ex - x) * 0.5, y0 - (ey - y0) * 0.5, x + (ex - x) * 0.5, y0 + (ey - y0) * 0.5, col, 3, 10);
      }
      const p = new Plot(F.ctx, { x: 60, y: 110, w: W - 100, h: H - 150 }, mode === "inv" ? { xmin: -2, xmax: 3, ymin: 0, ymax: 3 } : { xmin: 0, xmax: 3, ymin: 0, ymax: 2.2 });
      p.axes({ xlabel: "T", ylabel: mode === "inv" ? "1/χ" : "χ", xticks: mode === "inv" ? [[-theta, "−θ"], [1, "T*"]] : [[1, "T*"]], yticks: [] });
      p.vline(1, { color: C.muted, from: 0 });
      const keys = ["para", "ferro", "anti", "ferri"];
      keys.forEach((k) => {
        const on = k === type;
        const o = { color: colors[k], width: on ? 3.4 : 1.2, alpha: on ? 1 : 0.35 };
        if (mode === "inv") {
          p.curve(inv[k], { ...o, from: 0, n: 500 });
          if (on && k === "anti") p.curve((T) => (T + theta) / 2, { color: colors[k], width: 1.4, dash: [4, 5], from: -theta, to: 1 });
          if (on && k === "ferro") p.curve((T) => T - 1, { color: colors[k], width: 1.4, dash: [4, 5], from: 1, to: 1 });
          if (on && k === "ferri") p.curve((T) => T / 1.5 + 0.63, { color: colors[k], width: 1.2, dash: [4, 5], from: -0.95, to: 3 });
        } else {
          p.curve((T) => 1 / inv[k](T), { ...o, from: 0.02, n: 500 });
          if (k === "anti") { p.curve(chiPar, { ...o, from: 0, to: 1 }); p.curve(chiPerp, { ...o, dash: [5, 4], from: 0, to: 1 }); }
        }
      });
      if (mode === "chi" && type === "anti") { p.text("χ⊥", 0.3, chiTN + 0.1, { color: C.green, size: 15 }); p.text("χ∥", 0.55, chiPar(0.55) + 0.12, { color: C.green, size: 15 }); }
      if (mode === "inv" && type === "ferri") p.text("asíntota: parece antiferro", 1.2, 2.75, { color: C.pink, size: 13, sans: true });
    });
  });

  // ---------- Granate de gadolinio: temperatura de compensación ----------
  define("compensation", {
    caption:
      "GdIG (Gd<sub>3</sub>Fe<sub>5</sub>O<sub>12</sub>): la subred de Gd (7 μ<sub>B</sub> × 3 = 21 μ<sub>B</sub>) se opone al hierro neto (5 μ<sub>B</sub>) y está débilmente acoplada, así que se desordena antes al calentar. " +
      "En <i>T</i><sub>comp</sub> ≈ 290 K las dos subredes se cancelan y la magnetización neta cambia de signo (curvas ilustrativas).",
  }, (F) => {
    const Tc = 564;
    const fe = (T) => (T < Tc ? 5 * Math.sqrt(1 - (T / Tc) ** 2) : 0);
    const gd = (T) => (T < Tc ? (21 * Math.sqrt(1 - (T / Tc) ** 2)) / (1 + (T / 162) ** 2) : 0);
    const out = VIZ.readout(F.controls);
    return loop((t) => {
      F.clear();
      const T = (Math.sin(t * 0.45 - Math.PI / 2) * 0.5 + 0.5) * 600;
      const p = new Plot(F.ctx, { x: 60, y: 24, w: F.W * 0.7 - 70, h: F.H - 58 }, { xmin: 0, xmax: 620, ymin: -6, ymax: 22 });
      p.axes({ xlabel: "T (K)", ylabel: "M (μB/fórmula)", xticks: [200, 290, 400, 564], yticks: [[-5, "−5"], [5, "5"], [16, "16"]] });
      p.curve(gd, { color: C.purple, width: 2 });
      p.curve((x) => -fe(x), { color: C.blue, width: 2 });
      p.curve((x) => gd(x) - fe(x), { color: C.yellow, width: 3.2 });
      p.vline(290, { color: C.red });
      p.text("Gd (débil)", 30, 19.5, { color: C.purple, size: 14, sans: true });
      p.text("Fe neto", 30, -3.6, { color: C.blue, size: 14, sans: true });
      p.text("neta", 120, 11, { color: C.yellow, size: 14, sans: true });
      p.vline(T, { color: C.yellow, dash: [2, 3], width: 1 });
      p.dot(T, gd(T) - fe(T), 6, C.yellow);
      // flechas de subred
      const bx = F.W * 0.78, by = F.H * 0.5, sc = 5.2;
      arrow(F.ctx, bx, by, bx, by - gd(T) * sc, C.purple, 5, 14);
      arrow(F.ctx, bx + 40, by, bx + 40, by + fe(T) * sc, C.blue, 5, 14);
      const net = gd(T) - fe(T);
      arrow(F.ctx, bx + 90, by, bx + 90, by - net * sc, C.yellow, 5, 14);
      text(F.ctx, "Gd", bx, by + 16, { align: "center", size: 13, sans: true, color: C.purple });
      text(F.ctx, "Fe", bx + 40, by - 16, { align: "center", size: 13, sans: true, color: C.blue });
      text(F.ctx, "neta", bx + 90, by + (net > 0 ? 16 : -16), { align: "center", size: 13, sans: true, color: C.yellow });
      out.textContent = `T = ${T.toFixed(0)} K · M_neta = ${net.toFixed(2)} μB`;
    });
  });
})();
