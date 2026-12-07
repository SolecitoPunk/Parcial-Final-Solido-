addTopic({
  id: "diapara",
  title: "Diamagnetismo y paramagnetismo",
  icon: "🐸",
  color: "#5cd0b3",
  day: 2,
  source: "Diamagnetismo y paramagnetismo · Grupo 7 (Sánchez, Tovar)",
  cards: [
    {
      title: "¿Puede levitar una rana?",
      body: `
<p>Nimega, 1997: A. Geim y M. Berry hicieron flotar una rana viva dentro de un solenoide de <b>16 T</b> (Ig Nobel 2000). La rana es casi toda agua y el agua tiene χ ≈ −9×10⁻⁶: <span class="hl">es repelida por el campo</span>.</p>
<div class="eq"><b>M</b> = χ<b>H</b>,&nbsp;&nbsp; <b>B</b> = μ₀(1+χ)<b>H</b>,&nbsp;&nbsp; <i>U</i> = −χ<i>VB</i>²/2μ₀ ⇒ <b>F</b> = (χ<i>V</i>/2μ₀)∇(<i>B</i>²)</div>
<p>χ &lt; 0: huye del campo intenso (diamagneto). χ > 0: es atraído (paramagneto). Superconductor: χ = −1.</p>
<table class="t">
<tr><th>Material</th><th>χ (SI, volumétrica)</th></tr>
<tr><td>Bismuto</td><td>−1,7×10⁻⁴</td></tr>
<tr><td>Grafito pirolítico (⊥)</td><td>−4×10⁻⁴</td></tr>
<tr><td>Cobre</td><td>−1,0×10⁻⁵</td></tr>
<tr><td>Agua</td><td>−9,0×10⁻⁶</td></tr>
<tr><td>Aluminio</td><td>+2,2×10⁻⁵</td></tr>
<tr><td>Oxígeno líquido</td><td>+3,5×10⁻³</td></tr>
</table>
<div class="note">Condición de levitación: <i class="v">B</i> d<i class="v">B</i>/d<i class="v">z</i> = μ₀ρ<i class="v">g</i>/|χ| ≈ 1,4×10³ T²/m, por ejemplo 10 T con 140 T/m.</div>`,
    },
    {
      title: "Un solo hamiltoniano, dos signos",
      body: `
<p>Con <b>A</b> = ½<b>B</b>×<b>r</b> y desarrollando (<b>p</b> + <i class="v">e</i><b>A</b>)²/2<i class="v">m</i>:</p>
<div class="eq"><i>Ĥ</i> = <i>Ĥ</i>₀ + μ<sub>B</sub>(<b>L</b> + <i>g</i>₀<b>S</b>)·<b>B</b> + (<i>e</i>²<i>B</i>²/8<i>m</i>) Σ(<i>x<sub>i</sub></i>² + <i>y<sub>i</sub></i>²)</div>
<ul>
<li><span class="hg">Término lineal en B:</span> orienta momentos <b>permanentes</b>; baja la energía si μ ∥ <b>B</b> ⇒ χ > 0: Curie, Brillouin, Pauli (y Van Vleck en segundo orden).</li>
<li><span class="hr">Término cuadrático en B:</span> siempre positivo; el campo sube la energía de todo átomo ⇒ χ &lt; 0: Langevin, Landau.</li>
</ul>
<div class="note">Receta estadística: <i class="v">Z</i> → <i class="v">F</i> = −<i class="v">k<sub>B</sub>T</i> ln <i class="v">Z</i> → <i class="v">M</i> = −(1/<i class="v">V</i>)∂<i class="v">F</i>/∂<i class="v">B</i> → χ = μ₀∂<i class="v">M</i>/∂<i class="v">B</i>.</div>
<p>Una órbita electrónica es una espira: <b>m</b> = −(<i class="v">e</i>/2<i class="v">m</i>)<b>L</b>. El magnetón de Bohr: μ<sub>B</sub> = <i class="v">e</i>ħ/2<i class="v">m</i> = 9,27×10⁻²⁴ J/T. En átomos de capas llenas (He, Ne, Cu⁺) los momentos se cancelan.</p>`,
    },
    {
      title: "Diamagnetismo de Langevin: Lenz a escala atómica",
      viz: "larmor",
      body: `
<p>Al encender <b>B</b>, la ley de Faraday induce un campo <b>E</b> tangencial que cambia el momento angular de cada órbita:</p>
<div class="eq">Δ<i>m</i> = −<i>e</i>²<i>r</i>²<i>B</i>/4<i>m</i> &nbsp;— siempre opuesto a <b>B</b>, sin importar el sentido de giro</div>
<p>Equivalente: <b>L</b> precesa alrededor de <b>B</b> con la frecuencia de <span class="hl">Larmor ω<sub>L</sub> = <i>eB</i>/2<i>m</i></span> (ω<sub>L</sub>/2π ≈ 14 GHz a 1 T, muy por debajo de la orbital ~10¹⁶ Hz).</p>
<div class="eq">χ<sub>dia</sub> = −μ₀<i>NZe</i>²⟨<i>r</i>²⟩ / 6<i>m</i></div>
<ul>
<li>Siempre negativa, en <b>todos</b> los átomos.</li>
<li><b>No depende de <i>T</i></b>.</li>
<li>Crece con el tamaño de la nube ⟨<i class="v">r</i>²⟩: |χ| ∼ 10⁻⁶–10⁻⁵. Gases nobles: He &lt; Ne &lt; Ar &lt; Kr &lt; Xe.</li>
</ul>
<div class="note">He: ⟨<i class="v">r</i>²⟩ = 1,19 <i class="v">a</i>₀² por electrón ⇒ χ<sub>mol</sub> = −2,37×10⁻¹¹ m³/mol; medido −2,39×10⁻¹¹ (−1,9×10⁻⁶ cm³/mol en cgs).</div>`,
    },
    {
      title: "Advertencia: el diamagnetismo no es clásico",
      body: `
<p><span class="hl">Teorema de Bohr–van Leeuwen</span> (1911, 1919): en física estadística clásica la magnetización en equilibrio es <b>exactamente cero</b>.</p>
<div class="eq"><i>Z</i> = ∫ e<sup>−β<i>H</i>(<b>p</b>+<i>e</i><b>A</b>, <b>r</b>)</sup> d³<i>p</i> d³<i>r</i> no depende de <i>B</i> (cambio de variable <b>p</b>′ = <b>p</b> + <i>e</i><b>A</b>) ⇒ <i>M</i> = 0</div>
<p>Las órbitas internas y las de borde se cancelan exactamente. Langevin acertó porque supuso órbitas <b>estables</b> con ⟨<i class="v">r</i>²⟩ fijo: eso ya es mecánica cuántica. <b>Todo el magnetismo en equilibrio es cuántico.</b></p>`,
    },
    {
      title: "Paramagnetismo clásico: Langevin y Curie",
      body: `
<p>Momentos permanentes μ compiten con la agitación térmica: <i class="v">U</i> = −μ<i class="v">B</i> cos θ, con <i class="v">x</i> = μ<i class="v">B</i>/<i class="v">k<sub>B</sub>T</i>. Con μ = μ<sub>B</sub>, 1 T y 300 K: <i class="v">x</i> ≈ 2×10⁻³, casi no hay alineamiento.</p>
<div class="eq">⟨cos θ⟩ = <i>L</i>(<i>x</i>) = coth <i>x</i> − 1/<i>x</i>,&nbsp;&nbsp; <i>M</i> = <i>N</i>μ<i>L</i>(μ<i>B</i>/<i>k<sub>B</sub>T</i>)</div>
<ul>
<li><i class="v">x</i> ≪ 1: <i class="v">L</i> ≈ <i class="v">x</i>/3 (lineal). <i class="v">x</i> ≫ 1: <i class="v">L</i> → 1 − 1/<i class="v">x</i> (saturación).</li>
</ul>
<div class="eq">χ = μ₀<i>N</i>μ²/3<i>k<sub>B</sub>T</i> = <i>C</i>/<i>T</i> &nbsp;(ley de Curie)</div>
<p>P. Curie la midió en 1895 (O₂, sales); Langevin la explicó en 1905. 1/χ frente a <i class="v">T</i> es una recta <b>por el origen</b> con pendiente 1/<i class="v">C</i>. Orden de magnitud: χ ≈ 9×10⁻⁵, unas 10 veces el diamagnetismo, que queda opacado.</p>`,
    },
    {
      title: "Paramagnetismo cuántico: Brillouin",
      viz: "brillouin",
      body: `
<p><b>Stern–Gerlach (1922):</b> un haz de plata se separa en <b>dos</b> manchas ⇒ μ<sub>z</sub> está cuantizado (Ag: un electrón 5s, <i class="v">L</i> = 0, <i class="v">S</i> = <i class="v">J</i> = ½). Hay 2<i class="v">J</i>+1 proyecciones μ<sub>z</sub> = −<i class="v">g<sub>J</sub></i>μ<sub>B</sub><i class="v">m<sub>J</sub></i>, separadas por <i class="v">g<sub>J</sub></i>μ<sub>B</sub><i class="v">B</i> (Zeeman) y pobladas según Boltzmann.</p>
<div class="eq"><i>g<sub>J</sub></i> = 3/2 + [<i>S</i>(<i>S</i>+1) − <i>L</i>(<i>L</i>+1)] / 2<i>J</i>(<i>J</i>+1)</div>
<div class="eq"><i>M</i> = <i>N g<sub>J</sub> J</i> μ<sub>B</sub> <i>B<sub>J</sub></i>(<i>x</i>),&nbsp;&nbsp; <i>x</i> = <i>g<sub>J</sub>J</i>μ<sub>B</sub><i>B</i>/<i>k<sub>B</sub>T</i></div>
<ul>
<li><i class="v">J</i> = ½: dos niveles, <i class="v">B</i><sub>1/2</sub> = tanh <i class="v">x</i>.</li>
<li><i class="v">J</i> → ∞ (con <i class="v">g<sub>J</sub>J</i>μ<sub>B</sub> fijo): <i class="v">B<sub>J</sub></i> → <i class="v">L</i>. <span class="hl">Lo clásico es un límite de lo cuántico.</span></li>
<li>Pendiente inicial (<i class="v">J</i>+1)/3<i class="v">J</i>, de 1 a 1/3. Saturación <i class="v">M<sub>s</sub></i> = <i class="v">Ng<sub>J</sub>J</i>μ<sub>B</sub>.</li>
</ul>`,
    },
    {
      title: "Curie cuántica, Hund y el número efectivo de magnetones",
      body: `
<div class="eq">χ = μ₀<i>N p</i>²μ<sub>B</sub>² / 3<i>k<sub>B</sub>T</i>,&nbsp;&nbsp; <i>p</i> = <i>g<sub>J</sub></i>√(<i>J</i>(<i>J</i>+1))</div>
<p>Clásicamente aparece μ²; cuánticamente <i class="v">g<sub>J</sub></i>²μ<sub>B</sub>²<i class="v">J</i>(<i class="v">J</i>+1), <b>no</b> (<i class="v">g<sub>J</sub>J</i>μ<sub>B</sub>)²: μ<sub>x</sub> y μ<sub>y</sub> no conmutan con μ<sub>z</sub> y siempre fluctúan.</p>
<p><b>Reglas de Hund</b> (ion libre): 1) <i class="v">S</i> máximo; 2) <i class="v">L</i> máximo; 3) <i class="v">J</i> = |<i class="v">L</i>−<i class="v">S</i>| si la capa está a menos de la mitad, <i class="v">J</i> = <i class="v">L</i>+<i class="v">S</i> si está a más.</p>
<ul>
<li>Gd³⁺ (4f⁷): <i class="v">S</i> = 7/2, <i class="v">L</i> = 0, <i class="v">g</i> = 2 ⇒ <i class="v">p</i> = 7,94.</li>
<li>Dy³⁺ (4f⁹): <i class="v">S</i> = 5/2, <i class="v">L</i> = 5, <i class="v">J</i> = 15/2, <i class="v">g</i> = 4/3 ⇒ <i class="v">p</i> = 10,6.</li>
<li>Ce³⁺ (4f¹): <i class="v">J</i> = 5/2, <i class="v">g<sub>J</sub></i> = 6/7 ⇒ <i class="v">p</i> = 2,54.</li>
</ul>
<div class="note y"><b>W. E. Henry (1952):</b> sales de Cr³⁺, Fe³⁺ y Gd³⁺ entre 1,3 y 4,2 K hasta 5 T caen sobre <i class="v">gJB<sub>J</sub></i> con <i class="v">g</i> = 2. A campo bajo clásico y cuántico dan la misma <i class="v">C</i>; la <b>saturación</b> los distingue: Gd³⁺ llega a <b>7 μ<sub>B</sub></b>, no a 7,94.</div>
<div class="note">Sal de Gd³⁺: a 300 K y 1 T, <i class="v">x</i> = 0,0157 ⇒ <i class="v">M</i>/<i class="v">M<sub>s</sub></i> ≈ 0,7 %. A 2 K y 2 T, <i class="v">x</i> = 4,70 ⇒ ≈ 90 %.</div>`,
    },
    {
      title: "El entorno importa: 4f contra 3d",
      body: `
<table class="t">
<tr><th>Ion</th><th><i class="v">p<sub>J</sub></i></th><th><i class="v">p<sub>S</sub></i> = 2√(<i>S</i>(<i>S</i>+1))</th><th>exp.</th></tr>
<tr><td>Ce³⁺</td><td>2,54</td><td>—</td><td>2,4</td></tr>
<tr><td>Gd³⁺</td><td>7,94</td><td>—</td><td>8,0</td></tr>
<tr><td>Dy³⁺</td><td>10,63</td><td>—</td><td>10,6</td></tr>
<tr><td>Cr³⁺</td><td>0,77</td><td>3,87</td><td>3,8</td></tr>
<tr><td>Mn²⁺</td><td>5,92</td><td>5,92</td><td>5,9</td></tr>
<tr><td>Fe²⁺</td><td>6,70</td><td>4,90</td><td>5,4</td></tr>
<tr><td>Ni²⁺</td><td>5,59</td><td>2,83</td><td>3,2</td></tr>
<tr><td>Cu²⁺</td><td>3,55</td><td>1,73</td><td>1,9</td></tr>
</table>
<ul>
<li><span class="hl">Tierras raras:</span> concuerdan con <i class="v">p<sub>J</sub></i> porque la capa 4f queda <b>dentro</b> de 5s²5p⁶, protegida de los ligandos: <i class="v">J</i> es buen número cuántico.</li>
<li><span class="hl">Grupo del hierro:</span> concuerdan con <b>solo espín</b>: la 3d es la capa externa, siente el <b>campo cristalino</b>, que congela (apaga) <i class="v">L</i> (⟨<i class="v">L</i>⟩ = 0).</li>
</ul>`,
    },
    {
      title: "Metales: Pauli y Landau",
      body: `
<p><b>El enigma:</b> Curie para los electrones libres del Na (<i class="v">n</i> = 2,65×10²⁸ m⁻³) predice χ ≈ 7×10⁻⁴ a 300 K, ∝ 1/<i class="v">T</i>. Se mide unas <b>80 veces menos y casi constante</b>. Los electrones son fermiones: Pauli impide que casi todos se volteen.</p>
<div class="eq">χ<sub>P</sub> = μ₀μ<sub>B</sub>²<i>D</i>(<i>E<sub>F</sub></i>) = 3<i>n</i>μ₀μ<sub>B</sub>²/2<i>E<sub>F</sub></i>,&nbsp;&nbsp; χ<sub>P</sub>/χ<sub>Curie</sub> = 3<i>k<sub>B</sub>T</i>/2<i>E<sub>F</sub></i> ∼ <i>T</i>/<i>T<sub>F</sub></i> ≈ 10⁻²</div>
<p>Cada subbanda de espín se corre ∓μ<sub>B</sub><i class="v">B</i> y solo los electrones a ~μ<sub>B</sub><i class="v">B</i> de <i class="v">E<sub>F</sub></i> se voltean (μ<sub>B</sub><i class="v">B</i> ≈ 6×10⁻⁵ eV a 1 T). Na (<i class="v">E<sub>F</sub></i> = 3,24 eV): χ<sub>P</sub> ≈ 8×10⁻⁶.</p>
<p><span class="hl">Diamagnetismo de Landau:</span> las órbitas se condensan en niveles de Landau <i class="v">E<sub>n</sub></i> = (<i class="v">n</i>+½)ħω<sub>c</sub>, ω<sub>c</sub> = <i class="v">eB</i>/<i class="v">m</i>*, cada uno con <i class="v">eB</i>/<i class="v">h</i> estados por área. Agrupar el continuo sube la energía ∝ <i class="v">B</i>².</p>
<div class="eq">χ<sub>L</sub> = −⅓(<i>m</i>/<i>m</i>*)² χ<sub>P</sub>;&nbsp; electrones libres: χ<sub>P</sub> + χ<sub>L</sub> = ⅔χ<sub>P</sub> > 0</div>
<p>En Bi (<i class="v">m</i>* ∼ 10⁻² <i class="v">m</i>) domina el diamagnetismo orbital. A <i class="v">B</i> alto los niveles cruzan <i class="v">E<sub>F</sub></i>: oscilaciones de <b>de Haas–van Alphen</b>.</p>`,
    },
    {
      title: "Van Vleck, desmagnetización y mapa final",
      body: `
<p><span class="hl">Van Vleck:</span> segundo orden en el término lineal; mezcla el fundamental con estados excitados ⇒ χ<sub>VV</sub> > 0 e <b>independiente de <i>T</i></b>. Eu³⁺ (4f⁶) tiene <i class="v">J</i> = 0 y Curie predice <i class="v">p</i> = 0, pero se mide <i class="v">p</i> ≈ 3,4: el multiplete <i class="v">J</i> = 1 está a ~500 K, poblado térmicamente, y además contribuye Van Vleck. En Sm³⁺ ocurre algo similar.</p>
<p><span class="hl">Desmagnetización adiabática:</span> se magnetiza a <i class="v">T</i> constante y luego se desmagnetiza aislado; para un paramagneto ideal <i class="v">T<sub>f</sub></i> = <i class="v">T<sub>i</sub>B<sub>f</sub></i>/<i class="v">B<sub>i</sub></i>. Sirve para enfriar por debajo de 1 K.</p>
<table class="t">
<tr><th>Mecanismo</th><th>χ</th><th>Dependencia en T</th></tr>
<tr><td>Curie / Brillouin</td><td>+10⁻⁴–10⁻³</td><td>1/<i class="v">T</i></td></tr>
<tr><td>Pauli</td><td>+10⁻⁵</td><td>≈ constante</td></tr>
<tr><td>Landau</td><td>−χ<sub>P</sub>/3</td><td>≈ constante</td></tr>
<tr><td>Langevin (dia)</td><td>−10⁻⁶–10⁻⁵</td><td>constante</td></tr>
</table>
<div class="note">Término ∝ <i class="v">B</i> del hamiltoniano → para; término ∝ <i class="v">B</i>² → dia.</div>`,
    },
  ],
  formulas: [
    ["Langevin (dia)", "χ = −μ₀<i>NZe</i>²⟨<i>r</i>²⟩/6<i>m</i>"],
    ["Larmor", "ω<sub>L</sub> = <i>eB</i>/2<i>m</i>"],
    ["Langevin (para)", "<i>L</i>(<i>x</i>) = coth <i>x</i> − 1/<i>x</i>, &nbsp;<i>x</i> = μ<i>B</i>/<i>k<sub>B</sub>T</i>"],
    ["Curie", "χ = <i>Np</i>²μ<sub>B</sub>²μ₀/3<i>k<sub>B</sub>T</i> = <i>C</i>/<i>T</i>"],
    ["Magnetón efectivo", "<i>p</i> = <i>g<sub>J</sub></i>√(<i>J</i>(<i>J</i>+1))"],
    ["Landé", "<i>g<sub>J</sub></i> = 3/2 + [<i>S</i>(<i>S</i>+1) − <i>L</i>(<i>L</i>+1)]/2<i>J</i>(<i>J</i>+1)"],
    ["Brillouin J = ½", "<i>B</i><sub>1/2</sub>(<i>x</i>) = tanh <i>x</i>"],
    ["Pauli", "χ<sub>P</sub> = μ₀μ<sub>B</sub>²<i>D</i>(<i>E<sub>F</sub></i>) = 3<i>n</i>μ₀μ<sub>B</sub>²/2<i>E<sub>F</sub></i>"],
    ["Landau", "χ<sub>L</sub> = −⅓(<i>m</i>/<i>m</i>*)²χ<sub>P</sub>"],
    ["Fuerza magnética", "<b>F</b> = (χ<i>V</i>/2μ₀)∇(<i>B</i>²)"],
  ],
  questions: [
    { q: "Una rana pudo levitar en un campo de 16 T porque:", o: ["Es casi toda agua, diamagnética, y es repelida hacia el campo débil", "El agua es paramagnética y es atraída hacia el campo intenso", "El campo induce corrientes de Foucault macroscópicas en la rana", "Su tejido tiene χ = −1, como un superconductor"], a: 0, e: "El agua es diamagnética (χ < 0): con χ<sub>agua</sub> ≈ −9×10⁻⁶, la fuerza F = (χV/2μ₀)∇(B²) apunta hacia campos débiles y puede compensar el peso si B dB/dz ≈ 1,4×10³ T²/m." },
    { q: "En el hamiltoniano de un electrón en un campo, el término cuadrático (e²B²/8m)Σ(x²+y²) da lugar a:", o: ["Diamagnetismo (χ < 0)", "Paramagnetismo de Curie (χ ∝ 1/T)", "Paramagnetismo de Pauli", "Ferromagnetismo"], a: 0, e: "El término lineal μB(L+g₀S)·B orienta momentos permanentes (para); el cuadrático es siempre positivo, siempre sube la energía (dia)." },
    { q: "El diamagnetismo de Langevin de un átomo:", o: ["Es negativo, independiente de T y crece con ⟨r²⟩", "Es positivo, proporcional a 1/T y crece con ⟨r²⟩", "Solo existe en átomos con capas incompletas", "Depende del sentido de giro de los electrones"], a: 0, e: "χ = −μ₀NZe²⟨r²⟩/6m: crece con el tamaño de la nube electrónica. El signo no depende del sentido de giro: Δm siempre es antiparalelo a B." },
    { q: "Al encender un campo B, el momento magnético inducido en una órbita electrónica:", o: ["Es siempre opuesto a B (ley de Lenz atómica)", "Es paralelo a B si el electrón gira en sentido horario", "Es nulo, porque B no realiza trabajo sobre la carga", "Es paralelo a B, cualquiera que sea el sentido de giro"], a: 0, e: "Δm = −e²r²B/4m, sin importar el sentido de giro. Faraday induce un E tangencial que acelera o frena la órbita de manera que el cambio de momento se opone a B." },
    { q: "La frecuencia de precesión de Larmor de un electrón en un campo B es:", o: ["ω<sub>L</sub> = eB/2m", "ω<sub>L</sub> = eB/m", "ω<sub>L</sub> = 2eB/m", "ω<sub>L</sub> = μ<sub>B</sub>B/kT"], a: 0, e: "La frecuencia ciclotrónica es eB/m; Larmor es la mitad. A 1 T, ω<sub>L</sub>/2π ≈ 14 GHz." },
    { q: "Ordena por |χ<sub>dia</sub>| creciente: He, Ar, Xe.", o: ["He < Ar < Xe", "Xe < Ar < He", "Ar < He < Xe", "Todos iguales"], a: 0, e: "χ<sub>dia</sub> ∝ Z⟨r²⟩: átomos más grandes con más electrones son más diamagnéticos." },
    { q: "El teorema de Bohr–van Leeuwen afirma que:", o: ["En física clásica la magnetización de equilibrio es cero", "Todos los metales son diamagnéticos en equilibrio", "La magnetización clásica sigue la ley de Curie", "El diamagnetismo es un efecto puramente clásico"], a: 0, e: "En física estadística clásica la magnetización de equilibrio es exactamente cero: Z no depende de B tras el cambio p′ = p + eA. Langevin acertó porque supuso órbitas estables, una hipótesis ya cuántica." },
    { q: "Para momentos clásicos permanentes, la función de Langevin L(x) = coth x − 1/x tiene, para x ≪ 1, el comportamiento:", o: ["L ≈ x/3", "L ≈ 1 − 1/x", "L ≈ x", "L ≈ tanh x"], a: 0, e: "De ahí sale la ley de Curie χ = Nμ²μ₀/3kBT. Para x ≫ 1, L → 1 − 1/x (saturación)." },
    { q: "Si se grafica 1/χ frente a T para un paramagneto de Curie ideal, se obtiene:", o: ["Una recta que pasa por el origen", "Una recta que corta el eje T en +T<sub>c</sub>", "Una constante igual a 1/C", "Una parábola con vértice en el origen"], a: 0, e: "χ = C/T ⇒ 1/χ = T/C: recta por el origen con pendiente 1/C. Si corta en +T<sub>c</sub> es Curie–Weiss ferro; en −θ, antiferro." },
    { q: "En el experimento de Stern–Gerlach (1922), el haz de plata se divide en dos manchas porque:", o: ["La plata tiene L = 0 y J = S = ½: hay 2J+1 = 2 proyecciones", "La plata tiene L = 1 y el campo separa m<sub>L</sub> = ±1", "El campo es uniforme y separa los átomos según su carga", "Los átomos de plata son diamagnéticos y se desvían en dos sentidos opuestos"], a: 0, e: "La plata tiene un solo electrón 5s fuera de capas llenas (L = 0, J = S = ½). La fuerza es F<sub>z</sub> = μ<sub>z</sub>∂B<sub>z</sub>/∂z y μ<sub>z</sub> solo puede tomar 2J+1 valores." },
    { q: "La función de Brillouin para J = ½ es:", o: ["tanh x", "coth x − 1/x", "x/3", "sen x / x"], a: 0, e: "Es un sistema de dos niveles. Para J → ∞ (con gJμB fijo) B<sub>J</sub> tiende a la función de Langevin clásica." },
    { q: "En la ley de Curie cuántica aparece p² = g²J(J+1) en lugar de (gJ)². ¿Por qué?", o: ["Porque μ<sub>x</sub> y μ<sub>y</sub> no conmutan con μ<sub>z</sub> y siempre fluctúan", "Porque la temperatura puebla los niveles excitados del multiplete", "Por la contribución diamagnética de los electrones de capas llenas", "Por la tercera regla de Hund, que fija J = L + S"], a: 0, e: "El valor máximo de μ<sub>z</sub> es gJμB (saturación), pero la respuesta lineal depende de ⟨J²⟩ = J(J+1)." },
    { q: "El ion Gd³⁺ (4f⁷) tiene S = 7/2, L = 0, g = 2. Su número efectivo de magnetones p y su momento de saturación son:", o: ["p = 7,94 y saturación 7 μ<sub>B</sub>", "p = 7 y saturación 7,94 μ<sub>B</sub>", "p = 3,87 y saturación 3 μ<sub>B</sub>", "p = 7,94 y saturación 3,5 μ<sub>B</sub>"], a: 0, e: "p = 2√(3,5·4,5) = 7,94; la saturación es gJμB = 7 μB. Los datos de Henry (1952) lo confirmaron." },
    { q: "Según las reglas de Hund, para una capa llena a MÁS de la mitad, J vale:", o: ["L + S", "|L − S|", "0", "L"], a: 0, e: "Primero se maximiza S, luego L; J = |L − S| a menos de la mitad y J = L + S a más de la mitad." },
    { q: "Los iones de tierras raras (4f) concuerdan con p = g<sub>J</sub>√(J(J+1)), mientras que los del grupo del hierro (3d) concuerdan con el valor de solo espín. La razón es que:", o: ["La 4f está protegida por 5s²5p⁶; en la 3d el campo cristalino apaga L", "Los iones 3d tienen siempre L = 0 por las reglas de Hund, sin campo cristalino", "En los iones 4f el campo cristalino es más fuerte y fija J", "La 3d tiene más electrones que la 4f y su espín se cancela"], a: 0, e: "La 3d es una capa externa, expuesta al campo cristalino. En los 3d el campo cristalino «congela» el momento orbital (⟨L⟩ = 0) y queda p ≈ 2√(S(S+1))." },
    { q: "Una sal de Gd³⁺ a 300 K y 1 T está magnetizada aproximadamente al:", o: ["0,7 % de su saturación", "90 % de su saturación", "50 % de su saturación", "100 % de su saturación"], a: 0, e: "x = 7μ<sub>B</sub>B/kT = 0,0157, régimen lineal: B<sub>7/2</sub> ≈ (J+1)x/3J ≈ 0,0067. A 2 K y 2 T llega al 90 %." },
    { q: "Si se aplica la ley de Curie a los electrones libres del sodio, se predice χ unas 80 veces mayor que la medida. ¿Por qué falla?", o: ["Por Pauli, solo los electrones cercanos a E<sub>F</sub> pueden voltear su espín", "Porque el sodio es ferromagnético por debajo de 300 K", "Porque el diamagnetismo de Landau cancela casi todo el término de Curie", "Porque el campo no penetra en el metal más allá de la profundidad de piel"], a: 0, e: "Los electrones son fermiones: los de energía muy por debajo de E<sub>F</sub> no pueden voltear su espín. χ<sub>P</sub>/χ<sub>Curie</sub> ∼ T/T<sub>F</sub> ≈ 10⁻², y χ<sub>P</sub> es casi independiente de T." },
    { q: "La susceptibilidad de Pauli de un metal es:", o: ["Pequeña, positiva y casi independiente de T", "Pequeña, negativa y casi independiente de T", "Proporcional a 1/T, como la de Curie", "Igual a −1, como en un superconductor"], a: 0, e: "χ<sub>P</sub> = μ₀μ<sub>B</sub>²D(E<sub>F</sub>). Para el gas libre, χ<sub>P</sub> = 3nμ₀μ<sub>B</sub>²/2E<sub>F</sub>; en Na ≈ 8×10⁻⁶." },
    { q: "Para electrones libres (m* = m), la relación entre el diamagnetismo de Landau y el paramagnetismo de Pauli es:", o: ["χ<sub>L</sub> = −⅓χ<sub>P</sub>, total ⅔χ<sub>P</sub>", "χ<sub>L</sub> = −χ<sub>P</sub>, total nulo", "χ<sub>L</sub> = −3χ<sub>P</sub>, total −2χ<sub>P</sub>", "χ<sub>L</sub> = +χ<sub>P</sub>, total 2χ<sub>P</sub>"], a: 0, e: "El total es ⅔χ<sub>P</sub> > 0 (paramagnético). En general χ<sub>L</sub> = −⅓(m/m*)²χ<sub>P</sub>; con m* pequeña (Bi) el diamagnetismo orbital domina." },
    { q: "Las oscilaciones de de Haas–van Alphen aparecen porque:", o: ["Los niveles de Landau cruzan E<sub>F</sub> uno tras otro al aumentar B", "Los espines se ordenan antiferromagnéticamente al aumentar B", "La temperatura de la muestra oscila por el calentamiento de Foucault", "El material entra y sale de la fase superconductora"], a: 0, e: "La magnetización oscila periódicamente en 1/B cada vez que un nivel (n+½)ħω<sub>c</sub> atraviesa E<sub>F</sub>." },
    { q: "El ion Eu³⁺ tiene J = 0 en su estado fundamental, pero se mide p ≈ 3,4. La explicación es:", o: ["Se puebla térmicamente el multiplete J = 1 y hay término de Van Vleck", "El Eu³⁺ es ferromagnético a temperatura ambiente y su momento ordenado da p ≈ 3,4", "El campo cristalino apaga L y deja el valor de solo espín", "Es un error experimental debido a impurezas de Gd³⁺ en la muestra"], a: 0, e: "El multiplete J = 1 está a solo ~500 K. Van Vleck es un efecto de segundo orden que mezcla el fundamental con estados excitados; es positivo e independiente de T." },
    { q: "En la desmagnetización adiabática de un paramagneto ideal, la temperatura final es:", o: ["T<sub>f</sub> = T<sub>i</sub>B<sub>f</sub>/B<sub>i</sub>", "T<sub>f</sub> = T<sub>i</sub>B<sub>i</sub>/B<sub>f</sub>", "T<sub>f</sub> = T<sub>i</sub>", "T<sub>f</sub> = 0 siempre"], a: 0, e: "Para un paramagneto ideal la entropía depende solo de B/T; a S constante, B/T se conserva." },
  ],
});
