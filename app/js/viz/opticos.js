/* Visualizaciones: procesos ópticos, excitones y transiciones */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text, arrow } = VIZ;

  // ---------- Gap directo vs indirecto ----------
  define("directIndirect", {
    caption:
      "Gap directo: el máximo de la BV y el mínimo de la BC están en el mismo <i>k</i>; el fotón (casi sin momento) basta, como en GaAs. " +
      "Gap indirecto: están en <i>k</i> distintos (Si, Ge); además del fotón hace falta un <b>fonón</b> que aporte el momento cristalino, por eso el Si emite luz con muy poca eficiencia.",
  }, (F) => {
    let mode = "dir";
    seg(F.controls, [["dir", "Directo (GaAs)"], ["ind", "Indirecto (Si)"]], mode, (v) => (mode = v));
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 40, y: 24, w: F.W - 70, h: F.H - 56 }, { xmin: -1, xmax: 1, ymin: -1.4, ymax: 2.6 });
      p.axes({ x0: 0, y0: -1.4, xlabel: "k", ylabel: "E", xticks: [[0, "Γ"]], yticks: [] });
      const k0 = mode === "dir" ? 0 : 0.68;
      const vb = (k) => -1.6 * k * k;
      const cb = (k) => 1.0 + 2.2 * (k - k0) ** 2 + (mode === "ind" ? 0 : 0);
      const cb2 = (k) => 1.0 + 2.2 * (k + k0) ** 2;
      p.curve(vb, { color: C.red, width: 3 });
      p.curve((k) => Math.min(cb(k), cb2(k), mode === "ind" ? 1.9 + 2.5 * k * k : 99), { color: C.blue, width: 3 });
      p.text("BC", 0.82, 2.3, { color: C.blue, size: 15, sans: true });
      p.text("BV", 0.82, -1.2, { color: C.red, size: 15, sans: true });
      const ph = (t % 3) / 3;
      if (mode === "dir") {
        const y = VIZ.lerp(0, 1.0, VIZ.smooth(ph * 1.4));
        F.ctx.save(); F.ctx.strokeStyle = C.yellow; F.ctx.lineWidth = 3; F.ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const yy = (1.0 * i) / 60; const px = p.X(0) + 7 * Math.sin(i * 0.9); const py = p.Y(yy); i ? F.ctx.lineTo(px, py) : F.ctx.moveTo(px, py); }
        F.ctx.stroke(); F.ctx.restore();
        p.dot(0, y, 7, C.yellow);
        p.text("fotón: ħω ≥ Eg, Δk ≈ 0", 0.06, 0.5, { color: C.yellow, size: 14, sans: true });
      } else {
        const s1 = VIZ.smooth(ph * 2), s2 = VIZ.smooth(ph * 2 - 1);
        F.ctx.save(); F.ctx.strokeStyle = C.yellow; F.ctx.lineWidth = 3; F.ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const yy = (1.9 * i) / 60; const px = p.X(0) + 7 * Math.sin(i * 0.9); const py = p.Y(yy * 0.0 + (1.0 * i) / 60); i ? F.ctx.lineTo(px, py) : F.ctx.moveTo(px, py); }
        F.ctx.stroke(); F.ctx.restore();
        arrow(F.ctx, p.X(0.02), p.Y(1.0), p.X(k0 - 0.03), p.Y(1.0), C.green, 3, 11);
        p.text("fonón: aporta Δk = k₀", 0.12, 1.25, { color: C.green, size: 14, sans: true });
        p.text("fotón", 0.04, 0.45, { color: C.yellow, size: 14, sans: true });
        const x = ph < 0.5 ? 0 : VIZ.lerp(0, k0, s2);
        const y = ph < 0.5 ? VIZ.lerp(0, 1.0, s1) : 1.0;
        p.dot(x, y, 7, C.yellow);
        p.vline(k0, { color: C.muted, from: -1.4, to: 1.0 });
        p.text("k₀ (≈85% Γ→X en Si)", k0 + 0.02, -0.9, { color: C.muted, size: 12, sans: true });
      }
    });
  });

  // ---------- Excitón de Wannier–Mott ----------
  define("exciton", {
    tall: true,
    caption:
      "Excitón de Wannier–Mott: par electrón–hueco ligado por Coulomb apantallado. Es un «hidrógeno» con masa reducida μ y constante dieléctrica ε: " +
      "<i>E<sub>n</sub></i> = <i>E<sub>g</sub></i> − <i>R</i>*/<i>n</i>², con <i>R</i>* = 13,6 eV · (μ/<i>m</i>)/ε² y radio <i>a</i>* = 0,529 Å · ε/(μ/<i>m</i>). " +
      "Aparecen picos de absorción <b>por debajo</b> del gap.",
  }, (F) => {
    let eps = 12.9, mu = 0.058;
    slider(F.controls, { label: "ε", min: 4, max: 16, step: 0.1, value: eps, fmt: (v) => v.toFixed(1), onInput: (v) => (eps = v) });
    slider(F.controls, { label: "μ/m", min: 0.02, max: 0.6, step: 0.005, value: mu, fmt: (v) => v.toFixed(3), onInput: (v) => (mu = v) });
    const out = VIZ.readout(F.controls);
    return loop(() => {
      F.clear();
      const W = F.W, H = F.H;
      const R = (13.6 * mu) / (eps * eps); // eV
      const aB = (0.529 * eps) / mu; // Å
      const Rm = R * 1000;
      const span = Math.max(6, Rm * 1.6);
      const pl = new Plot(F.ctx, { x: 50, y: 24, w: W * 0.36, h: H - 60 }, { xmin: 0, xmax: 1, ymin: -span, ymax: span * 0.5 });
      pl.axes({ x0: 0, y0: -span, ylabel: "E − Eg (meV)", xticks: [], yticks: [[0, "Eg"], [-Rm, "−R*"]] });
      pl.hband(0, span, rgba(C.blue, 0.12));
      pl.hline(0, { color: C.blue, dash: null });
      pl.text("continuo (BC)", 0.35, span * 0.3, { color: C.blue, size: 13, sans: true });
      for (let n = 1; n <= 6; n++) {
        const E = -Rm / (n * n);
        pl.hline(E, { color: n === 1 ? C.yellow : rgba(C.yellow, 0.7), dash: null, width: n === 1 ? 2.5 : 1.5, from: 0.1, to: 0.9 });
        if (n <= 3) pl.text(`n = ${n}`, 0.92, E, { color: C.yellow, size: 13, sans: true });
      }
      const q = new Plot(F.ctx, { x: W * 0.5 + 10, y: 24, w: W * 0.5 - 40, h: H - 60 }, { xmin: -span, xmax: span * 0.8, ymin: 0, ymax: 1.3 });
      q.axes({ x0: -span, xlabel: "ħω − Eg (meV)", ylabel: "absorción", xticks: [[0, "Eg"]], yticks: [] });
      const w = Math.max(0.15, Rm * 0.06);
      const alpha = (x) => {
        let s = x > 0 ? 0.35 * Math.sqrt(x / span) + 0.25 : 0;
        for (let n = 1; n <= 8; n++) {
          const E = -Rm / (n * n);
          s += (1 / (n * n * n)) * Math.exp(-((x - E) ** 2) / (2 * w * w));
        }
        return s;
      };
      q.curve(alpha, { color: C.yellow, width: 2.8, n: 900 });
      q.vline(0, { color: C.blue });
      out.textContent = `R* = ${Rm.toFixed(2)} meV · a* = ${aB.toFixed(0)} Å (≫ constante de red → Wannier–Mott)`;
    });
  });

  // ---------- Raman: Stokes y anti-Stokes ----------
  define("raman", {
    caption:
      "Dispersión inelástica de luz que crea (Stokes, ω − Ω) o aniquila (anti-Stokes, ω + Ω) un fonón de frecuencia Ω. " +
      "La línea anti-Stokes necesita un fonón ya excitado, así que su intensidad relativa ≈ e<sup>−ħΩ/k<sub>B</sub>T</sup> y crece al calentar.",
  }, (F) => {
    let T = 300;
    slider(F.controls, { label: "T", min: 20, max: 900, step: 10, value: T, fmt: (v) => `${v} K`, onInput: (v) => (T = v) });
    const out = VIZ.readout(F.controls);
    const Om = 520; // cm^-1, fonón óptico del Si
    return loop(() => {
      F.clear();
      const ratio = Math.exp(-(Om * 1.4388) / T);
      const p = new Plot(F.ctx, { x: 40, y: 26, w: F.W - 70, h: F.H - 62 }, { xmin: -800, xmax: 800, ymin: 0, ymax: 1.25 });
      p.axes({ x0: 0, y0: 0, xlabel: "desplazamiento Raman (cm⁻¹)", ylabel: "", xticks: [[-Om, "−520"], [0, "0"], [Om, "+520"]], yticks: [], noY: true });
      const g = (x, c, h, wd) => h * Math.exp(-((x - c) ** 2) / (2 * wd * wd));
      p.curve((x) => g(x, 0, 1.15, 10), { color: C.muted, width: 2, n: 1200 });
      p.curve((x) => g(x, Om, 0.8, 14), { color: C.red, width: 3, n: 1200 });
      p.curve((x) => g(x, -Om, 0.8 * ratio, 14), { color: C.blue, width: 3, n: 1200 });
      p.text("Rayleigh (elástica)", 20, 1.18, { color: C.muted, size: 13, sans: true });
      p.text("Stokes: crea fonón", Om - 120, 0.9, { color: C.red, size: 13, sans: true });
      p.text("anti-Stokes: absorbe fonón", -Om - 160, Math.max(0.1, 0.8 * ratio) + 0.1, { color: C.blue, size: 13, sans: true });
      out.textContent = `I(anti-Stokes)/I(Stokes) ≈ e^(−ħΩ/kT) = ${ratio.toFixed(3)}`;
    });
  });
})();
