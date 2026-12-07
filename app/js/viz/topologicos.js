/* Visualizaciones: aislantes topológicos */
(function () {
  const { define, loop, slider, Plot, C, rgba, text, arrow } = VIZ;

  // ---------- Inversión de bandas y estados de borde ----------
  define("bandInversion", {
    tall: true,
    caption:
      "Modelo mínimo <i>E</i> = ±√((<i>vk</i>)² + <i>m</i>(<i>k</i>)²) con <i>m</i>(<i>k</i>) = <i>M</i> − <i>Bk</i>². El color indica el carácter orbital (azul tipo <i>s</i>, rojo tipo <i>p</i>). " +
      "Con <i>M</i> < 0 el orden es normal. Al pasar <i>M</i> por 0 el gap se cierra y se reabre <b>invertido</b> (lo induce el espín–órbita fuerte): " +
      "entonces aparecen estados de borde que cruzan el gap, con espines opuestos moviéndose en sentidos opuestos.",
  }, (F) => {
    let M = 0.5;
    slider(F.controls, { label: "M (masa)", min: -0.8, max: 0.8, step: 0.01, value: M, fmt: (v) => v.toFixed(2), onInput: (v) => (M = v) });
    const out = VIZ.readout(F.controls);
    const B = 1, v = 0.8;
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 50, y: 24, w: F.W - 80, h: F.H - 60 }, { xmin: -1.4, xmax: 1.4, ymin: -1.8, ymax: 1.8 });
      p.axes({ xlabel: "k", ylabel: "E", xticks: [[0, "0"]], yticks: [] });
      const m = (k) => M - B * k * k;
      const E = (k) => Math.sqrt((v * k) ** 2 + m(k) ** 2);
      // bandas coloreadas por carácter orbital: la banda superior es tipo s si m(k) < 0 (convención del dibujo)
      const N = 300;
      for (let i = 0; i < N; i++) {
        const k1 = -1.4 + (2.8 * i) / N, k2 = -1.4 + (2.8 * (i + 1)) / N;
        const km = (k1 + k2) / 2;
        const w = m(km) / Math.sqrt((v * km) ** 2 + m(km) ** 2 + 1e-9); // −1..1
        const top = w < 0 ? C.blue : C.red, bot = w < 0 ? C.red : C.blue;
        const mix = Math.abs(w);
        F.ctx.lineWidth = 3.2; F.ctx.lineCap = "round";
        F.ctx.strokeStyle = rgba(top, 0.35 + 0.65 * mix);
        F.ctx.beginPath(); F.ctx.moveTo(p.X(k1), p.Y(E(k1))); F.ctx.lineTo(p.X(k2), p.Y(E(k2))); F.ctx.stroke();
        F.ctx.strokeStyle = rgba(bot, 0.35 + 0.65 * mix);
        F.ctx.beginPath(); F.ctx.moveTo(p.X(k1), p.Y(-E(k1))); F.ctx.lineTo(p.X(k2), p.Y(-E(k2))); F.ctx.stroke();
      }
      const gap = 2 * Math.min(...Array.from({ length: 200 }, (_, i) => E(-1.4 + (2.8 * i) / 199)));
      if (M > 0.02) {
        const kmax = Math.sqrt(M / B) * 1.15;
        p.curve((k) => v * 0.9 * k, { color: C.yellow, width: 2.6, from: -kmax, to: kmax });
        p.curve((k) => -v * 0.9 * k, { color: C.green, width: 2.6, from: -kmax, to: kmax });
        const s = ((t * 0.4) % 2) - 1;
        p.dot(s * kmax * 0.8, v * 0.9 * s * kmax * 0.8, 5, C.yellow);
        p.dot(-s * kmax * 0.8, v * 0.9 * s * kmax * 0.8, 5, C.green);
        p.text("borde ↑", kmax * 0.6, v * 0.9 * kmax + 0.12, { color: C.yellow, size: 13, sans: true });
        p.text("borde ↓", kmax * 0.6, -v * 0.9 * kmax - 0.12, { color: C.green, size: 13, sans: true });
        out.textContent = `M > 0: bandas invertidas → fase topológica con estados de borde helicoidales (gap del bulk ≈ ${gap.toFixed(2)})`;
      } else if (M < -0.02) out.textContent = `M < 0: aislante trivial, sin estados en el gap (gap ≈ ${gap.toFixed(2)})`;
      else out.textContent = "M ≈ 0: el gap se cierra. Una fase topológica solo cambia cerrando el gap.";
    });
  });

  // ---------- Cono de Dirac con bloqueo espín–momento ----------
  define("diracCone", {
    caption:
      "Superficie de un aislante topológico 3D: dispersión lineal (cono de Dirac) y espín <b>perpendicular</b> al momento, girando alrededor del contorno de Fermi. " +
      "Retrodispersarse (<b>k</b> → −<b>k</b>) exigiría invertir el espín, algo que una impureza no magnética no puede hacer: el transporte está protegido por la simetría de inversión temporal.",
  }, (F) => {
    return loop((t) => {
      F.clear();
      const W = F.W, H = F.H, ctx = F.ctx;
      // cono (izquierda)
      const cx = W * 0.25, cy = H * 0.5, s = Math.min(W * 0.18, H * 0.38);
      ctx.strokeStyle = rgba(C.blue, 0.9); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - s, cy - s); ctx.lineTo(cx + s, cy + s); ctx.moveTo(cx + s, cy - s); ctx.lineTo(cx - s, cy + s); ctx.stroke();
      [0.4, 0.75, 1].forEach((r) => {
        ctx.strokeStyle = rgba(C.blue, 0.4); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(cx, cy - s * r, s * r, s * r * 0.25, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy + s * r, s * r, s * r * 0.25, 0, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx, cy - s * 0.6, s * 0.6, s * 0.15, 0, 0, Math.PI * 2); ctx.stroke();
      text(ctx, "E_F", cx + s * 0.65, cy - s * 0.6, { color: C.yellow, size: 15 });
      text(ctx, "punto de Dirac", cx + 10, cy + 4, { color: C.muted, size: 12, sans: true });
      // contorno de Fermi visto desde arriba (derecha)
      const fx = W * 0.7, fy = H * 0.5, R = Math.min(W * 0.2, H * 0.36);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(fx, fy, R, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const x = fx + R * Math.cos(a), y = fy + R * Math.sin(a);
        const ta = a + Math.PI / 2;
        arrow(ctx, x - 13 * Math.cos(ta), y - 13 * Math.sin(ta), x + 13 * Math.cos(ta), y + 13 * Math.sin(ta), rgba(C.pink, 0.6), 2, 7);
      }
      const a = t * 0.8;
      const x = fx + R * Math.cos(a), y = fy + R * Math.sin(a);
      arrow(ctx, fx, fy, x, y, C.blue, 2.5, 10);
      arrow(ctx, x - 20 * Math.cos(a + Math.PI / 2), y - 20 * Math.sin(a + Math.PI / 2), x + 20 * Math.cos(a + Math.PI / 2), y + 20 * Math.sin(a + Math.PI / 2), C.pink, 4, 12);
      const xo = fx - R * Math.cos(a), yo = fy - R * Math.sin(a);
      arrow(ctx, xo - 20 * Math.cos(a - Math.PI / 2), yo - 20 * Math.sin(a - Math.PI / 2), xo + 20 * Math.cos(a - Math.PI / 2), yo + 20 * Math.sin(a - Math.PI / 2), rgba(C.pink, 0.9), 4, 12);
      ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = rgba(C.red, 0.7);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(xo, yo); ctx.stroke(); ctx.restore();
      text(ctx, "k", (fx + x) / 2 + 8, (fy + y) / 2 - 8, { color: C.blue, size: 16 });
      text(ctx, "−k: espín opuesto ⇒ retrodispersión prohibida", fx, fy + R + 26, { align: "center", color: C.red, size: 13, sans: true });
      text(ctx, "espín ⊥ momento", fx, fy - R - 18, { align: "center", color: C.pink, size: 13, sans: true });
    });
  });

  // ---------- Efecto Hall clásico vs cuántico ----------
  define("hallPlateaus", {
    caption:
      "Gas de electrones 2D a baja temperatura y campo intenso. Clásicamente <i>R<sub>xy</sub></i> = <i>B</i>/<i>ne</i> crece en línea recta. " +
      "En el efecto Hall cuántico (von Klitzing, Nobel 1985) aparecen mesetas <i>R<sub>xy</sub></i> = <i>h</i>/(ν<i>e</i>²) con ν entero, independientes de los detalles de la muestra: un invariante topológico.",
  }, (F) => {
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 60, y: 24, w: F.W - 90, h: F.H - 60 }, { xmin: 0, xmax: 10, ymin: 0, ymax: 1.15 });
      p.axes({ xlabel: "B", ylabel: "Rxy (h/e²)", xticks: [], yticks: [[1, "1"], [0.5, "½"], [1 / 3, "⅓"], [0.25, "¼"]] });
      const nu = (B) => Math.max(1, Math.round(8.2 / B));
      const smoothStep = (B) => {
        const x = 8.2 / B; const n = Math.floor(x); const fr = x - n;
        const w = 0.08; const s = fr < 0.5 - w ? 0 : fr > 0.5 + w ? 1 : (fr - 0.5 + w) / (2 * w);
        const lo = Math.max(1, n), hi = Math.max(1, n + 1);
        return 1 / (lo + (hi - lo) * s);
      };
      p.curve((B) => B / 8.2, { color: C.muted, width: 1.5, dash: [5, 5] });
      const s = VIZ.smooth((t % 6) / 3.5);
      p.curve(smoothStep, { color: C.yellow, width: 3, from: 0.6, to: 0.6 + 9.4 * s, n: 800 });
      p.text("clásico ∝ B", 6.2, 0.85, { color: C.muted, size: 13, sans: true });
      p.text("ν = 1", 8.6, 1.05, { color: C.yellow, size: 13, sans: true });
      p.text("ν = 2", 3.6, 0.56, { color: C.yellow, size: 13, sans: true });
      void nu;
    });
  });
})();
