addTopic({
  id: "ferro",
  title: "Ferromagnetismo",
  icon: "🧲",
  color: "#e1a158",
  day: 2,
  source: "Ferromagnetismo_presentacion.pdf (Gutiérrez, Cucaita; Kittel caps. 14–15)",
  cards: [
    {
      title: "La pregunta: níquel contra cobre",
      body: `
<table class="t">
<tr><th>Níquel, Z = 28</th><th>Cobre, Z = 29</th></tr>
<tr><td>Ferromagnético: <i class="v">M<sub>s</sub></i> ≠ 0 con <i class="v">B</i> = 0 bajo <i class="v">T<sub>c</sub></i> = 627 K</td><td>Diamagnético: χ<sub>M</sub> ≈ −5,5×10⁻⁶ cm³/mol</td></tr>
<tr><td><i class="v">n<sub>B</sub></i> = 0,606 μ<sub>B</sub> por átomo (<b>no entero</b>)</td><td>Sin orden magnético a ninguna <i class="v">T</i></td></tr>
<tr><td>Sobre <i class="v">T<sub>c</sub></i>: χ = <i class="v">C</i>/(<i class="v">T</i>−θ)</td><td>χ casi independiente de <i class="v">T</i></td></tr>
</table>
<p class="hl">Un electrón de diferencia cambia el signo de χ y la existencia de orden.</p>
<p>La exposición responde en cinco pasos: respuesta magnética de los electrones (Curie, Pauli, diamagnetismo), orden espontáneo (campo medio y canje), ferromagnetismo de bandas (Kittel 14.6), excitaciones (magnones) y un mapa general.</p>`,
    },
    {
      title: "Por qué el magnetismo es cuántico",
      body: `
<p><b>Bohr–van Leeuwen:</b> en mecánica clásica la función de partición no depende del potencial vector, así que <i class="v">M</i> = −∂<i class="v">F</i>/∂<i class="v">B</i> = 0.</p>
<div class="eq">ℋ = ℋ₀ + μ<sub>B</sub>(<b>L</b> + <i>g</i><b>S</b>)·<b>B</b> + (<i>e</i>²<i>B</i>²/8<i>mc</i>²) Σ(<i>x<sub>i</sub></i>² + <i>y<sub>i</sub></i>²)</div>
<ol>
<li><b>Curie</b>: primer orden μ<sub>B</sub><i class="v">B</i>⟨0|<i class="v">L<sub>z</sub></i> + <i class="v">gS<sub>z</sub></i>|0⟩.</li>
<li><b>Van Vleck</b>: segundo orden, −Σ|⟨<i class="v">n</i>|μ<sub>B</sub><i class="v">B</i>(<i class="v">L<sub>z</sub></i>+<i class="v">gS<sub>z</sub></i>)|0⟩|²/(<i class="v">E<sub>n</sub></i>−<i class="v">E</i>₀) ⇒ χ > 0.</li>
<li><b>Langevin</b>: ⟨0|Σ(<i class="v">x</i>²+<i class="v">y</i>²)|0⟩ ⇒ χ &lt; 0.</li>
</ol>
<p>Con χ = −(1/<i class="v">V</i>)∂²<i class="v">F</i>/∂<i class="v">B</i>²: la energía que <b>baja</b> con <i class="v">B</i>² da χ > 0; la que <b>sube</b>, χ &lt; 0.</p>
<div class="note">Curie con momentos localizados: <i class="v">M</i>/<i class="v">M<sub>s</sub></i> = <i class="v">B<sub>J</sub></i>(<i class="v">x</i>), χ = <i class="v">Np</i>²μ<sub>B</sub>²/3<i class="v">k<sub>B</sub>T</i> = <i class="v">C</i>/<i class="v">T</i>. En iones 3d ajusta solo espín: el campo cristalino bloquea el momento orbital. Cu²⁺ (3d⁹) sí es Curie; el <b>metal</b> Cu tiene iones Cu⁺ (3d¹⁰), capa llena, sin momento.</div>`,
    },
    {
      title: "¿Curie o Pauli? Lo decide la estadística",
      body: `
<p>Electrones de conducción: el campo corre las subbandas en ∓μ<sub>B</sub><i class="v">B</i> y el potencial químico es común.</p>
<div class="eq">χ = μ<sub>B</sub>² ∫ <i>D</i>(ε)(−∂<i>f</i>/∂ε) dε</div>
<ul>
<li><i class="v">k<sub>B</sub>T</i> ≪ ε<sub>F</sub> (metal): χ<sub>P</sub> = μ<sub>B</sub>²<i class="v">D</i>(ε<sub>F</sub>) = 3<i class="v">N</i>μ<sub>B</sub>²/2ε<sub>F</sub>, pequeño y casi constante.</li>
<li><i class="v">k<sub>B</sub>T</i> ≫ ε<sub>F</sub> (clásico): χ = <i class="v">N</i>μ<sub>B</sub>²/<i class="v">k<sub>B</sub>T</i>, vuelve a ser Curie.</li>
</ul>
<p>En metales <i class="v">T<sub>F</sub></i> ∼ 10⁴–10⁵ K (Cu: 8,2×10⁴ K): a 300 K, <i class="v">k<sub>B</sub>T</i>/ε<sub>F</sub> ≈ 4×10⁻³ ⇒ <b>siempre Pauli</b>. Solo la fracción ∼ <i class="v">T</i>/<i class="v">T<sub>F</sub></i> cerca de ε<sub>F</sub> puede invertir su espín:</p>
<div class="eq">χ<sub>P</sub>/χ<sub>Curie</sub> = (3/2)(<i>T</i>/<i>T<sub>F</sub></i>) ∼ 10⁻²</div>
<div class="note y"><b>Pregunta de fondo:</b> ¿el electrón que lleva el momento está <b>localizado</b> (nivel atómico ⇒ Curie) o en una <b>banda degenerada</b> (⇒ Pauli)?</div>`,
    },
    {
      title: "Un metal real: ¿por qué el cobre es diamagnético?",
      body: `
<div class="eq">χ<sub>metal</sub> = χ<sub>P</sub> (> 0) + χ<sub>Landau</sub> (= −⅓χ<sub>P</sub>) + χ<sub>ion</sub> (&lt; 0)</div>
<p>Datos del Cu (cgs): ε<sub>F</sub> = 7,0 eV, <i class="v">N</i> = 8,47×10²² cm⁻³, <i class="v">V<sub>m</sub></i> = 7,09 cm³/mol, χ<sup>exp</sup> = −5,5×10⁻⁶ cm³/mol.</p>
<ol>
<li>χ<sub>P</sub> = 3<i class="v">N</i>μ<sub>B</sub>²/2ε<sub>F</sub> = 9,7×10⁻⁷ (por cm³) → ×<i class="v">V<sub>m</sub></i> → <b>+6,9×10⁻⁶</b> cm³/mol</li>
<li>χ<sub>L</sub> = −⅓χ<sub>P</sub> = <b>−2,3×10⁻⁶</b></li>
<li>χ<sub>ion</sub> = χ<sup>exp</sup> − (χ<sub>P</sub> + χ<sub>L</sub>) = <b>−10,1×10⁻⁶</b></li>
</ol>
<div class="note y"><b>Lección:</b> en el Cu el <b>signo lo fija la contribución iónica</b> (Cu⁺, 28 electrones, nube grande): no hay momentos libres (Curie) ni inestabilidad de Stoner. En Na, K, Al domina Pauli (χ > 0).</div>
<div class="note"><b>Ejercicio (Kittel 14.1), hidrógeno:</b> ψ = (π<i class="v">a</i>₀³)<sup>−1/2</sup>e<sup>−<i>r</i>/<i>a</i>₀</sup> ⇒ ⟨<i class="v">r</i>²⟩ = 3<i class="v">a</i>₀², ⟨<i class="v">x</i>²+<i class="v">y</i>²⟩ = 2<i class="v">a</i>₀² ⇒ χ<sub>M</sub> = −<i class="v">N<sub>A</sub>e</i>²<i class="v">a</i>₀²/2<i class="v">mc</i>² = <b>−2,36×10⁻⁶ cm³/mol</b>. He: −1,7×10⁻⁶ (medido −1,9×10⁻⁶). |χ<sub>dia</sub>| crece con el tamaño de la nube, no con la energía.</div>`,
    },
    {
      title: "Campo molecular de Weiss y Curie–Weiss",
      body: `
<p>Cada momento siente el campo aplicado más uno proporcional a <i class="v">M</i> (Kittel 15.1–15.4):</p>
<div class="eq"><i>B<sub>E</sub></i> = λ<i>M</i>,&nbsp;&nbsp; <i>M</i> = (<i>C</i>/<i>T</i>)(<i>B</i>₀ + λ<i>M</i>) ⇒ χ = <i>C</i>/(<i>T</i> − <i>T<sub>c</sub></i>),&nbsp; <i>T<sub>c</sub></i> = <i>C</i>λ</div>
<ul>
<li>1/χ: paramagneto <i class="v">T</i>/<i class="v">C</i> (por el origen); ferro (<i class="v">T</i>−<i class="v">T<sub>c</sub></i>)/<i class="v">C</i> (corta en +<i class="v">T<sub>c</sub></i>); antiferro (<i class="v">T</i>+θ)/2<i class="v">C</i> (corta en −θ). Las tres rectas tienen la misma pendiente (misma <i class="v">C</i>); el <b>corte</b> distingue.</li>
<li>Estructura de realimentación: χ = χ₀/(1 − λχ₀), diverge si λχ₀ = 1. Reaparece en Stoner (χ₀ = χ<sub>P</sub>) y en la catástrofe de polarización de los ferroeléctricos (λ = 4π/3).</li>
<li>Experimentalmente, cerca de <i class="v">T<sub>c</sub></i>: χ ∝ (<i class="v">T</i>−<i class="v">T<sub>c</sub></i>)<sup>−γ</sup> con <span class="hl">γ ≈ 1,33</span>, no 1 (Kittel tabla 15.1).</li>
</ul>`,
    },
    {
      title: "De Heisenberg al campo medio (y su límite)",
      viz: "ising",
      body: `
<div class="eq">ℋ = −2<i>J</i> Σ<sub>⟨<i>ij</i>⟩</sub> <b>S</b><sub><i>i</i></sub>·<b>S</b><sub><i>j</i></sub> + <i>g</i>μ<sub>B</sub><i>B</i> Σ <i>S<sub>i</sub><sup>z</sup></i></div>
<p>Aproximación de campo medio: <b>S</b><sub><i>i</i></sub>·<b>S</b><sub><i>j</i></sub> → <b>S</b><sub><i>i</i></sub>·⟨<b>S</b>⟩ + ⟨<b>S</b>⟩·<b>S</b><sub><i>j</i></sub> − ⟨<b>S</b>⟩²: se desprecian las fluctuaciones correlacionadas. Con <i class="v">z</i> vecinos:</p>
<div class="eq"><i>k<sub>B</sub>T<sub>c</sub></i> = 2<i>zJS</i>(<i>S</i>+1)/3</div>
<p>Fe (bcc, <i class="v">z</i> = 8, <i class="v">S</i> = 1): el campo medio da <i class="v">J</i> ≈ 8,4 meV (Kittel cita 11,9 meV).</p>
<div class="note r"><b>El campo medio sobrestima <i>T<sub>c</sub></i>.</b> Para <i class="v">S</i> = ½, Rushbrooke y Wood dan <i class="v">k<sub>B</sub>T<sub>c</sub></i>/<i class="v">zJ</i> = 0,28; 0,325; 0,346 (sc, bcc, fcc) frente a 0,5. En el Ising 2D cuadrado, Onsager da <i class="v">T<sub>c</sub></i> = 2,27 <i class="v">J</i>/<i class="v">k<sub>B</sub></i>, mientras el campo medio predice 4<i class="v">J</i>: un 76 % de exceso.</div>`,
    },
    {
      title: "Imanación espontánea: la ecuación autoconsistente",
      viz: "meanField",
      body: `
<p>Bajo <i class="v">T<sub>c</sub></i>, la función de Brillouin con <i class="v">B</i> → <i class="v">B<sub>E</sub></i>:</p>
<div class="eq"><i>m</i> = <i>B<sub>J</sub></i>( (3<i>J</i>/(<i>J</i>+1)) · <i>m</i>/<i>t</i> ),&nbsp;&nbsp; <i>m</i> = <i>M</i>/<i>M<sub>s</sub></i>(0),&nbsp; <i>t</i> = <i>T</i>/<i>T<sub>c</sub></i></div>
<p>Para <i class="v">S</i> = ½: <span class="hl"><i>m</i> = tanh(<i>m</i>/<i>t</i>)</span> (Kittel 15.8).</p>
<ul>
<li>La pendiente de tanh(<i class="v">m</i>/<i class="v">t</i>) en el origen es 1/<i class="v">t</i>.</li>
<li><i class="v">t</i> > 1: solo <i class="v">m</i> = 0.</li>
<li><i class="v">t</i> = 1: tangencia ⇒ define <i class="v">T<sub>c</sub></i>.</li>
<li><i class="v">t</i> &lt; 1: aparece <i class="v">m</i> ≠ 0 (y −<i class="v">m</i>: dos dominios posibles).</li>
</ul>
<p>Los datos del Ni siguen la curva <i class="v">S</i> = ½ (Kittel fig. 15.4).</p>`,
    },
    {
      title: "¿Qué tan grande es el campo de Weiss del hierro?",
      body: `
<p>Datos: <i class="v">T<sub>c</sub></i> = 1043 K, <i class="v">g</i> = 2, <i class="v">S</i> = 1, <i class="v">M<sub>s</sub></i>(0) = 1740 G, <i class="v">N</i> = 8,49×10²² cm⁻³.</p>
<ol>
<li><i class="v">C</i> = <i class="v">Ng</i>²<i class="v">S</i>(<i class="v">S</i>+1)μ<sub>B</sub>²/3<i class="v">k<sub>B</sub></i> ≈ 0,14 K</li>
<li>λ = <i class="v">T<sub>c</sub></i>/<i class="v">C</i> ≈ 7×10³ (Kittel: ≈ 5000)</li>
<li><i class="v">B<sub>E</sub></i> = λ<i class="v">M<sub>s</sub></i> ≈ 10⁷ G = <b>10³ T</b></li>
<li>Dipolar entre vecinos: μ<sub>B</sub>/<i class="v">a</i>³ ≈ 10³ G; μ<sub>B</sub>²/<i class="v">a</i>³<i class="v">k<sub>B</sub></i> ≈ 0,04 K</li>
<li>Campo de Lorentz (λ = 4π/3): <i class="v">T<sub>c</sub></i> = (4π/3)<i class="v">C</i> ≈ 0,6 K</li>
</ol>
<div class="note y"><b>Conclusión:</b> el campo de Weiss es ∼10⁴ veces mayor que cualquier campo dipolar. No es un campo magnético real, sino una interacción <b>electrostática</b> dependiente del espín: el <b>canje</b>.</div>`,
    },
    {
      title: "Origen del canje: Coulomb + antisimetría",
      body: `
<div class="eq">Ψ<sub>S,T</sub> = (1/√2)[φ<sub>a</sub>(1)φ<sub>b</sub>(2) ± φ<sub>b</sub>(1)φ<sub>a</sub>(2)] χ<sub>S=0,1</sub></div>
<p>La parte espacial del <b>triplete</b> (antisimétrica) se anula si <b>r</b>₁ = <b>r</b>₂: los electrones de espín paralelo se evitan y su repulsión de Coulomb es menor.</p>
<div class="eq"><i>E<sub>S</sub></i> − <i>E<sub>T</sub></i> = 2<i>J</i> ⇒ ℋ<sub>espín</sub> = cte − 2<i>J</i> <b>S</b>₁·<b>S</b>₂</div>
<ul>
<li><span class="hg"><i>J</i> > 0:</span> triplete → ferromagnetismo. <span class="hr"><i>J</i> &lt; 0:</span> singlete → antiferromagnetismo.</li>
<li>Es el mismo mecanismo de la <b>1.ª regla de Hund</b> dentro del átomo.</li>
<li>En sólidos suele ser indirecto: <b>superintercambio</b> (<i class="v">J</i> ∼ −2<i class="v">t</i>²/<i class="v">U</i>, MnO), <b>RKKY</b> (tierras raras), <b>doble intercambio</b> (manganitas), <b>itinerante</b> (Fe, Co, Ni).</li>
</ul>`,
    },
    {
      title: "Ferromagnetismo de bandas: el criterio de Stoner",
      body: `
<p>Modelo (Kittel 14.6): electrones libres; los de espín paralelo interactúan con −<i class="v">V</i> (canje). Cada espín ve su dispersión corrida. Minimizando la energía respecto a la polarización ζ = (<i class="v">N</i>₊−<i class="v">N</i>₋)/<i class="v">N</i>:</p>
<div class="eq"><i>M</i> = 3<i>N</i>μ²<i>B</i> / (2ε<sub>F</sub> − (3/2)<i>VN</i>),&nbsp; inestable si <i>V</i> > 4ε<sub>F</sub>/3<i>N</i></div>
<div class="eq">Criterio de Stoner: <i>I D<sub>σ</sub></i>(ε<sub>F</sub>) > 1,&nbsp;&nbsp; χ = χ<sub>P</sub>/(1 − <i>ID<sub>σ</sub></i>)</div>
<table class="t">
<tr><th>Cobre</th><th>Níquel</th></tr>
<tr><td>ε<sub>F</sub> en la banda <b>4s ancha</b>: <i class="v">D</i> ≈ 0,1 eV⁻¹</td><td>ε<sub>F</sub> <b>dentro de la banda 3d</b>, estrecha, con <i class="v">D</i> grande</td></tr>
<tr><td><i class="v">ID</i> ≪ 1: sin inestabilidad</td><td><i class="v">ID</i> ≈ 2 > 1: el canje desdobla las subbandas</td></tr>
<tr><td>χ<sub>P</sub> + χ<sub>L</sub> > 0 pequeña; domina χ<sub>ion</sub> &lt; 0 ⇒ <b>diamagnético</b></td><td><i class="v">n<sub>B</sub></i> = 0,54 (espín) + orbital ≈ 0,606 ⇒ <b>ferromagnético</b> hasta 627 K</td></tr>
</table>
<p class="hl">El electrón extra del Cu llena la banda 3d y saca a ε<sub>F</sub> de la zona de alta D(ε).</p>
<div class="note">Momentos no enteros (Fe 2,22; Co 1,72; Ni 0,606 μ<sub>B</sub>) son la firma del magnetismo <b>itinerante</b>: un modelo localizado daría números enteros de μ<sub>B</sub>.</div>`,
    },
    {
      title: "De los huecos a la imanación: aleación Ni–Cu",
      body: `
<div class="eq"><i>M<sub>s</sub></i>(0) = <i>n<sub>B</sub> N</i> μ<sub>B</sub></div>
<p>(a) Ni: ρ = 8,91 g/cm³, <i class="v">A</i> = 58,69 ⇒ <i class="v">N</i> = 9,14×10²² cm⁻³. Con 0,54 huecos en 3d↓ ⇒ <i class="v">M<sub>s</sub></i> = 458 G; con 0,606 ⇒ 514 G ≈ <b>510 G</b> (Kittel). La diferencia es el momento orbital.</p>
<p>(b) En Ni<sub>1−x</sub>Cu<sub>x</sub> (banda rígida), cada Cu aporta un electrón que llena un hueco 3d↓:</p>
<div class="eq"><i>n<sub>B</sub></i> ≈ 0,6 − <i>x</i>&nbsp; (pendiente −1, Slater–Pauling)</div>
<p>Se anula en <i class="v">x</i> ≈ 0,55–0,6. El <b>constantán</b> (Cu₅₅Ni₄₅) no es ferromagnético. La aleación pasa de ferro a paramagnética <b>sin cambiar de estructura</b>: solo cambia el llenado de la banda.</p>`,
    },
    {
      title: "Magnones: ondas de espín",
      body: `
<p>Semiclásico (Kittel 15.15–15.22): cada espín precesa en el campo de canje de sus vecinos.</p>
<div class="eq">ħω = 4<i>JS</i>(1 − cos <i>ka</i>) ≈ 2<i>JSa</i>²<i>k</i>² &nbsp;(ferro, cuadrático)</div>
<ul>
<li>Cada magnón es un <b>bosón</b> que baja <i class="v">S<sup>z</sup></i><sub>tot</sub> en una unidad. Para <i class="v">k</i> → 0 no cuesta energía (modo de Goldstone).</li>
<li>Antiferro: ħω ∝ |sen <i class="v">ka</i>|, <b>lineal</b> en <i class="v">k</i>.</li>
<li>En equilibrio, ocupación de Planck ⟨<i class="v">n<sub>k</sub></i>⟩ = 1/(e<sup>ħω/<i>k<sub>B</sub>T</i></sup> − 1), con <i class="v">D</i>(ω) ∝ ω<sup>1/2</sup>.</li>
</ul>
<div class="eq">Δ<i>M</i>/<i>M</i>(0) = (0,0587/<i>SQ</i>)(<i>k<sub>B</sub>T</i>/2<i>JS</i>)<sup>3/2</sup> &nbsp;(ley <i>T</i><sup>3/2</sup> de Bloch)</div>
<p>La imanación cae como <i class="v">T</i><sup>3/2</sup>, no exponencialmente como predice el campo medio. Se mide con <b>dispersión inelástica de neutrones</b>.</p>`,
    },
    {
      title: "¿Cómo llega un material a ser dia, para o ferro?",
      body: `
<p>¿Electrones desapareados? <b>No</b> → dia. <b>Sí</b> → ¿localizados (aislante, <i class="v">U</i> ≫ <i class="v">W</i>) o itinerantes (metal)? Localizados: signo de <i class="v">J</i> frente a <i class="v">k<sub>B</sub>T</i>. Itinerantes: ¿<i class="v">ID</i>(ε<sub>F</sub>) > 1?</p>
<table class="t">
<tr><th>Clase</th><th>χ</th><th>Ejemplos</th></tr>
<tr><td>Diamagnético</td><td>−<i class="v">NZe</i>²⟨<i class="v">r</i>²⟩/6<i class="v">mc</i>², &lt; 0, no depende de <i class="v">T</i></td><td>gases nobles, NaCl, Cu, Bi</td></tr>
<tr><td>Para. de Curie</td><td><i class="v">C</i>/<i class="v">T</i></td><td>sales de Gd, CuSO₄, O₂</td></tr>
<tr><td>Para. de Pauli</td><td>μ<sub>B</sub>²<i class="v">D</i>/(1−<i class="v">ID</i>), casi constante</td><td>Na, K, Al; Pd (realzado ×4,5)</td></tr>
<tr><td>Ferro localizado</td><td><i class="v">C</i>/(<i class="v">T</i>−<i class="v">T<sub>c</sub></i>) sobre <i class="v">T<sub>c</sub></i></td><td>EuO, Gd, CrBr₃</td></tr>
<tr><td>Ferro de bandas</td><td><i class="v">ID</i> > 1; <i class="v">n<sub>B</sub></i> no entero</td><td>Fe, Co, Ni</td></tr>
<tr><td>Antiferromagnético</td><td><i class="v">C</i>/(<i class="v">T</i>+θ); máximo en <i class="v">T<sub>N</sub></i></td><td>MnO, NiO, Cr</td></tr>
</table>
<div class="note">Conexiones: el superconductor es un <b>diamagneto perfecto</b> (<i class="v">B</i> = 0 ⇒ χ = −1/4π en cgs); la difracción de neutrones ve el orden magnético (MnO: celda doble); la resonancia de espín y la FMR miden <i class="v">g</i> y la anisotropía.</div>`,
    },
  ],
  formulas: [
    ["Curie–Weiss", "χ = <i>C</i>/(<i>T</i> − <i>T<sub>c</sub></i>), &nbsp;<i>T<sub>c</sub></i> = λ<i>C</i>"],
    ["Campo medio (Heisenberg)", "<i>k<sub>B</sub>T<sub>c</sub></i> = 2<i>zJS</i>(<i>S</i>+1)/3"],
    ["Autoconsistencia S = ½", "<i>m</i> = tanh(<i>m</i>/<i>t</i>)"],
    ["Canje", "<i>E<sub>S</sub></i> − <i>E<sub>T</sub></i> = 2<i>J</i>, &nbsp;ℋ = −2<i>J</i> <b>S</b>₁·<b>S</b>₂"],
    ["Stoner", "<i>ID</i>(ε<sub>F</sub>) > 1, &nbsp;χ = χ<sub>P</sub>/(1 − <i>ID</i>)"],
    ["Magnón ferro", "ħω = 4<i>JS</i>(1 − cos <i>ka</i>) ≈ 2<i>JSa</i>²<i>k</i>²"],
    ["Ley de Bloch", "Δ<i>M</i>/<i>M</i>(0) ∝ <i>T</i><sup>3/2</sup>"],
    ["Imanación de saturación", "<i>M<sub>s</sub></i> = <i>n<sub>B</sub>N</i>μ<sub>B</sub>"],
    ["Pauli/Curie", "χ<sub>P</sub>/χ<sub>Curie</sub> = (3/2)<i>T</i>/<i>T<sub>F</sub></i>"],
  ],
  questions: [
    { q: "El níquel (Z = 28) es ferromagnético y el cobre (Z = 29) es diamagnético. Según la exposición, la diferencia clave es que:", o: ["En Ni, ε<sub>F</sub> cae en la banda 3d estrecha y se cumple Stoner; en Cu la 3d está llena", "El Cu tiene momentos 3d localizados más grandes, pero orientados al azar por la agitación térmica", "En Ni la banda 3d está llena y en Cu queda un hueco que bloquea el canje", "El Cu también cumple Stoner, pero su temperatura de Curie es inferior a 1 K"], a: 0, e: "En Ni la banda 3d estrecha da una D(ε<sub>F</sub>) alta. El electrón extra del Cu llena la banda 3d y saca a ε<sub>F</sub> de la región de alta densidad de estados, a la banda 4s ancha: ID ≪ 1." },
    { q: "El momento por átomo del Ni es n<sub>B</sub> = 0,606 μ<sub>B</sub>, no entero. Esto indica que:", o: ["Su magnetismo es itinerante (de bandas)", "Hay un error experimental", "El Ni es ferrimagnético", "El momento orbital es nulo"], a: 0, e: "Fe 2,22, Co 1,72 y Ni 0,606 μ<sub>B</sub>: momentos fraccionarios son la firma de electrones en bandas parcialmente polarizadas, no de momentos localizados." },
    { q: "El cobre metálico es diamagnético porque:", o: ["El diamagnetismo de los iones Cu⁺ (3d¹⁰) supera a Pauli + Landau", "Los momentos de Curie de los iones Cu²⁺ se ordenan antiparalelos", "El diamagnetismo de Landau de los electrones libres supera a Pauli", "El Cu cumple el criterio de Stoner"], a: 0, e: "Los iones Cu⁺ tienen la capa 3d¹⁰ llena. χ<sub>P</sub> = +6,9, χ<sub>L</sub> = −2,3 y χ<sub>ion</sub> = −10,1 (×10⁻⁶ cm³/mol) dan el total medido −5,5×10⁻⁶." },
    { q: "En la teoría de campo medio de Weiss, el campo efectivo es B<sub>E</sub> = λM. La susceptibilidad sobre T<sub>c</sub> resulta:", o: ["χ = C/(T − T<sub>c</sub>), con T<sub>c</sub> = Cλ", "χ = C/T, con T<sub>c</sub> = 0", "χ = C/(T + T<sub>c</sub>), con T<sub>c</sub> = C/λ", "χ = λC/T², con T<sub>c</sub> = λ"], a: 0, e: "M = (C/T)(B₀ + λM) ⇒ M(T − Cλ) = CB₀." },
    { q: "Al graficar 1/χ frente a T, las rectas de un para, un ferro y un antiferro con la misma C:", o: ["Misma pendiente 1/C; difieren en el corte con el eje T", "Tienen pendientes distintas, pero todas pasan por el origen", "Son todas horizontales, con altura proporcional a 1/C", "Solo la del ferro es una recta; las otras dos son curvas"], a: 0, e: "La pendiente es 1/C y los cortes son 0, +T<sub>c</sub> y −θ; el signo del corte refleja si la interacción favorece el orden paralelo o antiparalelo." },
    { q: "Experimentalmente, cerca de T<sub>c</sub> la susceptibilidad de un ferromagneto sigue χ ∝ (T − T<sub>c</sub>)<sup>−γ</sup> con:", o: ["γ ≈ 1,33", "γ = 1 exactamente", "γ = 0,5", "γ = 3"], a: 0, e: "El campo medio predice γ = 1; las fluctuaciones cerca de T<sub>c</sub> cambian el exponente." },
    { q: "La estructura χ = χ₀/(1 − λχ₀), que diverge cuando λχ₀ = 1, aparece en:", o: ["Weiss, Stoner y la catástrofe de polarización ferroeléctrica", "Solo en el diamagnetismo de Langevin y en el de Landau", "El paramagnetismo de Pauli de electrones libres sin interacción", "La ley T<sup>3/2</sup> de Bloch y la dispersión cuadrática de magnones"], a: 0, e: "Aparece en el campo de Weiss, el criterio de Stoner y la catástrofe de polarización de los ferroeléctricos. Es una realimentación positiva: el campo interno proporcional a la respuesta amplifica la susceptibilidad." },
    { q: "En la aproximación de campo medio para el hamiltoniano de Heisenberg con z vecinos, T<sub>c</sub> vale:", o: ["k<sub>B</sub>T<sub>c</sub> = 2zJS(S+1)/3", "k<sub>B</sub>T<sub>c</sub> = zJ", "k<sub>B</sub>T<sub>c</sub> = JS", "k<sub>B</sub>T<sub>c</sub> = 2zJS²(S+1)/3"], a: 0, e: "Se reemplaza S<sub>i</sub>·S<sub>j</sub> por S<sub>i</sub>·⟨S⟩ + ⟨S⟩·S<sub>j</sub> − ⟨S⟩², despreciando las fluctuaciones correlacionadas." },
    { q: "En el modelo de Ising 2D en red cuadrada, ¿cómo se compara el campo medio con la solución exacta de Onsager?", o: ["El campo medio la sobrestima: 4J/k<sub>B</sub> frente a 2,27J/k<sub>B</sub>", "Coinciden exactamente en T<sub>c</sub> = 4J/k<sub>B</sub>, aunque no en los exponentes", "El campo medio la subestima: 2,27J/k<sub>B</sub> frente a 4J/k<sub>B</sub>", "Onsager demuestra que en 2D no hay transición a ninguna T finita"], a: 0, e: "Campo medio: T<sub>c</sub> = 4J/k<sub>B</sub>; Onsager: 2,27J/k<sub>B</sub>. El campo medio ignora las fluctuaciones, que desordenan el sistema a temperaturas menores. Sobrestima un 76 %." },
    { q: "En la ecuación m = tanh(m/t) (S = ½), ¿qué condición define la temperatura de Curie?", o: ["La pendiente de tanh(m/t) en el origen iguala a 1: t = 1", "Que tanh(m/t) se anule para todo m distinto de cero", "Que la solución m alcance la saturación, m = 1", "Que t = 0"], a: 0, e: "Es la condición de tangencia en el origen: la pendiente de tanh(m/t) es 1/t. Para t > 1 solo existe m = 0; para t < 1 la curva corta la recta m en ±m ≠ 0, dos dominios posibles." },
    { q: "El campo molecular de Weiss en el hierro es del orden de 10³ T, unas 10⁴ veces mayor que el campo dipolar entre vecinos. ¿Qué se concluye?", o: ["Que no es un campo magnético real, sino el canje", "Que el hierro tiene un campo dipolar enorme por su gran momento atómico", "Que el campo medio está mal planteado y debe descartarse para el hierro", "Que el canje es una interacción magnética clásica entre dipolos"], a: 0, e: "El dipolar equivale a ~0,04 K, frente a T<sub>c</sub> = 1043 K. Solo una interacción de energía electrostática explica el orden: el canje, que combina Coulomb con el principio de Pauli." },
    { q: "Dos electrones en orbitales de átomos vecinos: la parte espacial del triplete es antisimétrica. ¿Qué consecuencia tiene?", o: ["Se anula en r₁ = r₂: los electrones se evitan y se repelen menos", "Los electrones del triplete se atraen por la interacción dipolar magnética", "El triplete siempre tiene más energía porque los electrones se acercan más", "El singlete no tiene parte espacial y solo depende del espín"], a: 0, e: "Los electrones de espín paralelo se evitan y su repulsión coulombiana es menor. De ahí E<sub>S</sub> − E<sub>T</sub> = 2J y ℋ = −2J S₁·S₂." },
    { q: "En la convención ℋ = −2J S₁·S₂, un valor J > 0 favorece:", o: ["Espines paralelos (triplete): ferromagnetismo", "Espines antiparalelos: antiferromagnetismo", "Espines perpendiculares", "Ningún orden"], a: 0, e: "J > 0 baja la energía de S₁·S₂ > 0. J < 0 favorece el singlete y el antiferromagnetismo." },
    { q: "El mecanismo de canje indirecto típico de las tierras raras metálicas es:", o: ["RKKY, mediado por los electrones de conducción", "Superintercambio a través del oxígeno", "Doble intercambio", "Interacción dipolar"], a: 0, e: "Superintercambio: óxidos aislantes (MnO). Doble intercambio: manganitas. Itinerante: Fe, Co, Ni." },
    { q: "El criterio de Stoner para el ferromagnetismo de bandas es:", o: ["I·D(ε<sub>F</sub>) > 1", "I·D(ε<sub>F</sub>) < 1", "D(ε<sub>F</sub>) = 0 y T < T<sub>F</sub>", "T < T<sub>F</sub>"], a: 0, e: "I es la energía de canje y D la densidad de estados por espín en ε<sub>F</sub>. Si se cumple, la susceptibilidad χ<sub>P</sub>/(1 − ID) diverge y conviene polarizar la banda: las subbandas de espín se separan." },
    { q: "¿Qué materiales son ejemplos de ferromagnetismo de bandas?", o: ["Fe, Co y Ni", "EuO y Gd", "MnO y NiO", "Sales de Gd y CuSO₄"], a: 0, e: "EuO es un ferro de momentos localizados; MnO y NiO son antiferromagnéticos; las sales son paramagnetos de Curie." },
    { q: "Con 0,606 μ<sub>B</sub> por átomo y N = 9,14×10²² cm⁻³, la imanación de saturación del Ni es aproximadamente:", o: ["510 G", "1740 G", "51 G", "5100 G"], a: 0, e: "M<sub>s</sub> = n<sub>B</sub>Nμ<sub>B</sub> = 0,606 × 9,14×10²² × 9,27×10⁻²¹ ≈ 514 G. 1740 G es el valor del hierro." },
    { q: "En la aleación Ni<sub>1−x</sub>Cu<sub>x</sub>, el momento por átomo cae aproximadamente como n<sub>B</sub> ≈ 0,6 − x. ¿Por qué?", o: ["Cada Cu aporta un electrón que llena la banda 3d↓ (banda rígida)", "El Cu es antiferromagnético", "El Cu cambia la estructura cristalina de fcc a bcc y destruye el canje", "Cada Cu tiene un momento de 1 μ<sub>B</sub> alineado en contra del Ni"], a: 0, e: "Es el modelo de banda rígida (Slater–Pauling): cada electrón llena un hueco de la 3d↓. El momento se anula en x ≈ 0,55–0,6; por eso el constantán (Cu₅₅Ni₄₅) no es ferromagnético." },
    { q: "La relación de dispersión de los magnones en un ferromagneto, para k pequeño, es:", o: ["Cuadrática: ħω ≈ 2JSa²k²", "Lineal: ħω ∝ k", "Constante: ħω ≈ 4JS, sin dispersión", "Exponencial en k"], a: 0, e: "ħω = 4JS(1 − cos ka). En un antiferro es lineal, ħω ∝ |sen ka|." },
    { q: "La ley T<sup>3/2</sup> de Bloch describe:", o: ["La caída de la imanación a baja T por excitación de magnones", "El calor específico electrónico de un metal a baja temperatura", "La subida de la resistividad de un metal por dispersión con fonones", "La divergencia de la susceptibilidad justo por encima de T<sub>c</sub>"], a: 0, e: "ΔM/M(0) ∝ (k<sub>B</sub>T/2JS)<sup>3/2</sup>, consecuencia de ω ∝ k² y la estadística de Planck." },
    { q: "¿Con qué técnica se mide la dispersión de los magnones?", o: ["Dispersión inelástica de neutrones", "Difracción de rayos X", "Efecto Hall", "Espectroscopía Raman de fonones acústicos únicamente"], a: 0, e: "El neutrón tiene momento magnético y puede crear o absorber magnones intercambiando energía y momento." },
    { q: "En un metal típico a 300 K, la razón χ<sub>P</sub>/χ<sub>Curie</sub> es del orden de:", o: ["10⁻²", "1", "10²", "10⁻¹⁰"], a: 0, e: "χ<sub>P</sub>/χ<sub>Curie</sub> = (3/2)T/T<sub>F</sub>, y T<sub>F</sub> ∼ 10⁴–10⁵ K." },
    { q: "Para el átomo de hidrógeno (Kittel 14.1), el diamagnetismo molar calculado es χ<sub>M</sub> ≈ −2,36×10⁻⁶ cm³/mol. ¿De qué depende principalmente |χ<sub>dia</sub>|?", o: ["Del tamaño de la nube electrónica ⟨r²⟩", "De la energía de ionización", "De la temperatura", "Del espín nuclear"], a: 0, e: "⟨r²⟩ = 3a₀². Por eso iones grandes como Cu⁺ (28 electrones) dan mucho diamagnetismo." },
  ],
});
