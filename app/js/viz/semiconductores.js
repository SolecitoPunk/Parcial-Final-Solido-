/* Visualizaciones: semiconductores */
(function () {
  const { define, loop, slider, Plot, C, rgba, text } = VIZ;

  // Densidad de estados × Fermi–Dirac, con temperatura y dopaje (silicio).
  define("fermiDOS", {
    tall: true,
    caption:
      "Eje vertical: energía (eV, con <i>E<sub>v</sub></i> = 0 y <i>E<sub>c</sub></i> = 1,12 eV del Si). Amarillo: ocupación de Fermi–Dirac <i>f</i>(<i>E</i>). " +
      "Azul: electrones <i>g<sub>c</sub></i>(<i>E</i>)<i>f</i>(<i>E</i>); rojo: huecos <i>g<sub>v</sub></i>(<i>E</i>)[1−<i>f</i>(<i>E</i>)] (áreas ampliadas para que se vean). " +
      "El producto <i>np</i> = <i>n<sub>i</sub></i>² no cambia con el dopaje: ley de acción de masas.",
  }, (F) => {
    let T = 300, dop = 0; // dop = log10(|Nd−Na|) con signo; 0 = intrínseco
    slider(F.controls, { label: "T", min: 150, max: 700, step: 5, value: T, fmt: (v) => `${v} K`, onInput: (v) => (T = v) });
    slider(F.controls, {
      label: "dopaje", min: -18, max: 18, step: 0.5, value: 0,
      fmt: (v) => (Math.abs(v) < 13 ? "intrínseco" : `${v > 0 ? "n" : "p"} 10^${Math.abs(v).toFixed(1)}`),
      onInput: (v) => (dop = v),
    });
    const out = VIZ.readout(F.controls);
    const Eg0 = 1.17, alpha = 4.73e-4, beta = 636; // Varshni (Si)
    const kB = 8.617e-5;

    return loop(() => {
      F.clear();
      const Eg = Eg0 - (alpha * T * T) / (T + beta);
      const kT = kB * T;
      const Nc = 2.8e19 * Math.pow(T / 300, 1.5), Nv = 1.04e19 * Math.pow(T / 300, 1.5);
      const ni = Math.sqrt(Nc * Nv) * Math.exp(-Eg / (2 * kT));
      const D = Math.abs(dop) < 13 ? 0 : Math.sign(dop) * Math.pow(10, Math.abs(dop));
      const n = D / 2 + Math.sqrt((D * D) / 4 + ni * ni);
      const p = (ni * ni) / n;
      const mu = Eg + kT * Math.log(n / Nc);
      const fd = (E) => 1 / (1 + Math.exp((E - mu) / kT));

      const pl = new Plot(F.ctx, { x: 60, y: 20, w: F.W - 90, h: F.H - 44 }, { xmin: 0, xmax: 1.05, ymin: -0.55, ymax: Eg + 0.55 });
      pl.hband(Eg, Eg + 0.6, rgba(C.blue, 0.07));
      pl.hband(-0.6, 0, rgba(C.red, 0.07));
      pl.axes({ x0: 0, y0: -0.55, ylabel: "E", yticks: [[0, "Ev"], [Eg, "Ec"]], xticks: [] });
      pl.hline(Eg, { color: C.blue, dash: null, width: 1.5 });
      pl.hline(0, { color: C.red, dash: null, width: 1.5 });
      const gc = (E) => (E > Eg ? 0.55 * Math.sqrt((E - Eg) / 0.55) : 0);
      const gv = (E) => (E < 0 ? 0.55 * Math.sqrt(-E / 0.55) * 0.75 : 0);
      // curvas de DOS (dibujadas horizontalmente: x = g(E))
      const ptsC = [], ptsV = [], nC = [], pV = [];
      let maxN = 1e-300, maxP = 1e-300;
      for (let i = 0; i <= 200; i++) {
        const Ec = Eg + (0.55 * i) / 200, Ev = -(0.55 * i) / 200;
        maxN = Math.max(maxN, gc(Ec) * fd(Ec));
        maxP = Math.max(maxP, gv(Ev) * (1 - fd(Ev)));
      }
      // amplificación común en escala logarítmica suave para que la asimetría n/p sea visible
      const ampN = 0.45 * Math.min(1, Math.max(0.04, 1 + Math.log10(n / Math.max(n, p)) / 10));
      const ampP = 0.45 * Math.min(1, Math.max(0.04, 1 + Math.log10(p / Math.max(n, p)) / 10));
      for (let i = 0; i <= 200; i++) {
        const Ec = Eg + (0.55 * i) / 200, Ev = -(0.55 * i) / 200;
        ptsC.push([gc(Ec), Ec]); ptsV.push([gv(Ev), Ev]);
        nC.push([(gc(Ec) * fd(Ec)) / maxN * ampN, Ec]);
        pV.push([(gv(Ev) * (1 - fd(Ev))) / maxP * ampP, Ev]);
      }
      pl.poly([[0, Eg]].concat(nC, [[0, Eg + 0.55]]), { fill: rgba(C.blue, 0.55), close: true });
      pl.poly([[0, 0]].concat(pV, [[0, -0.55]]), { fill: rgba(C.red, 0.55), close: true });
      pl.poly(ptsC, { color: C.blue, width: 2.5 });
      pl.poly(ptsV, { color: C.red, width: 2.5 });
      // Fermi-Dirac: x = f(E)
      const fpts = [];
      for (let i = 0; i <= 300; i++) { const E = -0.55 + ((Eg + 1.1) * i) / 300; fpts.push([fd(E), E]); }
      pl.poly(fpts, { color: C.yellow, width: 2.5 });
      pl.hline(mu, { color: C.yellow, dash: [6, 6] });
      pl.text("μ", 1.0, mu + 0.06, { color: C.yellow, size: 18 });
      pl.text("f(E)", 0.86, Math.min(Eg + 0.42, mu + 0.28), { color: C.yellow, size: 15 });
      if (D > 0) { pl.hline(Eg - 0.045, { color: C.green, dash: [2, 4], to: 0.5 }); pl.text("E_d (P)", 0.52, Eg - 0.045, { color: C.green, size: 13, sans: true }); }
      if (D < 0) { pl.hline(0.045, { color: C.green, dash: [2, 4], to: 0.5 }); pl.text("E_a (B)", 0.52, 0.045, { color: C.green, size: 13, sans: true }); }
      pl.text("banda de conducción", 0.6, Eg + 0.45, { color: C.blue, size: 13, sans: true });
      pl.text("banda de valencia", 0.6, -0.45, { color: C.red, size: 13, sans: true });
      pl.text(`gap Eg = ${Eg.toFixed(3)} eV`, 0.6, Eg / 2, { color: C.muted, size: 13, sans: true });
      const e = (x) => x.toExponential(1).replace("e+", "×10^");
      out.textContent = `n = ${e(n)} cm⁻³ · p = ${e(p)} cm⁻³ · nᵢ = ${e(ni)} cm⁻³ · μ−Ev = ${mu.toFixed(3)} eV`;
    });
  });
})();
