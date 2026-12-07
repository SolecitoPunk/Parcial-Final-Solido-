/* Visualizaciones: DFT */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text, arrow } = VIZ;

  // Ciclo autoconsistente de Kohn–Sham con mezcla lineal ρ ← (1−α)ρ_in + α ρ_out
  define("scf", {
    tall: true,
    caption:
      "Modelo de juguete del ciclo SCF. La densidad de salida responde a la de entrada con pendiente −2 (sobrecorrige). " +
      "Con mezcla pequeña el error baja cada vuelta; con mezcla grande el ciclo oscila y diverge. Se detiene cuando |ρ<sub>out</sub> − ρ<sub>in</sub>| < 10⁻⁶.",
  }, (F) => {
    let alpha = 0.25;
    let errs = [1], step = 0, phase = 0;
    const reset = () => { errs = [1]; step = 0; phase = 0; };
    slider(F.controls, { label: "mezcla α", min: 0.05, max: 0.8, step: 0.05, value: alpha, fmt: (v) => v.toFixed(2), onInput: (v) => { alpha = v; reset(); } });
    VIZ.button(F.controls, "reiniciar", reset);
    const out = VIZ.readout(F.controls);
    const labels = ["ρ_in", "v_KS[ρ]", "resolver KS → φᵢ", "ρ_out = Σ|φᵢ|²", "¿converge?"];

    return loop((t, dt) => {
      F.clear();
      const W = F.W, H = F.H;
      const cx = W * 0.27, cy = H * 0.5, R = Math.min(W * 0.2, H * 0.36);
      const factor = 1 - alpha * 3; // error_{n+1} = (1 - 3α) error_n
      const last = errs[errs.length - 1];
      const done = Math.abs(last) < 1e-6 || Math.abs(last) > 1e3 || errs.length > 40;
      if (!done) {
        phase += dt * 2.2;
        if (phase >= 5) { phase -= 5; errs.push(last * factor); step++; }
      }
      // nodos del ciclo
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / 5;
        const x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        const dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy);
        arrow(F.ctx, x + (dx / L) * 26, y + (dy / L) * 26, x2 - (dx / L) * 26, y2 - (dy / L) * 26, rgba(C.blue, 0.6), 2);
        const activeNode = Math.floor(phase) === i && !done;
        F.ctx.save();
        F.ctx.fillStyle = activeNode ? C.yellow : "#1c2430";
        F.ctx.strokeStyle = activeNode ? C.yellow : C.blue;
        F.ctx.lineWidth = 2;
        F.ctx.beginPath(); F.ctx.arc(x, y, 22, 0, Math.PI * 2); F.ctx.fill(); F.ctx.stroke();
        F.ctx.restore();
        text(F.ctx, String(i + 1), x, y, { align: "center", color: activeNode ? "#222" : C.text, size: 16, sans: true, bold: true });
        const lx = cx + (R + 46) * Math.cos(a), ly = cy + (R + 40) * Math.sin(a);
        text(F.ctx, labels[i], lx, ly, { align: "center", color: C.muted, size: 13, sans: true });
      }
      // ficha que recorre el ciclo
      if (!done) {
        const ph = phase % 1, i = Math.floor(phase);
        const a = -Math.PI / 2 + ((i + VIZ.smooth(ph)) * 2 * Math.PI) / 5;
        F.ctx.save(); F.ctx.fillStyle = C.yellow; F.ctx.shadowColor = C.yellow; F.ctx.shadowBlur = 14;
        F.ctx.beginPath(); F.ctx.arc(cx + R * Math.cos(a), cy + R * Math.sin(a), 6, 0, Math.PI * 2); F.ctx.fill(); F.ctx.restore();
      }
      text(F.ctx, `iteración ${step}`, cx, cy, { align: "center", color: C.text, size: 20 });

      // gráfica del error (log)
      const pl = new Plot(F.ctx, { x: W * 0.58, y: 30, w: W * 0.38, h: H - 70 }, { xmin: 0, xmax: 25, ymin: -7, ymax: 3 });
      pl.axes({ x0: 0, y0: -7, xlabel: "iteración", ylabel: "log₁₀|Δρ|", xticks: [5, 10, 15, 20], yticks: [[-6, "−6"], [-3, "−3"], [0, "0"]] });
      pl.hline(-6, { color: C.green });
      const pts = errs.map((e, i) => [i, Math.log10(Math.max(1e-9, Math.abs(e)))]);
      pl.poly(pts, { color: Math.abs(factor) < 1 ? C.yellow : C.red, width: 2.5 });
      pts.forEach(([x, y]) => pl.dot(x, Math.min(3, y), 3.5, Math.abs(factor) < 1 ? C.yellow : C.red));
      let msg;
      if (Math.abs(last) < 1e-6) msg = `convergió en ${step} iteraciones → E[ρ]`;
      else if (Math.abs(factor) >= 1) msg = "la mezcla es demasiado agresiva: el ciclo diverge";
      else msg = `el error se multiplica por ${factor.toFixed(2)} en cada vuelta`;
      out.textContent = msg;
    });
  });

  // Energía total frente a constante de red del Si (curvas ilustrativas)
  define("energiaRed", {
    caption:
      "Curvas ilustrativas tipo Birch–Murnaghan. El mínimo de cada curva es la constante de red de equilibrio. " +
      "LDA tiende a sobreligar (a algo menor) y PBE a subligar (a algo mayor) que el valor experimental 5,431 Å.",
  }, (F) => {
    let mode = "both";
    seg(F.controls, [["lda", "LDA"], ["pbe", "PBE"], ["both", "Comparar"]], mode, (v) => (mode = v));
    const curve = (a0, B) => (a) => B * Math.pow((a - a0) / a0, 2) * (1 - 2.2 * (a - a0) / a0);
    const lda = curve(5.40, 900), pbe = curve(5.47, 800);
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 60, y: 24, w: F.W - 90, h: F.H - 60 }, { xmin: 5.2, xmax: 5.7, ymin: -0.2, ymax: 2.2 });
      p.axes({ x0: 5.2, y0: -0.2, xlabel: "a (Å)", ylabel: "E − E_min", xticks: [5.3, 5.4, 5.5, 5.6], yticks: [] });
      p.vline(5.431, { color: C.green }); p.text("experimental 5,431", 5.436, 2.05, { color: C.green, size: 13, sans: true });
      const s = VIZ.smooth((t % 4) / 1.5);
      if (mode !== "pbe") { p.curve(lda, { color: C.blue, to: 5.2 + 0.5 * s }); p.dot(5.40, 0, 5, C.blue); p.text("LDA ≈ 5,40", 5.30, 0.25, { color: C.blue, size: 14, sans: true }); }
      if (mode !== "lda") { p.curve(pbe, { color: C.yellow, to: 5.2 + 0.5 * s }); p.dot(5.47, 0, 5, C.yellow); p.text("PBE ≈ 5,47", 5.49, 0.25, { color: C.yellow, size: 14, sans: true }); }
    });
  });
})();
