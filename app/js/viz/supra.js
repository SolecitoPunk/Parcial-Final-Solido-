/* Visualizaciones: superconductividad */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text, arrow } = VIZ;

  // ---------- Efecto Meissner vs conductor perfecto ----------
  define("meissner", {
    caption:
      "Muestra en un campo débil, que luego se enfría bajo <i>T<sub>c</sub></i>. Un <b>superconductor</b> expulsa activamente el flujo (<b>B</b> = 0 dentro). " +
      "Un <b>conductor perfecto</b> (ρ = 0 solamente) solo exige ∂<b>B</b>/∂<i>t</i> = 0: si se enfría con el campo puesto, atrapa el flujo que ya tenía.",
  }, (F) => {
    let mode = "sc";
    let s = 0, goal = 1;
    seg(F.controls, [["sc", "Superconductor"], ["pc", "Conductor perfecto"]], mode, (v) => { mode = v; s = 0; });
    VIZ.button(F.controls, "repetir enfriamiento", () => (s = 0));
    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H, ctx = F.ctx;
      s = Math.min(1, s + dt * 0.45);
      const expel = mode === "sc" ? VIZ.smooth(s) : 0;
      const R = 1;
      const sx = Math.min(W / 7, H / 4.2), cx = W / 2, cy = H / 2;
      const P = (x, y) => [cx + x * sx, cy - y * sx];
      const solveY = (x, c) => {
        // y(1 − e R²/(x²+y²)) = c, buscar y > 0
        let lo = expel > 0.999 && Math.abs(x) < R ? Math.sqrt(R * R - x * x) + 1e-4 : 1e-4, hi = 8;
        const g = (y) => y * (1 - (expel * R * R) / (x * x + y * y)) - c;
        if (g(lo) > 0) return lo;
        for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; g(m) > 0 ? (hi = m) : (lo = m); }
        return (lo + hi) / 2;
      };
      for (let k = 1; k <= 7; k++) {
        const c = k * 0.27;
        [1, -1].forEach((sg) => {
          ctx.strokeStyle = C.blue; ctx.lineWidth = 2; ctx.beginPath();
          for (let i = 0; i <= 160; i++) {
            const x = -3.6 + (7.2 * i) / 160;
            const y = sg * solveY(x, c);
            const [px, py] = P(x, y);
            i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
          }
          ctx.stroke();
          const [ax, ay] = P(-2.8, sg * solveY(-2.8, c));
          arrow(ctx, ax - 8, ay, ax + 4, ay, C.blue, 2, 8);
        });
      }
      // línea central (solo si no hay expulsión total)
      if (expel < 0.98) {
        ctx.strokeStyle = rgba(C.blue, 1 - expel); ctx.beginPath();
        const [a1, b1] = P(-3.6, 0), [a2, b2] = P(3.6, 0); ctx.moveTo(a1, b1); ctx.lineTo(a2, b2); ctx.stroke();
      }
      const [px, py] = P(0, 0);
      const cooled = s > 0.3;
      ctx.save();
      ctx.fillStyle = cooled ? rgba(C.green, 0.22) : rgba(C.muted, 0.15);
      ctx.strokeStyle = cooled ? C.green : C.muted; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px, py, R * sx, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx, cooled ? (mode === "sc" ? "B = 0" : "B atrapado") : "T > Tc", px, py + R * sx + 22, { align: "center", color: cooled ? C.green : C.muted, size: 16, sans: true });
      text(ctx, cooled ? "T < Tc" : "enfriando…", 16, 22, { color: C.yellow, size: 15, sans: true });
    });
  });

  // ---------- Longitud de penetración de London ----------
  define("london", {
    caption:
      "Frontera plana en <i>x</i> = 0. Las ecuaciones de London dan ∇²<b>h</b> = <b>h</b>/λ², así que <i>h</i>(<i>x</i>) = <i>h</i>₀ e<sup>−x/λ</sup>. " +
      "Con λ(<i>T</i>) ≈ λ(0)[1 − (<i>T</i>/<i>T<sub>c</sub></i>)⁴]<sup>−1/2</sup>, el campo penetra más al acercarse a <i>T<sub>c</sub></i>. Amarillo: supercorriente de apantallamiento.",
  }, (F) => {
    let tt = 0.3;
    slider(F.controls, { label: "T/Tc", min: 0, max: 0.97, step: 0.01, value: tt, fmt: (v) => v.toFixed(2), onInput: (v) => (tt = v) });
    const out = VIZ.readout(F.controls);
    const lam0 = 500; // Å
    return loop((t) => {
      F.clear();
      const lam = lam0 / Math.sqrt(1 - tt ** 4);
      const p = new Plot(F.ctx, { x: 50, y: 30, w: F.W - 80, h: F.H - 66 }, { xmin: -800, xmax: 3000, ymin: 0, ymax: 1.25 });
      p.vband(0, 3000, rgba(C.green, 0.07));
      p.axes({ x0: -800, xlabel: "x (Å)", ylabel: "h(x)/h₀", xticks: [[0, "0"], [1000, "1000"], [2000, "2000"]], yticks: [[1, "1"], [1 / Math.E, "1/e"]] });
      p.vline(0, { color: C.green, dash: null });
      p.curve((x) => (x < 0 ? 1 : Math.exp(-x / lam)), { color: C.blue, width: 3.2 });
      p.curve((x) => (x < 0 ? NaN : 0.7 * Math.exp(-x / lam) * (0.85 + 0.15 * Math.sin(t * 4 - x / 120))), { color: C.yellow, width: 2, dash: [5, 4] });
      p.vline(lam, { color: C.yellow, from: 0, to: 1 / Math.E });
      p.hline(1 / Math.E, { color: C.muted, from: 0, to: lam });
      p.text("vacío", -700, 1.15, { color: C.muted, size: 14, sans: true });
      p.text("superconductor", 1600, 1.15, { color: C.green, size: 14, sans: true });
      p.text("λ", lam + 30, 0.12, { color: C.yellow, size: 20 });
      out.textContent = `λ(T) = ${lam.toFixed(0)} Å  (λ(0) = 500 Å)`;
    });
  });

  // ---------- Tipo I vs Tipo II ----------
  define("mhCurve", {
    tall: true,
    caption:
      "−<i>M</i> frente a <i>H</i>. Tipo I (κ < 1/√2): Meissner perfecto hasta <i>H<sub>c</sub></i> y caída abrupta. Tipo II (κ > 1/√2): Meissner hasta <i>H</i><sub>c1</sub>, " +
      "estado mixto con vórtices de Abrikosov (cada uno lleva un cuanto Φ₀ = <i>hc</i>/2<i>e</i>) hasta <i>H</i><sub>c2</sub> = √2 κ <i>H<sub>c</sub></i>.",
  }, (F) => {
    let kappa = 2;
    slider(F.controls, { label: "κ = λ/ξ", min: 0.1, max: 4, step: 0.05, value: kappa, fmt: (v) => v.toFixed(2), onInput: (v) => (kappa = v) });
    const out = VIZ.readout(F.controls);
    return loop((t) => {
      F.clear();
      const W = F.W, H = F.H;
      const Hc = 1;
      const type2 = kappa > Math.SQRT1_2;
      const Hc2 = type2 ? Math.SQRT2 * kappa * Hc : Hc;
      const Hc1 = type2 ? Hc * Math.log(kappa + 1.2) / (Math.SQRT2 * kappa) + 0.1 : Hc;
      const Hmax = Math.max(2.2, Hc2 * 1.15);
      const sweep = (Math.sin(t * 0.5 - Math.PI / 2) * 0.5 + 0.5) * Hmax;
      const M = (h) => {
        if (h <= Hc1) return h;
        if (!type2) return 0;
        if (h >= Hc2) return 0;
        const u = (h - Hc1) / (Hc2 - Hc1);
        return Hc1 * Math.pow(1 - u, 1.6);
      };
      const p = new Plot(F.ctx, { x: 50, y: 26, w: W * 0.6 - 60, h: H - 64 }, { xmin: 0, xmax: Hmax, ymin: 0, ymax: 1.25 });
      p.axes({ xlabel: "H", ylabel: "−M", xticks: type2 ? [[Hc1, "Hc1"], [Hc2, "Hc2"]] : [[Hc, "Hc"]], yticks: [] });
      p.curve(M, { color: type2 ? C.green : C.blue, width: 3.2, n: 600 });
      if (type2) p.vband(Hc1, Hc2, rgba(C.green, 0.07));
      p.dot(sweep, M(sweep), 7, C.yellow);
      // panel de la muestra
      const bx = W * 0.64, by = 36, bw = W * 0.33, bh = H - 80;
      F.ctx.strokeStyle = type2 ? C.green : C.blue; F.ctx.lineWidth = 2; F.ctx.strokeRect(bx, by, bw, bh);
      let state;
      if (sweep < Hc1) state = "Meissner: B = 0";
      else if (!type2 || sweep >= Hc2) state = "normal";
      else state = "mixto: vórtices";
      if (state === "normal") { F.ctx.fillStyle = rgba(C.muted, 0.18); F.ctx.fillRect(bx, by, bw, bh); }
      if (state === "mixto: vórtices") {
        const dens = (sweep - Hc1) / (Hc2 - Hc1);
        const a = Math.max(14, 60 * (1 - dens) + 12);
        for (let row = 0, y = by + a / 2; y < by + bh; y += a * 0.866, row++) {
          for (let x = bx + a / 2 + (row % 2) * a / 2; x < bx + bw; x += a) {
            F.ctx.save(); F.ctx.fillStyle = rgba(C.red, 0.85); F.ctx.shadowColor = C.red; F.ctx.shadowBlur = 8;
            F.ctx.beginPath(); F.ctx.arc(x, y, 3.5, 0, Math.PI * 2); F.ctx.fill(); F.ctx.restore();
            F.ctx.strokeStyle = rgba(C.blue, 0.5); F.ctx.lineWidth = 1;
            F.ctx.beginPath(); F.ctx.arc(x, y, Math.min(8, a * 0.3), t * 3, t * 3 + 4.5); F.ctx.stroke();
          }
        }
      }
      text(F.ctx, state, bx + bw / 2, by + bh + 18, { align: "center", color: C.yellow, size: 14, sans: true });
      out.textContent = type2 ? `Tipo II · Hc1 ≈ ${Hc1.toFixed(2)}, Hc2 = √2κHc = ${Hc2.toFixed(2)}` : "Tipo I · energía superficial S–N positiva (ξ > λ)";
    });
  });

  // ---------- Brecha BCS ----------
  define("bcsGap", {
    caption:
      "Curva universal BCS Δ(<i>T</i>)/Δ(0). Romper un par de Cooper cuesta al menos <i>E<sub>g</sub></i> = 2Δ, con 2Δ(0) = 3,528 <i>k<sub>B</sub>T<sub>c</sub></i>. " +
      "Cerca de <i>T<sub>c</sub></i>, Δ ∝ (1 − <i>T</i>/<i>T<sub>c</sub></i>)<sup>1/2</sup>, como un parámetro de orden de Landau.",
  }, (F) => {
    const out = VIZ.readout(F.controls);
    // aproximación estándar: Δ(T)/Δ(0) ≈ tanh(1.74 sqrt(Tc/T − 1))
    const gap = (t) => (t >= 1 ? 0 : t <= 0.001 ? 1 : Math.tanh(1.74 * Math.sqrt(1 / t - 1)));
    return loop((tm) => {
      F.clear();
      const tt = (Math.sin(tm * 0.5 - Math.PI / 2) * 0.5 + 0.5) * 1.1;
      const p = new Plot(F.ctx, { x: 56, y: 26, w: F.W - 90, h: F.H - 62 }, { xmin: 0, xmax: 1.15, ymin: 0, ymax: 1.15 });
      p.axes({ xlabel: "T/Tc", ylabel: "Δ(T)/Δ(0)", xticks: [[0.5, "0,5"], [1, "1"]], yticks: [[1, "1"]] });
      p.curve(gap, { color: C.blue, width: 3.2, n: 400 });
      p.dot(tt, gap(tt), 7, C.yellow);
      const ratio = 3.528 * gap(tt);
      out.textContent = `T/Tc = ${tt.toFixed(2)} → 2Δ = ${ratio.toFixed(2)} kB·Tc`;
    });
  });

  // ---------- Unión Josephson ----------
  define("josephson", {
    caption:
      "Dos superconductores con fases φ₁ y φ₂ separados por una barrera delgada. Efecto DC: con <i>V</i> = 0 fluye <i>J</i> = <i>J<sub>c</sub></i> sen(φ₁ − φ₂). " +
      "Efecto AC: con <i>V</i> ≠ 0 la diferencia de fase gira a ω = 2<i>eV</i>/ħ y la corriente oscila.",
  }, (F) => {
    let V = 0, dphi0 = 0.9;
    slider(F.controls, { label: "V", min: 0, max: 1, step: 0.01, value: V, fmt: (v) => v.toFixed(2), onInput: (v) => (V = v) });
    slider(F.controls, { label: "φ₁ − φ₂ (V=0)", min: -3.14, max: 3.14, step: 0.01, value: dphi0, fmt: (v) => v.toFixed(2), onInput: (v) => (dphi0 = v) });
    let dphi = dphi0;
    const hist = [];
    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H, ctx = F.ctx;
      if (V === 0) dphi = dphi0; else dphi += dt * 6 * V;
      const J = Math.sin(dphi);
      hist.push(J); if (hist.length > 300) hist.shift();
      const bw = W * 0.2, bh = H * 0.5, y = 30;
      const x1 = 30, x2 = x1 + bw + 26;
      ctx.fillStyle = rgba(C.blue, 0.12); ctx.fillRect(x1, y, bw, bh); ctx.strokeStyle = C.blue; ctx.strokeRect(x1, y, bw, bh);
      ctx.fillStyle = "#222a35"; ctx.fillRect(x1 + bw, y, 26, bh);
      ctx.fillStyle = rgba(C.green, 0.12); ctx.fillRect(x2, y, bw, bh); ctx.strokeStyle = C.green; ctx.strokeRect(x2, y, bw, bh);
      const ph1 = 0.3 + (V ? dphi / 2 : dphi0 / 2), ph2 = 0.3 - (V ? dphi / 2 : dphi0 / 2);
      const dial = (cx, cy, ph, col) => {
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.stroke();
        arrow(ctx, cx, cy, cx + 30 * Math.cos(ph), cy - 30 * Math.sin(ph), C.yellow, 3, 10);
      };
      dial(x1 + bw / 2, y + bh / 2, ph1, C.blue);
      dial(x2 + bw / 2, y + bh / 2, ph2, C.green);
      text(ctx, "φ₁", x1 + bw / 2, y + bh / 2 + 50, { align: "center", color: C.blue, size: 18 });
      text(ctx, "φ₂", x2 + bw / 2, y + bh / 2 + 50, { align: "center", color: C.green, size: 18 });
      const ax = x1 + bw + 13, ay = y + bh / 2;
      arrow(ctx, ax - 22 * J, ay, ax + 22 * J, ay, C.yellow, 4, 10);
      const p = new Plot(ctx, { x: W * 0.55, y: 30, w: W * 0.42, h: H - 70 }, { xmin: 0, xmax: 300, ymin: -1.2, ymax: 1.2 });
      p.axes({ xlabel: "t", ylabel: "J/Jc", xticks: [], yticks: [[1, "1"], [-1, "−1"]] });
      p.poly(hist.map((v, i) => [i, v]), { color: C.yellow, width: 2.5 });
      text(ctx, `J = Jc·sen(Δφ) = ${J.toFixed(2)} Jc`, 30, H - 22, { color: C.yellow, size: 14, sans: true });
      text(ctx, V ? `ω = 2eV/ħ ∝ ${V.toFixed(2)}` : "V = 0: supercorriente continua", W * 0.55, H - 22, { color: C.muted, size: 14, sans: true });
    });
  });
})();
