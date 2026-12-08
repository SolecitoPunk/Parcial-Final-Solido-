/* Visualizaciones: teoría de bandas */
(function () {
  const { define, loop, slider, seg, Plot, C, rgba, text } = VIZ;

  // ---------- Kronig–Penney (peine de Dirac): f(z) = cos z + P sin z / z ----------
  define("kronig", {
    tall: true,
    caption:
      "Izquierda: <i>f</i>(<i>qa</i>) = cos <i>qa</i> + <i>P</i> sen <i>qa</i>/<i>qa</i>. Solo hay estados donde |<i>f</i>| ≤ 1 (franjas verdes). " +
      "Derecha: la misma información como <i>E</i>(<i>k</i>) en el esquema reducido. Sube <i>P</i> y mira cómo las bandas se estrechan hacia los niveles de una caja.",
  }, (F) => {
    let P = 1.5 * Math.PI;
    slider(F.controls, { label: "P (fuerza del potencial)", min: 0, max: 20, step: 0.1, value: P, fmt: (v) => v.toFixed(1), onInput: (v) => (P = v) });
    const zmax = 4 * Math.PI;
    const f = (z) => Math.cos(z) + (P * Math.sin(z)) / z;

    return loop((t) => {
      F.clear();
      const W = F.W, H = F.H, half = W * 0.5;
      const L = new Plot(F.ctx, { x: 46, y: 30, w: half - 70, h: H - 70 }, { xmin: 0, xmax: 4, ymin: -3, ymax: 4 });
      const R = new Plot(F.ctx, { x: half + 40, y: 30, w: half - 64, h: H - 70 }, { xmin: -1, xmax: 1, ymin: 0, ymax: zmax * zmax });

      // franjas permitidas
      const N = 900;
      let start = null;
      for (let i = 1; i <= N; i++) {
        const z = (zmax * i) / N;
        const ok = Math.abs(f(z)) <= 1;
        if (ok && start === null) start = z;
        if ((!ok || i === N) && start !== null) {
          L.vband(start / Math.PI, z / Math.PI, rgba(C.green, 0.16));
          R.hband(start * start, z * z, rgba(C.green, 0.12));
          start = null;
        }
      }
      L.axes({ xlabel: "qa/π", ylabel: "f", xticks: [1, 2, 3, 4], yticks: [[-1, "−1"], [1, "1"]] });
      L.hline(1, { color: C.yellow }); L.hline(-1, { color: C.yellow });
      L.curve((x) => f(x * Math.PI), { color: C.blue, from: 0.005, n: 700 });

      R.axes({ x0: 0, xlabel: "ka/π", ylabel: "E", xticks: [[-1, "−1"], [1, "1"]] });
      // ramas E(k)
      for (let i = 1; i <= N; i++) {
        const z = (zmax * i) / N;
        const v = f(z);
        if (Math.abs(v) > 1) continue;
        const ka = Math.acos(v) / Math.PI;
        F.ctx.fillStyle = C.blue;
        F.ctx.fillRect(R.X(ka) - 1.3, R.Y(z * z) - 1.3, 2.6, 2.6);
        F.ctx.fillRect(R.X(-ka) - 1.3, R.Y(z * z) - 1.3, 2.6, 2.6);
      }
      // parábola libre como referencia (reducida)
      for (let n = -4; n <= 4; n++) {
        R.curve((x) => Math.pow(Math.PI * (x + 2 * n), 2), { color: C.muted, width: 1, dash: [3, 5], from: -1, to: 1 });
      }

      // punto que barre la energía
      const z = 0.05 + ((t * 0.9) % (zmax - 0.1));
      const v = f(z);
      const ok = Math.abs(v) <= 1;
      L.dot(z / Math.PI, Math.max(-3, Math.min(4, v)), 6, ok ? C.yellow : C.red);
      R.hline(z * z, { color: ok ? C.yellow : C.red, dash: [2, 4], width: 1 });
      if (ok) {
        const ka = Math.acos(v) / Math.PI;
        R.dot(ka, z * z, 6, C.yellow); R.dot(-ka, z * z, 6, C.yellow);
      }
      text(F.ctx, ok ? "banda permitida: k real" : "gap: |f| > 1 → k complejo", half + 50, 18, { color: ok ? C.green : C.red, size: 14, sans: true });
      text(F.ctx, `P = ${P.toFixed(2)}`, 52, 18, { color: C.muted, size: 14, sans: true });
    });
  });

  // ---------- Onda de Bloch: e^{ikx} u(x) ----------
  define("bloch", {
    caption:
      "Verde: parte real de ψ = e<sup>ikx</sup>u(x). Amarillo: la envolvente periódica u(x). Morado: |ψ|², que se repite idéntica en cada celda. " +
      "Cambiar <i>k</i> cambia la fase entre celdas, no la densidad.",
  }, (F) => {
    let k = 0.35;
    slider(F.controls, { label: "k (en unidades de π/a)", min: 0, max: 1, step: 0.01, value: k, fmt: (v) => v.toFixed(2), onInput: (v) => (k = v) });
    const u = (x) => 0.75 + 0.45 * Math.cos(2 * Math.PI * x) + 0.12 * Math.cos(4 * Math.PI * x);
    return loop((t) => {
      F.clear();
      const p = new Plot(F.ctx, { x: 20, y: 24, w: F.W - 40, h: F.H - 48 }, { xmin: 0, xmax: 8, ymin: -1.7, ymax: 1.9 });
      p.hline(0, { color: C.axis, dash: null, width: 1 });
      // iones
      for (let n = 0; n <= 8; n++) {
        p.dot(n, 0, 7, C.red);
        text(F.ctx, "+", p.X(n), p.Y(0), { color: "#2b0b08", size: 13, sans: true, bold: true, align: "center" });
      }
      p.fillBetween((x) => u(x) * u(x) * 0.55, () => 0, { fill: rgba(C.purple, 0.28), n: 500 });
      p.curve((x) => u(x), { color: C.yellow, width: 1.6, dash: [5, 5] });
      p.curve((x) => -u(x), { color: C.yellow, width: 1.6, dash: [5, 5] });
      const w = 2.2;
      p.curve((x) => u(x) * Math.cos(Math.PI * k * x - w * t), { color: C.green, width: 3, n: 700 });
      text(F.ctx, `fase entre celdas vecinas: e^{ika} → ka = ${(k).toFixed(2)}π`, 26, 14, { color: C.muted, size: 13, sans: true });
    });
  });

  // ---------- Enlace fuerte + dinámica semiclásica (oscilación de Bloch) ----------
  define("tightBinding", {
    tall: true,
    caption:
      "Banda de enlace fuerte <i>E</i> = −2<i>t</i> cos <i>ka</i>. Con una fuerza constante, ħ d<i>k</i>/d<i>t</i> = <i>F</i>: el punto recorre la zona y reaparece por el otro lado. " +
      "La pendiente da la velocidad; la curvatura da la masa efectiva (negativa cerca del techo ⇒ huecos). Abajo: la posición oscila (oscilación de Bloch).",
  }, (F) => {
    let tH = 1;
    slider(F.controls, { label: "t (eV)", min: 0.3, max: 2, step: 0.05, value: tH, fmt: (v) => v.toFixed(2), onInput: (v) => (tH = v) });
    const out = VIZ.readout(F.controls);
    return loop((time) => {
      F.clear();
      const H = F.H, W = F.W;
      const top = new Plot(F.ctx, { x: 50, y: 26, w: W - 80, h: H * 0.55 }, { xmin: -1, xmax: 1, ymin: -4.6, ymax: 4.6 });
      const bot = new Plot(F.ctx, { x: 50, y: H * 0.55 + 60, w: W - 80, h: H * 0.45 - 84 }, { xmin: 0, xmax: 12, ymin: -1.2, ymax: 1.2 });
      top.axes({ xlabel: "ka/π", ylabel: "E", xticks: [[-1, "−1"], [-0.5, "−½"], [0.5, "½"], [1, "1"]] });
      top.hband(-2 * tH, 2 * tH, rgba(C.blue, 0.08));
      top.text(`ancho = 4t = ${(4 * tH).toFixed(1)} eV`, 0.55, 2 * tH + 0.35, { color: C.blue, size: 14, sans: true });
      const E = (x) => -2 * tH * Math.cos(Math.PI * x);
      top.curve(E, { color: C.blue });
      // k(t) lineal, envuelto en la 1ZB
      const period = 6;
      const ph = (time % period) / period;
      const kk = -1 + 2 * ph;
      const e = E(kk);
      const slope = 2 * tH * Math.PI * Math.sin(Math.PI * kk); // dE/d(x)
      const curv = 2 * tH * Math.PI * Math.PI * Math.cos(Math.PI * kk);
      // tangente
      top.curve((x) => e + slope * (x - kk), { color: C.yellow, width: 1.5, from: kk - 0.18, to: kk + 0.18 });
      // parábola osculatriz
      top.curve((x) => e + slope * (x - kk) + 0.5 * curv * (x - kk) ** 2, { color: curv > 0 ? C.green : C.red, width: 1.5, dash: [4, 4], from: kk - 0.3, to: kk + 0.3 });
      top.dot(kk, e, 7, C.yellow);
      const mStar = curv > 0 ? "m* > 0 (electrón)" : "m* < 0 (comportamiento de hueco)";
      out.textContent = `v ∝ sen(ka) = ${Math.sin(Math.PI * kk).toFixed(2)} · ${mStar}`;

      // posición real: x(t) = (E(k(t)) - E0)/F → oscila
      bot.axes({ xlabel: "tiempo", ylabel: "x", yticks: [] });
      const span = 12;
      const tNow = time % span;
      bot.curve((s) => -Math.cos(Math.PI * (-1 + 2 * ((s % period) / period))) * 1, { color: C.purple, width: 2.5, to: tNow });
      bot.dot(tNow, -Math.cos(Math.PI * kk), 6, C.purple);
      text(F.ctx, "posición del electrón en el espacio real", 56, H * 0.55 + 46, { color: C.muted, size: 13, sans: true });
    });
  });
})();
