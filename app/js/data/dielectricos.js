addTopic({
  id: "dielec",
  title: "Dieléctricos y ferroeléctricos",
  icon: "±",
  color: "#fc6255",
  day: 3,
  source: "Dielectricos y Ferroelectricos.pdf (Calero, Chaparro)",
  cards: [
    {
      title: "Simetría y respuesta dieléctrica",
      body: `
<p><b>Dieléctricos:</b> sólidos aislantes sin portadores libres que, bajo un campo <b>E</b>, se polarizan desplazando sus <b>cargas ligadas</b>. Tienen brecha ancha (<i class="v">E<sub>g</sub></i> ≳ 3 eV).</p>
<p>De los <b>32 grupos puntuales</b>, 21 carecen de centro de inversión y <b>10 tienen un eje polar</b> con polarización espontánea <i class="v">P<sub>s</sub></i>.</p>
<div class="eq">Dieléctricos (32) ⊃ Piezoeléctricos (20) ⊃ Piroeléctricos (10) ⊃ Ferroeléctricos (<i>P<sub>s</sub></i> reversible)</div>
<p><span class="hl">Ferroeléctricos:</span> materiales polares cuya polarización <i class="v">P<sub>s</sub></i> puede <b>invertirse</b> con un campo eléctrico externo.</p>
<div class="note">De los 21 grupos sin inversión, 20 son piezoeléctricos (el cúbico 432 no lo es).</div>`,
    },
    {
      title: "Polarización microscópica",
      body: `
<div class="eq"><b>P</b> = ε₀χ<sub>e</sub><b>E</b>,&nbsp;&nbsp; <b>D</b> = ε₀ε<sub>r</sub><b>E</b>,&nbsp;&nbsp; ε<sub>r</sub> = 1 + χ<sub>e</sub></div>
<p><b>P</b> es el momento dipolar por unidad de volumen. En un capacitor, las placas llevan carga libre ±σ<sub>f</sub> y la superficie del dieléctrico carga ligada ∓σ<sub>b</sub>.</p>
<p><b>Mecanismos</b> según la frecuencia:</p>
<ul>
<li><span class="hb">Electrónico</span> (UV): la nube se desplaza respecto al núcleo.</li>
<li><span class="hg">Iónico</span> (IR): los iones de la red se desplazan.</li>
<li><span class="hl">Dipolar / de orientación</span> (microondas): dipolos permanentes o defectos que rotan.</li>
</ul>`,
    },
    {
      title: "Campo local y Clausius–Mossotti",
      body: `
<p>El átomo no siente el promedio macroscópico <b>E</b>, sino el campo microscópico dentro de la <b>cavidad de Lorentz</b>:</p>
<div class="eq"><b>E</b><sub>loc</sub> = <b>E</b> + <b>P</b>/3ε₀ &nbsp;(con <b>E</b><sub>dip</sub> = 0 en redes cúbicas)</div>
<div class="eq">(ε<sub>r</sub> − 1)/(ε<sub>r</sub> + 2) = (1/3ε₀) Σ<sub><i>j</i></sub> <i>N<sub>j</sub></i>α<sub><i>j</i></sub> &nbsp;(Clausius–Mossotti)</div>
<p>Conecta densidades <i class="v">N<sub>j</sub></i> y polarizabilidades α<sub><i>j</i></sub> con ε<sub>r</sub>; es exacta en redes cúbicas.</p>
<div class="note y"><span class="hl">Catástrofe de polarización:</span> si Σ<i class="v">N<sub>j</sub></i>α<sub><i>j</i></sub> = 3ε₀, entonces ε<sub>r</sub> → ∞: una fluctuación dispara una polarización espontánea. Es la misma realimentación χ₀/(1−λχ₀) del campo de Weiss, con λ = 1/3ε₀ (4π/3 en cgs).</div>`,
    },
    {
      title: "Dependencia con la frecuencia ε(ω)",
      viz: "epsOmega",
      body: `
<div class="eq">Lorentz: ε(ω) = ε<sub>∞</sub> + (<i>Ne</i>²/<i>m</i>ε₀) / (ω₀² − ω² − <i>i</i>γω)</div>
<p>Resonancias iónicas (IR) y electrónicas (UV) sobre el fondo ε<sub>∞</sub>.</p>
<div class="eq">Debye: ε(ω) = ε<sub>∞</sub> + (ε<sub>s</sub> − ε<sub>∞</sub>)/(1 − <i>i</i>ωτ)</div>
<p>Relajación de dipolos permanentes o defectos dipolares (microondas).</p>
<div class="eq">Lyddane–Sachs–Teller: ω<sub>LO</sub>²/ω<sub>TO</sub>² = ε<sub>s</sub>/ε<sub>∞</sub></div>
<p>Vincula los fonones ópticos con la constante estática: si ω<sub>TO</sub> → 0 (<b>modo blando</b>), ε<sub>s</sub> → ∞. Entre ω<sub>TO</sub> y ω<sub>LO</sub>, ε &lt; 0 y el cristal refleja casi todo: banda <b>Reststrahlen</b>.</p>`,
    },
    {
      title: "Ferroeléctricos: polarización espontánea",
      viz: "hysteresis",
      body: `
<ul>
<li><span class="hl">Histéresis:</span> cada dominio tiene <i class="v">P<sub>s</sub></i>. Tras polarizar retienen una <b>polarización remanente</b> <i class="v">P<sub>r</sub></i> ≠ 0 con <i class="v">E</i> = 0, que se invierte con el <b>campo coercitivo</b> <i class="v">E<sub>c</sub></i>.</li>
<li><span class="hl">Simetría y <i>T<sub>c</sub></i>:</span> sobre <i class="v">T<sub>c</sub></i> el cristal es <b>paraeléctrico y centrosimétrico</b>. Ejemplos: BaTiO₃, PbTiO₃, KDP.</li>
</ul>
<div class="eq">Curie–Weiss: ε<sub>r</sub> ≈ χ<sub>e</sub> = <i>C</i>/(<i>T</i> − <i>T</i>₀) &nbsp;(<i>T</i> > <i>T<sub>c</sub></i>)</div>
<p>Válida cerca de <i class="v">T<sub>c</sub></i> (ε<sub>r</sub> ≫ 1); diverge al acercarse a <i class="v">T</i>₀ ≲ <i class="v">T<sub>c</sub></i>.</p>`,
    },
    {
      title: "Mecanismo estructural: la perovskita BaTiO₃",
      viz: "perovskite",
      body: `
<ul>
<li><span class="hb">Fase cúbica, <i>T</i> > 120 °C</span> (paraeléctrica, Pm3̄m): alta simetría; los centros de carga positiva y negativa coinciden ⇒ <i class="v">P<sub>s</sub></i> = 0.</li>
<li><span class="hl">Fase tetragonal, <i>T</i> &lt; 120 °C</span> (ferroeléctrica): el catión Ti⁴⁺ se desplaza respecto al octaedro de O²⁻, rompiendo la simetría de inversión ⇒ <i class="v">P<sub>s</sub></i> ≠ 0.</li>
</ul>
<p><b>Perspectiva electrónica:</b></p>
<ul>
<li><b>Modelo de Penn:</b> ε<sub>∞</sub> ≈ 1 + (ħω<sub>p</sub>/<i class="v">E<sub>g</sub></i>)². Un gap menor facilita transiciones virtuales y eleva ε<sub>r</sub>, pero aumenta la fuga por túnel: <b>compromiso high-κ</b>, ε<sub>r</sub>↑ ⇔ <i class="v">E<sub>g</sub></i>↓.</li>
<li><b>Hibridación d⁰:</b> en perovskitas, el enlace covalente entre los orbitales vacíos Ti 3d⁰ y los llenos O 2p⁶ <b>estabiliza</b> el desplazamiento polar (Cohen, 1992).</li>
<li><b>Fase de Berry:</b> en cristales periódicos <i class="v">P<sub>s</sub></i> se define por el desplazamiento de los <b>centros de Wannier</b> de las bandas ocupadas (King-Smith y Vanderbilt, 1993).</li>
</ul>`,
    },
    {
      title: "Teoría de Landau y modo blando",
      body: `
<div class="eq"><i>F</i>(<i>P</i>,<i>T</i>) = <i>F</i>₀ + ½<i>a</i>(<i>T</i>−<i>T</i>₀)<i>P</i>² + ¼<i>bP</i>⁴ + ⅙<i>cP</i>⁶ − <i>EP</i></div>
<ul>
<li><b><i>b</i> > 0</b>: transición <b>continua</b> (2.º orden), <i class="v">T<sub>c</sub></i> = <i class="v">T</i>₀.</li>
<li><b><i>b</i> &lt; 0, <i>c</i> > 0</b>: transición de <b>primer orden</b>, <i class="v">T<sub>c</sub></i> > <i class="v">T</i>₀, como en el <b>BaTiO₃</b>.</li>
</ul>
<div class="eq">Modo blando: ω<sub>TO</sub>² ∝ (<i>T</i> − <i>T</i>₀)</div>
<p>En los ferroeléctricos <b>displacivos</b>, un fonón óptico transversal se ablanda al enfriar. Por LST, ω<sub>TO</sub> → 0 implica ε<sub>s</sub> → ∞ y la distorsión se «congela» (Cochran, 1960).</p>
<p>Sobre <i class="v">T<sub>c</sub></i>, <i class="v">F</i>(<i class="v">P</i>) tiene un mínimo en <i class="v">P</i> = 0 (paraeléctrico); bajo <i class="v">T<sub>c</sub></i> aparecen dos mínimos ±<i class="v">P<sub>s</sub></i>: ruptura espontánea de simetría.</p>`,
    },
    {
      title: "Dominios y acoplamientos",
      body: `
<ul>
<li>Un cristal <b>monodominio</b> genera cargas superficiales ±σ<sub>b</sub> y un <b>campo despolarizante</b> <i class="v">E<sub>d</sub></i> con alto costo electrostático.</li>
<li>Se divide en <b>dominios</b> separados por <b>paredes de 180° y 90°</b> (en tetragonales), de ~1–2 nm de espesor, que minimizan la energía electrostática y elástica a costa de energía interfacial.</li>
</ul>
<div class="eq">Δ<i>P<sub>i</sub></i> = <i>d<sub>ijk</sub></i>σ<sub><i>jk</i></sub> + <i>p<sub>i</sub></i>Δ<i>T</i></div>
<p>Toda fase ferroeléctrica es a la vez <b>piezoeléctrica</b> (<i class="v">d<sub>ijk</sub></i>) y <b>piroeléctrica</b> (<i class="v">p<sub>i</sub></i> = ∂<i class="v">P<sub>s</sub></i>/∂<i class="v">T</i>).</p>
<div class="note g"><b>Aplicaciones:</b> capacitores cerámicos multicapa (MLCC), memorias no volátiles (FeRAM/FeFET con HfO₂), sensores piroeléctricos y actuadores piezoeléctricos.</div>
<div class="note y"><b>Síntesis:</b> un dieléctrico responde linealmente con desplazamientos de carga; un ferroeléctrico sufre una inestabilidad de red (ω<sub>TO</sub> → 0) que rompe la simetría de inversión y genera <i class="v">P<sub>s</sub></i>.</div>`,
    },
  ],
  formulas: [
    ["Constitutivas", "<b>P</b> = ε₀χ<sub>e</sub><b>E</b>, &nbsp;ε<sub>r</sub> = 1 + χ<sub>e</sub>"],
    ["Campo de Lorentz", "<b>E</b><sub>loc</sub> = <b>E</b> + <b>P</b>/3ε₀"],
    ["Clausius–Mossotti", "(ε<sub>r</sub>−1)/(ε<sub>r</sub>+2) = Σ<i>N<sub>j</sub></i>α<sub><i>j</i></sub>/3ε₀"],
    ["Debye", "ε = ε<sub>∞</sub> + (ε<sub>s</sub>−ε<sub>∞</sub>)/(1 − <i>i</i>ωτ)"],
    ["LST", "ω<sub>LO</sub>²/ω<sub>TO</sub>² = ε<sub>s</sub>/ε<sub>∞</sub>"],
    ["Curie–Weiss", "ε<sub>r</sub> ≈ <i>C</i>/(<i>T</i> − <i>T</i>₀)"],
    ["Landau ferroeléctrico", "<i>F</i> = ½<i>a</i>(<i>T</i>−<i>T</i>₀)<i>P</i>² + ¼<i>bP</i>⁴ + ⅙<i>cP</i>⁶ − <i>EP</i>"],
    ["Modo blando", "ω<sub>TO</sub>² ∝ (<i>T</i> − <i>T</i>₀)"],
    ["Penn", "ε<sub>∞</sub> ≈ 1 + (ħω<sub>p</sub>/<i>E<sub>g</sub></i>)²"],
  ],
  questions: [
    { q: "De los 32 grupos puntuales cristalinos, ¿cuántos tienen un eje polar y admiten polarización espontánea (piroeléctricos)?", o: ["10 grupos", "21 grupos", "20 grupos", "Los 32 grupos"], a: 0, e: "21 carecen de centro de inversión, 20 son piezoeléctricos y 10 son polares (piroeléctricos). Los ferroeléctricos son un subconjunto de estos." },
    { q: "La jerarquía correcta entre clases de materiales es:", o: ["Ferroeléctricos ⊂ piroeléctricos ⊂ piezoeléctricos", "Piezoeléctricos ⊂ ferroeléctricos ⊂ piroeléctricos ⊂ dieléctricos", "Dieléctricos ⊂ ferroeléctricos ⊂ piezoeléctricos", "Piroeléctricos ⊂ ferroeléctricos ⊂ piezoeléctricos"], a: 0, e: "Todo ferroeléctrico es piroeléctrico y piezoeléctrico, y todos ellos son dieléctricos; no todo piezoeléctrico es ferroeléctrico (p. ej. el cuarzo)." },
    { q: "¿Qué distingue a un ferroeléctrico de un piroeléctrico cualquiera?", o: ["Que su polarización espontánea se invierte con un campo externo", "Que no tiene polarización espontánea en ausencia de campo", "Que es conductor y deja pasar corriente continua", "Que es centrosimétrico, con centro de inversión"], a: 0, e: "Un piroeléctrico tiene P<sub>s</sub> que cambia con T; el ferroeléctrico además la puede revertir con un campo eléctrico (histéresis)." },
    { q: "La relación entre ε<sub>r</sub> y χ<sub>e</sub> es:", o: ["ε<sub>r</sub> = 1 + χ<sub>e</sub>", "ε<sub>r</sub> = χ<sub>e</sub>", "ε<sub>r</sub> = 1/χ<sub>e</sub>", "ε<sub>r</sub> = 1/(1 + χ<sub>e</sub>)"], a: 0, e: "De D = ε₀E + P = ε₀(1 + χ<sub>e</sub>)E." },
    { q: "Ordena los mecanismos de polarización según la región de frecuencias en que dejan de responder, de menor a mayor:", o: ["Dipolar (microondas) → iónica (IR) → electrónica (UV)", "Electrónica (microondas) → iónica (IR) → dipolar (UV)", "Iónica (microondas) → dipolar (IR) → electrónica (UV)", "Todas dejan de responder a la vez, en el ultravioleta lejano"], a: 0, e: "Rotar dipolos es lento, mover iones es intermedio y desplazar nubes electrónicas es lo más rápido." },
    { q: "El campo local de Lorentz que siente un átomo en una red cúbica es:", o: ["E<sub>loc</sub> = E + P/3ε₀", "E<sub>loc</sub> = E", "E<sub>loc</sub> = E − 2P/3ε₀", "E<sub>loc</sub> = P/ε₀"], a: 0, e: "La contribución de la cavidad de Lorentz es P/3ε₀ y la de los dipolos dentro de la cavidad se anula por simetría cúbica." },
    { q: "La relación de Clausius–Mossotti conecta:", o: ["La constante dieléctrica con las polarizabilidades atómicas", "La conductividad con la movilidad de los portadores", "ε<sub>s</sub> con ε<sub>∞</sub> y las frecuencias de los fonones ópticos", "La polarización espontánea con la temperatura"], a: 0, e: "(ε<sub>r</sub>−1)/(ε<sub>r</sub>+2) = ΣN<sub>j</sub>α<sub>j</sub>/3ε₀, con N<sub>j</sub> las densidades y α<sub>j</sub> las polarizabilidades. Es exacta en redes cúbicas, donde vale el campo de Lorentz." },
    { q: "La «catástrofe de polarización» ocurre cuando:", o: ["ΣN<sub>j</sub>α<sub>j</sub> = 3ε₀, de modo que ε<sub>r</sub> → ∞", "ΣN<sub>j</sub>α<sub>j</sub> = 0, de modo que ε<sub>r</sub> = 1", "El material se vuelve conductor metálico", "La frecuencia supera la de resonancia"], a: 0, e: "Con ε<sub>r</sub> → ∞ una fluctuación dispara una polarización espontánea. El campo local realimenta la polarización: la misma estructura χ₀/(1 − λχ₀) del campo de Weiss." },
    { q: "La relación de Lyddane–Sachs–Teller es:", o: ["ω<sub>LO</sub>²/ω<sub>TO</sub>² = ε<sub>s</sub>/ε<sub>∞</sub>", "ω<sub>LO</sub> = ω<sub>TO</sub> siempre", "ε<sub>s</sub> = ε<sub>∞</sub> en todo cristal iónico", "ω<sub>TO</sub>²/ω<sub>LO</sub>² = ε<sub>s</sub>/ε<sub>∞</sub>"], a: 0, e: "Si ω<sub>TO</sub> → 0 (modo blando), ε<sub>s</sub> → ∞: conexión directa con la ferroelectricidad displaciva." },
    { q: "El modelo de Debye ε(ω) = ε<sub>∞</sub> + (ε<sub>s</sub> − ε<sub>∞</sub>)/(1 − iωτ) describe:", o: ["La relajación de dipolos permanentes", "Una resonancia electrónica en el ultravioleta", "La conducción de electrones libres (Drude)", "La resonancia iónica en el IR"], a: 0, e: "Describe dipolos permanentes o defectos dipolares, típicamente en microondas. Es una relajación sin resonancia, con tiempo característico τ. Las resonancias se describen con osciladores de Lorentz." },
    { q: "La banda Reststrahlen de un cristal iónico está entre ω<sub>TO</sub> y ω<sub>LO</sub>. Ahí:", o: ["ε es negativa y el cristal refleja casi toda la radiación", "ε es máxima y positiva, y el cristal es transparente a la radiación", "ε = 1 y el cristal se comporta como el vacío", "No hay fonones ópticos"], a: 0, e: "Con ε < 0 la onda no se propaga y se refleja: «rayos residuales»." },
    { q: "Un ferroeléctrico, después de polarizarlo y quitar el campo, conserva:", o: ["Una polarización remanente P<sub>r</sub> ≠ 0", "P = 0, sin remanencia", "Una polarización ∝ T", "Una conductividad metálica"], a: 0, e: "P<sub>r</sub> solo se invierte superando el campo coercitivo E<sub>c</sub>. Es el ciclo de histéresis P–E, base de las memorias FeRAM." },
    { q: "Sobre T<sub>c</sub>, un ferroeléctrico como el BaTiO₃ es:", o: ["Paraeléctrico y centrosimétrico", "Ferroeléctrico, con P<sub>s</sub> máxima", "Metálico y con alta conductividad", "Antiferroeléctrico obligatoriamente"], a: 0, e: "La constante dieléctrica sigue una ley de Curie–Weiss, ε<sub>r</sub> ≈ C/(T − T₀), y diverge al acercarse a T₀ ≲ T<sub>c</sub>." },
    { q: "En el BaTiO₃, la transición a la fase ferroeléctrica tetragonal (≈ 120 °C) se debe a que:", o: ["El Ti⁴⁺ se desplaza respecto al octaedro de O²⁻", "El Ba²⁺ pierde un electrón", "Los oxígenos adquieren momento magnético", "La celda se vuelve cúbica y centrosimétrica"], a: 0, e: "Ese desplazamiento rompe la simetría de inversión. En la fase cúbica Pm3̄m los centros de carga coinciden; en la tetragonal se separan y aparece P<sub>s</sub>." },
    { q: "Según la teoría de Landau del ferroeléctrico F = ½a(T−T₀)P² + ¼bP⁴ + ⅙cP⁶, el BaTiO₃ tiene transición de primer orden porque:", o: ["b < 0 y c > 0", "b > 0 con c arbitrario", "c < 0 y b < 0", "a no depende de T"], a: 0, e: "Con b < 0 y c > 0 resulta T<sub>c</sub> > T₀ con salto de P. Con b > 0 la transición es continua y T<sub>c</sub> = T₀." },
    { q: "En un ferroeléctrico displacivo, el «modo blando» es:", o: ["Un fonón óptico transversal cuya frecuencia cae al enfriar", "Un fonón acústico longitudinal cuya frecuencia aumenta al enfriar", "Un magnón de baja energía de la subred de Ti", "Un plasmón de los electrones de conducción"], a: 0, e: "Su frecuencia sigue ω<sub>TO</sub>² ∝ (T − T₀). Por LST, ω<sub>TO</sub> → 0 implica ε<sub>s</sub> → ∞ y la distorsión se congela (Cochran)." },
    { q: "El modelo de Penn ε<sub>∞</sub> ≈ 1 + (ħω<sub>p</sub>/E<sub>g</sub>)² implica el «compromiso high-κ»:", o: ["Un gap menor eleva ε<sub>r</sub> pero aumenta la fuga por túnel", "Un gap mayor eleva ε<sub>r</sub> y además reduce la fuga por túnel", "ε<sub>r</sub> no depende del gap, solo de la frecuencia de plasma", "Los metales tienen ε<sub>r</sub> pequeño"], a: 0, e: "En transistores se buscan dieléctricos con ε alta y gap suficiente para no tener fugas." },
    { q: "En las perovskitas ferroeléctricas, el desplazamiento polar se estabiliza por:", o: ["La hibridación covalente Ti 3d–O 2p", "El momento magnético de los iones Ti⁴⁺", "La repulsión electrostática pura entre iones", "Los electrones libres de la banda de conducción"], a: 0, e: "Hibridan los orbitales Ti 3d⁰ vacíos con los O 2p⁶ llenos. Es el análisis de Cohen (1992): sin esa covalencia la fase cúbica sería estable." },
    { q: "En la teoría moderna, la polarización espontánea de un cristal periódico se define mediante:", o: ["La fase de Berry de las bandas ocupadas", "La suma de cargas por posición dentro de la celda", "El número de dominios", "La constante de Curie"], a: 0, e: "Equivale al desplazamiento de los centros de Wannier de las bandas ocupadas. El dipolo de una celda depende de su elección; la formulación de King-Smith y Vanderbilt resuelve esa ambigüedad." },
    { q: "Un ferroeléctrico forma dominios porque:", o: ["Así reduce la energía del campo despolarizante", "Las paredes de dominio bajan la energía", "Así aumenta su campo despolarizante", "Los dominios lo vuelven conductor"], a: 0, e: "Un monodominio crea cargas superficiales y un campo despolarizante costoso; los dominios reducen esa energía a cambio de energía de pared. En tetragonales hay paredes de 180° y 90°, de ~1–2 nm de espesor." },
    { q: "Toda fase ferroeléctrica es también:", o: ["Piezoeléctrica y piroeléctrica", "Ferromagnética y antiferroeléctrica", "Superconductora", "Centrosimétrica y no piezoeléctrica"], a: 0, e: "ΔP<sub>i</sub> = d<sub>ijk</sub>σ<sub>jk</sub> + p<sub>i</sub>ΔT: responde a esfuerzos y a cambios de temperatura." },
    { q: "¿Qué material se usa en las memorias ferroeléctricas modernas tipo FeFET?", o: ["HfO₂", "Cobre", "Silicio puro", "MgB₂"], a: 0, e: "El HfO₂ ferroeléctrico es compatible con la fabricación CMOS." },
  ],
});
