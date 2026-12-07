/* Visualizaciones: parámetros de orden, Landau y ferroeléctricos */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text, arrow } = VIZ;

  // ---------- Energía libre de Landau ----------
  define("landau", {
    tall: true,
    caption:
      "Continua: <i>f</i> = <i>a</i>φ²/2 + <i>b</i>φ⁴/4 con <i>b</i> > 0. Primer orden: <i>b</i> < 0 y <i>u</i>φ⁶/6 con <i>u</i> > 0. " +
      "Mueve <i>a</i> ∝ (<i>T</i> − <i>T</i>*) y compara: en la continua φ crece desde cero como (<i>T<sub>c</sub></i>−<i>T</i>)<sup>1/2</sup>; en la de primer orden aparece un mínimo lateral y φ salta.",
  }, (F) => {
    let mode = "cont", a = -0.6;
    seg(F.controls, [["cont", "Continua"], ["first", "Primer orden"]], mode, (v) => (mode = v));
    slider(F.controls, { label: "a ∝ T − T*", min: -1, max: 1, step: 0.01, value: a, fmt: (v) => v.toFixed(2), onInput: (v) => (a = v) });
    const out = VIZ.readout(F.controls);
    const b2 = -1, u = 1; // primer orden: b<0
    const f = (ph, A) => (mode === "cont" ? 0.5 * A * ph * ph + 0.25 * ph ** 4 : 0.5 * A * ph * ph + 0.25 * b2 * ph ** 4 + (u / 6) * ph ** 6);
    const a1 = (3 * b2 * b2) / (16 * u); // coexistencia
    const phiEq = (A) => {
      if (mode === "cont") return A < 0 ? Math.sqrt(-A) : 0;
      // mínimo global entre φ=0 y la raíz lateral
      const disc = b2 * b2 - 4 * u * A;
      if (disc < 0) return 0;
      const ph2 = (-b2 + Math.sqrt(disc)) / (2 * u);
      const ph = Math.sqrt(ph2);
      return f(ph, A) < f(0, A) ? ph : 0;
    };
    return loop(() => {
      F.clear();
      const W = F.W, H = F.H;
      const L = new Plot(F.ctx, { x: 40, y: 24, w: W * 0.55 - 50, h: H - 60 }, { xmin: -1.8, xmax: 1.8, ymin: -0.5, ymax: 0.8 });
      L.axes({ xlabel: "φ", ylabel: "f − f₀", xticks: [[-1, "−1"], [1, "1"]], yticks: [] });
      L.curve((x) => f(x, a), { color: C.blue, width: 3.2 });
      const pe = phiEq(a);
      L.dot(pe, f(pe, a), 7, C.yellow);
      if (pe) L.dot(-pe, f(-pe, a), 7, C.yellow);
      const R = new Plot(F.ctx, { x: W * 0.6 + 10, y: 24, w: W * 0.4 - 40, h: H - 60 }, { xmin: -1, xmax: 1, ymin: 0, ymax: 1.6 });
      R.axes({ x0: -1, xlabel: "a", ylabel: "φ_eq", xticks: mode === "first" ? [[a1, "a₁"], [0, "0"]] : [[0, "0"]], yticks: [] });
      R.curve((A) => phiEq(A), { color: C.gold, width: 3, n: 600 });
      R.vline(a, { color: C.yellow, dash: [2, 3], width: 1 });
      R.dot(a, pe, 6, C.yellow);
      if (mode === "first") {
        R.vline(a1, { color: C.red });
        out.textContent = a < a1 ? (pe ? "fase ordenada (mínimo lateral más bajo)" : "") : a < 0.25 ? "φ = 0 es estable pero hay mínimos laterales metaestables" : "solo φ = 0";
        if (Math.abs(a - a1) < 0.02) out.textContent = "coexistencia: tres mínimos con la misma energía → salto de φ y calor latente";
      } else {
        out.textContent = a < 0 ? `T < Tc: φ = ±${pe.toFixed(3)} (simetría rota)` : "T ≥ Tc: único mínimo en φ = 0";
      }
    });
  });

  // ---------- Sombrero mexicano (parámetro de orden complejo) ----------
  define("mexicanHat", {
    tall: true,
    caption:
      "<i>F</i>(ψ) = <i>a</i>|ψ|² + <i>b</i>|ψ|⁴ sobre el plano complejo. Con <i>a</i> > 0 el mínimo es ψ = 0; con <i>a</i> < 0 hay un círculo de mínimos de igual energía. " +
      "La bola (el estado) elige una fase θ: ruptura espontánea de U(1). Moverse por el valle no cuesta energía: ese es el modo de Goldstone.",
  }, (F) => {
    let a = -1;
    slider(F.controls, { label: "a ∝ T − Tc", min: -1.5, max: 1, step: 0.02, value: a, fmt: (v) => v.toFixed(2), onInput: (v) => (a = v) });
    let theta = 0.9, rB = 0.0, vr = 0;
    let roll = false;
    VIZ.button(F.controls, "rodar por el valle (Goldstone)", () => (roll = !roll));
    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H;
      const b = 0.5;
      const Fv = (r) => a * r * r + b * r ** 4;
      const cx = W / 2, cy = H * 0.42, sx = Math.min(W, H * 1.6) * 0.22, sy = sx * 0.38, sz = 70;
      const rot = t * 0.15;
      const proj = (r, th) => {
        const x = r * Math.cos(th + rot), y = r * Math.sin(th + rot);
        return [cx + x * sx, cy + y * sy - Fv(r) * sz + 60];
      };
      const ctx = F.ctx;
      ctx.save(); ctx.lineWidth = 1;
      for (let r = 0.2; r <= 2.0001; r += 0.2) {
        ctx.strokeStyle = rgba(C.blue, 0.35);
        ctx.beginPath();
        for (let k = 0; k <= 80; k++) { const [x, y] = proj(r, (k / 80) * Math.PI * 2); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      for (let k = 0; k < 24; k++) {
        const th = (k / 24) * Math.PI * 2;
        ctx.strokeStyle = rgba(C.blue, 0.25);
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) { const [x, y] = proj((i / 40) * 2, th); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      // círculo de mínimos
      const rmin = a < 0 ? Math.sqrt(-a / (2 * b)) : 0;
      if (rmin > 0) {
        ctx.strokeStyle = C.yellow; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let k = 0; k <= 100; k++) { const [x, y] = proj(rmin, (k / 100) * Math.PI * 2); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      ctx.restore();
      // dinámica de la bola: relajación radial + giro opcional de fase
      const force = -(2 * a * rB + 4 * b * rB ** 3);
      vr += (force * 3 - vr * 2.5) * dt;
      rB = Math.max(0.001, rB + vr * dt);
      if (rmin === 0 && rB < 0.02) rB = 0.001;
      if (roll && rmin > 0) theta += dt * 1.2;
      if (rmin > 0 && rB < 0.01) rB = 0.02; // fluctuación que rompe la simetría
      const [bx, by] = proj(rB, theta);
      ctx.save(); ctx.fillStyle = C.red; ctx.shadowColor = C.red; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(bx, by - 8, 9, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const msg = rmin > 0 ? `T < Tc: |ψ| = ${rmin.toFixed(2)}, fase elegida θ = ${(((theta % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)).toFixed(2)} rad` : "T > Tc: mínimo único en ψ = 0, el estado respeta la simetría";
      text(ctx, msg, 16, H - 18, { color: rmin > 0 ? C.yellow : C.muted, size: 14, sans: true });
    });
  });

  // ---------- Histéresis ferroeléctrica a partir de Landau ----------
  define("hysteresis", {
    tall: true,
    caption:
      "El campo <i>E</i> oscila. La polarización sigue el mínimo <b>local</b> de <i>F</i>(<i>P</i>) = ½<i>a</i>(<i>T</i>−<i>T</i>₀)<i>P</i>² + ¼<i>bP</i>⁴ − <i>EP</i>, así que se queda en el pozo metaestable hasta que este desaparece: eso produce el ciclo con " +
      "polarización remanente <i>P<sub>r</sub></i> y campo coercitivo <i>E<sub>c</sub></i>. Con <i>T</i> > <i>T</i>₀ el ciclo colapsa a una recta (paraeléctrico).",
  }, (F) => {
    let T = -1;
    slider(F.controls, { label: "T − T₀", min: -1.5, max: 1, step: 0.02, value: T, fmt: (v) => v.toFixed(2), onInput: (v) => { T = v; trail.length = 0; } });
    const out = VIZ.readout(F.controls);
    let P = -1;
    const trail = [];
    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H;
      const a = T, b = 1;
      const Emax = 1.0;
      const E = Emax * Math.sin(t * 0.8);
      // relajación hacia el mínimo local
      for (let k = 0; k < 60; k++) P -= 0.02 * (a * P + b * P ** 3 - E);
      trail.push([E, P]); if (trail.length > 520) trail.shift();
      const L = new Plot(F.ctx, { x: 50, y: 24, w: W * 0.5 - 60, h: H - 60 }, { xmin: -1.2, xmax: 1.2, ymin: -1.8, ymax: 1.8 });
      L.axes({ xlabel: "E", ylabel: "P", xticks: [], yticks: [] });
      L.poly(trail, { color: C.blue, width: 2.5 });
      L.dot(E, P, 7, C.yellow);
      if (a < 0) {
        const Pr = Math.sqrt(-a / b), Ec = (2 * Math.pow(-a / 3, 1.5)) / Math.sqrt(b);
        L.dot(0, Pr, 4, C.green); L.dot(0, -Pr, 4, C.green);
        L.text("Pr", 0.05, Pr + 0.18, { color: C.green, size: 15 });
        L.vline(Ec, { color: C.red, from: -0.3, to: 0.3 }); L.vline(-Ec, { color: C.red, from: -0.3, to: 0.3 });
        L.text("Ec", Ec + 0.03, -0.45, { color: C.red, size: 15 });
        out.textContent = `Pr = ${Pr.toFixed(2)}, Ec = ${Ec.toFixed(2)} (unidades reducidas)`;
      } else out.textContent = "T > T₀: respuesta lineal, sin remanencia";
      const R = new Plot(F.ctx, { x: W * 0.55 + 20, y: 24, w: W * 0.45 - 50, h: H - 60 }, { xmin: -1.9, xmax: 1.9, ymin: -1.2, ymax: 1.6 });
      R.axes({ xlabel: "P", ylabel: "F(P)", xticks: [], yticks: [] });
      const Fp = (x) => 0.5 * a * x * x + 0.25 * b * x ** 4 - E * x;
      R.curve(Fp, { color: C.gold, width: 3 });
      R.dot(P, Fp(P), 8, C.yellow);
      text(F.ctx, `E = ${E.toFixed(2)}`, W * 0.55 + 30, H - 18, { color: C.muted, size: 13, sans: true });
    });
  });

  // ---------- Perovskita BaTiO3 ----------
  define("perovskite", {
    caption:
      "Proyección de la celda de BaTiO<sub>3</sub>. Ba<sup>2+</sup> (verde) en los vértices, O<sup>2−</sup> (rojo) en las caras, Ti<sup>4+</sup> (azul) en el centro. " +
      "Sobre <i>T<sub>c</sub></i> ≈ 120 °C el Ti vibra alrededor del centro (cúbica, <i>P<sub>s</sub></i> = 0). Bajo <i>T<sub>c</sub></i> se desplaza y la celda se alarga (tetragonal, <i>P<sub>s</sub></i> ≠ 0).",
  }, (F) => {
    let T = 60;
    slider(F.controls, { label: "T", min: 0, max: 200, step: 1, value: T, fmt: (v) => `${v} °C`, onInput: (v) => (T = v) });
    let dispS = 0;
    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H;
      const ferro = T < 120;
      const target = ferro ? Math.sqrt((120 - T) / 120) : 0;
      dispS += (target - dispS) * Math.min(1, dt * 3);
      const s = Math.min(W, H) * 0.32;
      const cx = W * 0.42, cy = H * 0.52;
      const stretch = 1 + 0.08 * dispS;
      const hx = s, hy = s * stretch;
      const ctx = F.ctx;
      ctx.strokeStyle = rgba(C.text, 0.35); ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - hx, cy - hy, 2 * hx, 2 * hy);
      const atom = (x, y, r, col, lab) => {
        ctx.save(); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        if (lab) text(ctx, lab, x, y + r + 12, { align: "center", color: C.muted, size: 12, sans: true });
      };
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => atom(cx + i * hx, cy + j * hy, 16, C.green));
      // oxígenos: caras (se desplazan levemente al revés que el Ti)
      const oy = -dispS * 6;
      [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach(([i, j]) => atom(cx + i * hx, cy + j * hy - oy * 0.3, 12, C.red));
      const jitter = ferro ? 2 * Math.sin(t * 9) : 7 * Math.sin(t * 7.3);
      const tiY = cy - dispS * s * 0.22 + jitter * 0.5;
      atom(cx + (ferro ? 0 : 4 * Math.cos(t * 6.1)), tiY, 10, C.blue, "Ti⁴⁺");
      text(ctx, "Ba²⁺", cx - hx, cy - hy - 26, { align: "center", color: C.green, size: 13, sans: true });
      text(ctx, "O²⁻", cx + hx + 26, cy, { align: "center", color: C.red, size: 13, sans: true });
      if (dispS > 0.05) {
        arrow(ctx, W * 0.82, cy + 50, W * 0.82, cy + 50 - 120 * dispS, C.yellow, 5, 15);
        text(ctx, "Ps", W * 0.82 + 16, cy - 20, { color: C.yellow, size: 22 });
      }
      text(ctx, ferro ? "tetragonal · ferroeléctrica" : "cúbica Pm3̄m · paraeléctrica", 16, 22, { color: ferro ? C.yellow : C.blue, size: 15, sans: true });
    });
  });

  // ---------- ε'(ω): dipolar, iónica, electrónica ----------
  define("epsOmega", {
    caption:
      "Parte real de ε(ω) en escala logarítmica de frecuencia. Cada mecanismo deja de seguir al campo por encima de su frecuencia característica: " +
      "dipolar (relajación de Debye, microondas), iónica (resonancia de Lorentz, IR; zona Reststrahlen) y electrónica (UV). Al final queda ε = 1.",
  }, (F) => {
    const eps = (lw) => {
      const w = Math.pow(10, lw);
      const wD = 1e9, wI = 1e13, wE = Math.pow(10, 15.6), gI = 0.12 * wI, gE = 0.15 * wE;
      const deb = 4 / (1 + (w / wD) ** 2);
      const lor = (w0, g, S) => (S * w0 * w0 * (w0 * w0 - w * w)) / ((w0 * w0 - w * w) ** 2 + (g * w) ** 2);
      return 1 + deb + lor(wI, gI, 3) + lor(wE, gE, 2);
    };
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 50, y: 24, w: F.W - 80, h: F.H - 60 }, { xmin: 6, xmax: 17.5, ymin: -2, ymax: 13 });
      p.axes({ x0: 6, y0: 0, xlabel: "log₁₀ ω", ylabel: "ε′", xticks: [[9, "MW"], [13, "IR"], [15.6, "UV"]], yticks: [[1, "1"]] });
      p.hline(1, { color: C.muted });
      const s = VIZ.smooth((t % 6) / 3);
      p.curve(eps, { color: C.yellow, width: 3, to: 6 + 11.5 * s, n: 900 });
      p.text("dipolar", 7, 11, { color: C.blue, size: 14, sans: true });
      p.text("iónica", 12.2, 8.5, { color: C.green, size: 14, sans: true });
      p.text("electrónica", 14.7, 5.2, { color: C.purple, size: 14, sans: true });
    });
  });
})();
