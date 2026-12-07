addTopic({
  id: "antiferro",
  title: "Antiferro y ferrimagnetismo",
  icon: "⇅",
  color: "#e07ab0",
  day: 2,
  source: "Antiferromagnéticos y Ferrimagnéticos (Rodríguez, Caballero)",
  cards: [
    {
      title: "El problema central",
      viz: "chiCurves",
      body: `
<p>En un ferromagneto los momentos vecinos se alinean en paralelo. ¿Qué orden aparece cuando la interacción favorece la orientación <b>antiparalela</b>?</p>
<ul>
<li><span class="hl">Compensación total:</span> antiferromagneto, <i class="v">M</i> = 0 con orden de largo alcance.</li>
<li><span class="hl">Compensación parcial:</span> ferrimagneto, <i class="v">M</i> ≠ 0.</li>
</ul>
<table class="t">
<tr><th></th><th><i class="v">M</i> espontánea</th><th>T de orden</th></tr>
<tr><td>Ferro</td><td>sí</td><td><i class="v">T<sub>C</sub></i></td></tr>
<tr><td>Antiferro</td><td>no</td><td><i class="v">T<sub>N</sub></i> (Néel)</td></tr>
<tr><td>Ferri</td><td>sí, la diferencia</td><td><i class="v">T<sub>c</sub></i></td></tr>
</table>
<p>Convención de Kittel: <i class="v">U</i> = −2<i class="v">J</i> <b>S</b><sub><i>i</i></sub>·<b>S</b><sub><i>j</i></sub>. <i class="v">J</i> > 0 paralelos; <i class="v">J</i> &lt; 0 antiparalelos. (Ashcroft–Mermin usa <i class="v">J</i><sub>AM</sub> = 2<i class="v">J</i>; en la literatura +<i class="v">J</i><sub>lit</sub><b>S</b>·<b>S</b> con <i class="v">J</i><sub>lit</sub> = −2<i class="v">J</i>.)</p>`,
    },
    {
      title: "Momentos iónicos: lo que traemos de antes",
      body: `
<p>μ = −<i class="v">g</i>μ<sub>B</sub><b>S</b>, <i class="v">g</i> ≃ 2. Capas llenas: momento cero (O²⁻, F⁻, Zn²⁺). Capas incompletas (3d, 4f): regla de Hund. En el cristal el momento orbital 3d se apaga ⇒ momento ≈ 2<i class="v">S</i>μ<sub>B</sub>.</p>
<table class="t">
<tr><th>Ion</th><th>3d<sup>n</sup></th><th><i class="v">S</i></th><th>momento</th></tr>
<tr><td>Mn²⁺, Fe³⁺</td><td>d⁵</td><td>5/2</td><td>5 μ<sub>B</sub></td></tr>
<tr><td>Fe²⁺</td><td>d⁶</td><td>2</td><td>4 μ<sub>B</sub></td></tr>
<tr><td>Co²⁺</td><td>d⁷</td><td>3/2</td><td>3 μ<sub>B</sub></td></tr>
<tr><td>Ni²⁺</td><td>d⁸</td><td>1</td><td>2 μ<sub>B</sub></td></tr>
<tr><td>Cu²⁺</td><td>d⁹</td><td>1/2</td><td>1 μ<sub>B</sub></td></tr>
<tr><td>Zn²⁺</td><td>d¹⁰</td><td>0</td><td>0</td></tr>
<tr><td>Gd³⁺</td><td>4f⁷</td><td>7/2</td><td>7 μ<sub>B</sub></td></tr>
</table>
<div class="note">Un campo de 1 T separa los dos estados de un espín en ∼1,3 K: a temperatura ambiente no alcanza para alinearlos. La idea que se usa una y otra vez: <b>campo interno ∝ M + ley de Curie + autoconsistencia</b>.</div>`,
    },
    {
      title: "Subredes y temperatura de Néel",
      body: `
<p><span class="hl">Subred:</span> conjunto de iones equivalentes con el momento en la misma dirección. El antiferromagneto simple son <b>dos ferromagnetos interpenetrados y opuestos</b>.</p>
<p><b>Red bipartita:</b> todos los vecinos de un sitio A son B. La cúbica simple y la bcc lo son; la <b>fcc no</b> (tiene triángulos).</p>
<div class="eq">Parámetro de orden: <b>L</b> = <b>M</b><sub>A</sub> − <b>M</b><sub>B</sub> &nbsp;(<i>M</i> = <i>M</i><sub>A</sub> + <i>M</i><sub>B</sub> = 0)</div>
<p><b>Evidencia en el MnO</b> (Shull, Strauser y Wollan): los rayos X ven la carga y miden una celda de 4,43 Å a toda <i class="v">T</i>. Los <b>neutrones</b> tienen espín: bajo <i class="v">T<sub>N</sub></i> ven una <b>celda doble de 8,85 Å</b>. Los picos magnéticos caen a mitad de camino de los nucleares (<i class="v">qa</i> = 2π(<i class="v">n</i>+½)). Hay planos (111) ferromagnéticos alternados.</p>
<p><b>Modelo de Néel</b>: cada subred es un paramagneto que siente el campo de la otra con signo menos.</p>
<div class="eq"><i>M</i><sub>A</sub><i>T</i> = <i>C</i>(<i>B<sub>a</sub></i> − μ<i>M</i><sub>B</sub>) ⇒ <i>T<sub>N</sub></i> = μ<i>C</i>,&nbsp;&nbsp; χ(<i>T</i> > <i>T<sub>N</sub></i>) = 2<i>C</i>/(<i>T</i> + <i>T<sub>N</sub></i>)</div>
<p>Con <i class="v">z</i> vecinos: <i class="v">k<sub>B</sub>T<sub>N</sub></i> = 2<i class="v">z</i>|<i class="v">J</i>|<i class="v">S</i>(<i class="v">S</i>+1)/3. Cúspide de χ en <i class="v">T<sub>N</sub></i>; la recta de 1/χ corta en −θ.</p>`,
    },
    {
      title: "¿Por qué θ ≠ T_N? Y qué pasa bajo T_N",
      body: `
<p>Medido: θ/<i class="v">T<sub>N</sub></i> entre 1 y 5. Añadiendo una interacción dentro de cada subred ε (Kittel 12.3):</p>
<div class="eq"><i>T<sub>N</sub></i> = (μ − ε)<i>C</i>,&nbsp; θ = (μ + ε)<i>C</i>,&nbsp; θ/<i>T<sub>N</sub></i> = (μ+ε)/(μ−ε)</div>
<p>θ <b>suma</b> todas las interacciones; <i class="v">T<sub>N</sub></i> las <b>resta</b> cuando compiten. MnO: θ/<i class="v">T<sub>N</sub></i> = 5,3 ⇒ ε/μ ≈ 0,68. Indica interacciones en competencia (frustración).</p>
<p><b>Bajo <i>T<sub>N</sub></i>:</b></p>
<ul>
<li><span class="hl">Perpendicular:</span> el campo inclina las subredes un ángulo φ = <i class="v">B<sub>a</sub></i>/2μ<i class="v">M</i> ⇒ <b>χ<sub>⊥</sub> = 1/μ</b>, casi constante.</li>
<li><span class="hl">Paralelo:</span> a <i class="v">T</i> = 0 cada subred está saturada y el campo no puede «alargar» espines ⇒ <b>χ<sub>∥</sub>(0) = 0</b>. Al calentar sube hasta χ<sub>⊥</sub> en <i class="v">T<sub>N</sub></i>.</li>
<li>Policristal: χ = ⅓χ<sub>∥</sub> + ⅔χ<sub>⊥</sub> → ⅔χ(<i class="v">T<sub>N</sub></i>) a <i class="v">T</i> = 0.</li>
</ul>
<div class="note">MnF₂ (<i class="v">T<sub>N</sub></i> = 67 K, Kittel fig. 22): χ<sub>⊥</sub> casi constante, χ<sub>∥</sub> → 0.</div>`,
    },
    {
      title: "¿De dónde sale una J negativa?",
      body: `
<p>No es magnética: para el MnO la energía dipolar es μ²/<i class="v">r</i>³ = (5μ<sub>B</sub>)²/(3 Å)³ ≈ <i class="v">k<sub>B</sub></i>×0,6 K ≪ <i class="v">k<sub>B</sub>T<sub>N</sub></i> = <i class="v">k<sub>B</sub></i>×116 K. Es <b>electrostática + Pauli</b>.</p>
<div class="eq"><i>J</i> = (<i>E<sub>S</sub></i> − <i>E<sub>T</sub></i>)/2;&nbsp; si <i>E<sub>S</sub></i> &lt; <i>E<sub>T</sub></i> ⇒ <i>J</i> &lt; 0 (antiferro)</div>
<ul>
<li>Mismo átomo, orbitales ortogonales: gana el triplete (Hund), <i class="v">J</i> > 0.</li>
<li>Átomos distintos que pueden intercambiar electrones: gana el singlete, <i class="v">J</i> &lt; 0.</li>
</ul>
<p><span class="hl">Hubbard de dos sitios</span> (salto <i class="v">t</i>, repulsión <i class="v">U</i> ≫ <i class="v">t</i>): el triplete no puede saltar (Pauli), <i class="v">E<sub>T</sub></i> = 0. El singlete se mezcla con el estado doblemente ocupado y baja a <i class="v">E<sub>S</sub></i> ≃ −4<i class="v">t</i>²/<i class="v">U</i>:</p>
<div class="eq"><i>J</i> = −2<i>t</i>²/<i>U</i> &lt; 0</div>
<div class="note y"><b>Idea física:</b> un electrón hace una «excursión virtual» al sitio vecino y vuelve, lo que baja su energía cinética, pero solo si el vecino tiene espín opuesto. <b>El antiferromagnetismo es energía cinética que Pauli solo permite a los espines antiparalelos.</b></div>
<div class="note">El estado de Néel no es exacto: los términos <i class="v">S</i>⁺<i class="v">S</i>′⁻ voltean pares. Cadena de espín ½: el valor exacto de Bethe (−0,443 <i class="v">NJ</i><sub>AM</sub>) queda bajo el de Néel (−0,25). Las fluctuaciones cuánticas bajan la energía y reducen el momento ordenado, más cuanto menor es <i class="v">S</i> y la dimensión.</div>`,
    },
    {
      title: "Superintercambio y reglas de Goodenough–Kanamori",
      body: `
<p>En el MnO los Mn no se tocan: hay un O²⁻ en medio. Eliminando el oxígeno (Löwdin) queda un salto efectivo <i class="v">t</i><sub>ef</sub> = <i class="v">t<sub>pd</sub></i>²/Δ, con Δ = ε<sub>d</sub> − ε<sub>p</sub> (transferencia de carga):</p>
<div class="eq"><i>J</i><sub>SE</sub> = −2<i>t</i><sub>ef</sub>²/<i>U</i> = −2<i>t<sub>pd</sub></i>⁴/(Δ²<i>U</i>)</div>
<p>Con <i class="v">t<sub>pd</sub></i> ≈ 1 eV, Δ ≈ 4 eV, <i class="v">U</i> ≈ 8 eV: |<i class="v">J</i>| ≈ 0,016 eV ≈ <i class="v">k<sub>B</sub></i>×180 K, el orden de los <i class="v">T<sub>N</sub></i> de los óxidos (MnO 116 K, NiO 525 K). Son cuatro saltos virtuales (<i class="v">J</i> ∝ <i class="v">t<sub>pd</sub></i>⁴): <b>−10 % en <i>t<sub>pd</sub></i> da −34 % en <i>J</i></b>.</p>
<p><span class="hl">Goodenough–Kanamori: el ángulo decide.</span></p>
<ol>
<li>Orbitales semillenos a <b>180°</b>: antiferro fuerte (mismo orbital p).</li>
<li>Enlace a <b>90°</b>: ferro débil (p<sub>x</sub> ⊥ p<sub>y</sub>, Hund en el oxígeno).</li>
<li>Semilleno con vacío: ferro débil.</li>
</ol>
<p>MnO (NaCl): 12 primeros vecinos a 3,13 Å con enlace a 90° (<i class="v">J</i>₁ débil); 6 segundos vecinos a 4,43 Å a 180° (<i class="v">J</i>₂ fuerte). <b>El vecino más lejano manda.</b> En espinelas el enlace A–O–B (≈125°) gana al B–O–B (≈90°): base del ferrimagnetismo.</p>`,
    },
    {
      title: "Tipos de orden antiferromagnético",
      body: `
<p>Un orden se describe como una onda de espines con <span class="hl">vector de propagación Q</span>: Q = 0 ferro; e<sup><i>i</i>Q·R</sup> = ±1 antiferro colineal; otro Q, hélice. Gana el Q que maximiza <i class="v">J</i>(Q) = Σ<i class="v">J</i><sub>δ</sub> cos Q·δ, y Q es donde aparecen los picos magnéticos de neutrones.</p>
<p><b>Cúbica simple</b> (6 vecinos, <i class="v">J</i>₁ &lt; 0):</p>
<table class="t">
<tr><th>Tipo</th><th>Q (π/a)</th><th>vecinos opuestos</th></tr>
<tr><td>F</td><td>(0,0,0)</td><td>0 de 6</td></tr>
<tr><td>A</td><td>(0,0,1)</td><td>2 de 6</td></tr>
<tr><td>C</td><td>(1,1,0)</td><td>4 de 6</td></tr>
<tr><td>G</td><td>(1,1,1)</td><td>6 de 6</td></tr>
</table>
<p>Gana <b>G</b> (tablero de ajedrez 3D: RbMnF₃, LaFeO₃). A y C requieren intercambio anisótropo (tipo A en LaMnO₃, por orden orbital). En bcc los 8 vecinos quedan opuestos (MnF₂ es su versión tetragonal).</p>
<p><b>FCC</b> con <i class="v">J</i>₁ (12 vecinos, 90°) y <i class="v">J</i>₂ (6 vecinos, 180°): tipo I (planos 001) con <i class="v">E</i>/<i class="v">NS</i>² = −4|<i class="v">J</i>₁| + 6|<i class="v">J</i>₂|; tipo II (planos 111) con −6|<i class="v">J</i>₂|. Si <span class="hl">|<i>J</i>₂| > ⅓|<i>J</i>₁| ⇒ tipo II</span>: MnO, FeO, CoO y NiO, como predicen Goodenough–Kanamori.</p>`,
    },
    {
      title: "Frustración, hélices e inclinación",
      body: `
<p><span class="hl">Frustración geométrica:</span> en un triángulo con <i class="v">J</i> &lt; 0, si dos espines son opuestos el tercero no puede serlo a ambos. El mínimo clásico tiene <i class="v">S</i><sub>tot</sub> = 0 con espines a <b>120°</b> (<i class="v">E</i> = −3|<i class="v">J</i>|<i class="v">S</i>², mejor que el colineal −2|<i class="v">J</i>|<i class="v">S</i>²).</p>
<p>Índice de frustración <b><i>f</i> = θ/<i>T<sub>N</sub></i></b>: MnF₂ (bipartita) ≈ 1,2; MnO (fcc) ≈ 5,3. En redes kagome y pirocloro puede no haber orden nunca (<b>líquidos de espín</b>).</p>
<p><span class="hl">Hélice:</span> cadena con <i class="v">J</i>₁ y <i class="v">J</i>₂ &lt; 0 en competencia: cos <i class="v">q</i>*<i class="v">a</i> = <i class="v">J</i>₁/4|<i class="v">J</i>₂| (si |<i class="v">J</i>₂| > ¼|<i class="v">J</i>₁|). El espín gira de plano en plano con periodo en general inconmensurable (Ho, Dy, Tb).</p>
<p><span class="hl">Inclinación (Dzyaloshinskii–Moriya):</span> sin centro de inversión entre dos iones aparece <b>D</b>·(<b>S</b>₁×<b>S</b>₂), que los quiere perpendiculares. Resultado: un pequeño ángulo φ ≃ <i class="v">D</i>/4|<i class="v">J</i>| y un momento neto débil ⊥ a <b>L</b>: <b>ferromagnetismo débil</b> (α-Fe₂O₃, La₂CuO₄).</p>
<div class="note">Desde 2022: <b>altermagnetismo</b> (MnTe), con <i class="v">M</i> = 0 pero bandas de espín separadas.</div>`,
    },
    {
      title: "Ferrimagnetismo: la magnetita",
      body: `
<p>Fe₃O₄ = FeO·Fe₂O₃: dos Fe³⁺ (5 μ<sub>B</sub>) y un Fe²⁺ (4 μ<sub>B</sub>). Todos paralelos darían 14 μ<sub>B</sub>; se miden <b>4,1 μ<sub>B</sub></b> por fórmula.</p>
<div class="eq">Néel: μ<sub>neto</sub> = (5 + 4)<sub>sitios B</sub> − 5<sub>sitio A</sub> = 4 μ<sub>B</sub></div>
<p>Los Fe³⁺ de los sitios A y B se cancelan; solo queda el Fe²⁺. <span class="hl">Antiferro por dentro, ferro por fuera</span>: <i class="v">M</i> = |<i class="v">M</i><sub>A</sub> − <i class="v">M</i><sub>B</sub>| ≠ 0, con dominios, histéresis y <i class="v">T<sub>c</sub></i>.</p>
<p>Modelo de Néel con <i class="v">C</i><sub>A</sub> ≠ <i class="v">C</i><sub>B</sub>:</p>
<div class="eq"><i>T<sub>c</sub></i> = μ√(<i>C</i><sub>A</sub><i>C</i><sub>B</sub>),&nbsp;&nbsp; <i>M</i><sub>A</sub>/<i>M</i><sub>B</sub> = −√(<i>C</i><sub>A</sub>/<i>C</i><sub>B</sub>) ≠ −1</div>
<p>El estado antiparalelo gana si la interacción entre subredes supera a las de dentro: μ<i class="v">M</i><sub>A</sub><i class="v">M</i><sub>B</sub> > ½(α<i class="v">M</i><sub>A</sub>² + β<i class="v">M</i><sub>B</sub>²).</p>
<p><b>Hipérbola de Néel:</b> 1/χ = <i class="v">T</i>/<i class="v">C</i> + 1/χ₀ − σ/(<i class="v">T</i>−θ′). A <i class="v">T</i> alta parece antiferro (corta en <i class="v">T</i> &lt; 0); cerca de <i class="v">T<sub>c</sub></i> se curva y llega a cero (parece ferro). En la magnetita, sobre <i class="v">T<sub>c</sub></i> ≈ 858 K, 1/χ es una <b>curva, no una recta</b>: firma del ferrimagneto.</p>`,
    },
    {
      title: "Ferritas de espinela y granates",
      viz: "compensation",
      body: `
<p><b>Espinela inversa</b> (Fe³⁺)<sub>A</sub>[M²⁺Fe³⁺]<sub>B</sub>O₄, 1 sitio tetraédrico A y 2 octaédricos B por fórmula. Domina <i class="v">J</i><sub>AB</sub> y los Fe³⁺ se cancelan: <span class="hl">μ<sub>neto</sub> = μ(M²⁺)</span>.</p>
<table class="t">
<tr><th>Ferrita</th><th>M²⁺</th><th>predicho</th><th>Kittel</th></tr>
<tr><td>MnFe₂O₄</td><td>d⁵</td><td>5</td><td>5,0</td></tr>
<tr><td>Fe₃O₄</td><td>d⁶</td><td>4</td><td>4,1</td></tr>
<tr><td>NiFe₂O₄</td><td>d⁸</td><td>2</td><td>2,4</td></tr>
<tr><td>CuFe₂O₄</td><td>d⁹</td><td>1</td><td>1,3</td></tr>
</table>
<p><b>Efecto del zinc:</b> Zn²⁺ (sin momento) va a sitios A y empuja Fe³⁺ a B. Para (Zn<sub>x</sub>Fe<sub>1−x</sub>)<sub>A</sub>[Ni<sub>1−x</sub>Fe<sub>1+x</sub>]<sub>B</sub>: μ = 2 + 8<i class="v">x</i>. <b>Quitar momento de la subred que resta aumenta el total</b> (para <i class="v">x</i> pequeño).</p>
<p><b>Granates:</b> YIG Y₃Fe₅O₁₂: 3 Fe³⁺ (d) contra 2 Fe³⁺ (a); <i class="v">n<sub>B</sub></i> = 15 − 10 = 5 μ<sub>B</sub> ⇒ <i class="v">M<sub>s</sub></i> ≈ 196 G. Línea de resonancia estrechísima: microondas y magnónica.</p>
<p><b>GdIG</b> Gd₃Fe₅O₁₂: Gd³⁺ (7 μ<sub>B</sub>) opuesto al hierro y débilmente acoplado: <i class="v">n<sub>B</sub></i>(0) = 21 − 5 = 16 μ<sub>B</sub>. Al calentar, el Gd se desordena antes: en <span class="hl"><i>T</i><sub>comp</sub> ≈ 290 K</span> las subredes se igualan, <i class="v">M</i> = 0 y cambia de sentido. Cada subred sigue ordenada; el campo coercitivo diverge.</p>`,
    },
    {
      title: "Ejemplos con datos reales",
      body: `
<p><b>RbMnF₃</b> (cúbica simple, <i class="v">a</i> = 4,24 Å, <i class="v">S</i> = 5/2, <i class="v">z</i> = 6). Magnones antiferro ω = ω<sub>ex</sub>|sen <i class="v">ka</i>| ≃ ω<sub>ex</sub><i class="v">ka</i>, <b>lineales en k</b> (en el ferro ∝ <i class="v">k</i>²) ⇒ <i class="v">C</i><sub>mag</sub> ∝ <i class="v">T</i>³.</p>
<ol>
<li>Pendiente medida ħ<i class="v">v</i>/<i class="v">k<sub>B</sub></i> ≈ 250 K·Å.</li>
<li>Teoría: ħω ≃ 4√3|<i class="v">J</i>|<i class="v">Sak</i> ⇒ |<i class="v">J</i>|/<i class="v">k<sub>B</sub></i> ≈ 3,4 K.</li>
<li>Predicción de campo medio: <i class="v">T<sub>N</sub></i> = 2<i class="v">z</i>|<i class="v">J</i>|<i class="v">S</i>(<i class="v">S</i>+1)/3 ≈ 119 K. Medido: ≈ 83 K. El cociente 0,7 es el de los cálculos exactos en 3D.</li>
</ol>
<p><b>MnF₂</b> (<i class="v">T<sub>N</sub></i> = 67 K, <i class="v">z</i> = 8, <i class="v">B<sub>E</sub></i> = 540 kG, <i class="v">B<sub>A</sub></i> = 8,8 kG):</p>
<ul>
<li>|<i class="v">J</i>|/<i class="v">k<sub>B</sub></i> ≈ 1,4 K; χ<sub>⊥</sub> = <i class="v">M</i>/<i class="v">B<sub>E</sub></i> ≈ 2,7×10⁻⁴ emu/g.</li>
<li><b>Spin-flop</b>: con campo a lo largo del eje fácil, los espines saltan a perpendicular en <i class="v">B</i><sub>SF</sub> = √(2<i class="v">B<sub>A</sub>B<sub>E</sub></i>) ≈ 97 kG (medido 93).</li>
<li><b>Resonancia AF</b>: ω₀ = γ√(<i class="v">B<sub>A</sub></i>(<i class="v">B<sub>A</sub></i> + 2<i class="v">B<sub>E</sub></i>)) ⇒ <i class="v">f</i>₀ ≈ 274 GHz (medido 260). El intercambio la lleva de GHz a cientos de GHz.</li>
</ul>
<div class="note">Dos parámetros (<i class="v">B<sub>E</sub></i>, <i class="v">B<sub>A</sub></i>) describen a la vez la susceptibilidad, el spin-flop y la resonancia.</div>`,
    },
    {
      title: "Aplicaciones",
      body: `
<ul>
<li><b>Magnetorresistencia gigante</b> (Nobel 2007): capas de Fe separadas por Cr, acopladas antiferro. Cabezales de disco con una capa antiferro que fija la dirección (<b>exchange bias</b>).</li>
<li><b>Espintrónica antiferro</b>: sin campo parásito (<i class="v">M</i> = 0) y resonancia en THz (NiO: 1,09 THz, ~1000 veces más rápido que un ferro). Escritura eléctrica de bits en CuMnAs (2016).</li>
<li><b>Ferritas y YIG</b>: núcleos de RF sin corrientes de Foucault (son aislantes), filtros de microondas, imanes de ferrita.</li>
<li><b>Cupratos</b>: el La₂CuO₄ es un antiferro de espín ½ con superintercambio a 180° (<i class="v">J</i><sub>lit</sub> = 4<i class="v">t<sub>pd</sub></i>⁴/Δ²<i class="v">U</i> ≈ 0,12 eV; medido 0,13). Al doparlo, el orden muere y aparece la superconductividad.</li>
<li><b>Magnetita</b>: bacterias magnetotácticas, paleomagnetismo, hipertermia.</li>
</ul>
<div class="note y"><b>Idea central:</b> el orden magnético más común en los aislantes es antiparalelo y nace de la mecánica cuántica (Pauli), no del magnetismo clásico.</div>`,
    },
  ],
  formulas: [
    ["Parámetro de orden AF", "<b>L</b> = <b>M</b><sub>A</sub> − <b>M</b><sub>B</sub>"],
    ["Néel", "<i>T<sub>N</sub></i> = μ<i>C</i>, &nbsp;χ = 2<i>C</i>/(<i>T</i> + <i>T<sub>N</sub></i>)"],
    ["Con ε intra-subred", "θ/<i>T<sub>N</sub></i> = (μ+ε)/(μ−ε)"],
    ["Bajo T_N", "χ<sub>⊥</sub> = 1/μ, &nbsp;χ<sub>∥</sub>(0) = 0"],
    ["Hubbard", "<i>J</i> = −2<i>t</i>²/<i>U</i>"],
    ["Superintercambio", "<i>J</i><sub>SE</sub> = −2<i>t<sub>pd</sub></i>⁴/(Δ²<i>U</i>)"],
    ["FCC tipo II", "|<i>J</i>₂| > ⅓|<i>J</i>₁|"],
    ["Ferri de Néel", "<i>T<sub>c</sub></i> = μ√(<i>C</i><sub>A</sub><i>C</i><sub>B</sub>), &nbsp;<i>M</i><sub>A</sub>/<i>M</i><sub>B</sub> = −√(<i>C</i><sub>A</sub>/<i>C</i><sub>B</sub>)"],
    ["Spin-flop", "<i>B</i><sub>SF</sub> = √(2<i>B<sub>A</sub>B<sub>E</sub></i>)"],
    ["Resonancia AF", "ω₀ = γ√(<i>B<sub>A</sub></i>(<i>B<sub>A</sub></i> + 2<i>B<sub>E</sub></i>))"],
  ],
  questions: [
    { q: "En un antiferromagneto ideal, ¿cuál es el parámetro de orden adecuado?", o: ["La magnetización alternada L = M<sub>A</sub> − M<sub>B</sub>", "La magnetización total M = M<sub>A</sub> + M<sub>B</sub>", "La polarización eléctrica P", "La densidad de electrones de conducción"], a: 0, e: "M = 0 a toda temperatura; L = 0 sobre T<sub>N</sub> y L ≠ 0 por debajo." },
    { q: "¿Cuál de estas redes NO es bipartita?", o: ["FCC", "Cúbica simple", "BCC", "Cadena lineal"], a: 0, e: "La fcc contiene triángulos de vecinos; por eso un antiferro en fcc está frustrado." },
    { q: "¿Por qué la difracción de neutrones, y no la de rayos X, reveló el orden antiferromagnético del MnO?", o: ["Los neutrones tienen espín y ven la celda magnética doble", "Los rayos X no penetran en el MnO y solo sondean su superficie", "Los neutrones tienen carga y los dispersa el campo eléctrico de los iones", "El MnO es amorfo y no da picos de Bragg con rayos X"], a: 0, e: "Los neutrones ven la celda magnética (8,85 Å); los rayos X ven la carga (4,43 Å). Bajo T<sub>N</sub> aparecen picos extra a mitad de camino de los nucleares (Shull, Strauser y Wollan)." },
    { q: "En el modelo de Néel de dos subredes idénticas, la susceptibilidad sobre T<sub>N</sub> es:", o: ["χ = 2C/(T + T<sub>N</sub>)", "χ = C/(T − T<sub>N</sub>)", "χ = C/T", "χ = 2C/(T − T<sub>N</sub>)"], a: 0, e: "Cada subred es un paramagneto que siente −μ veces la otra. La recta de 1/χ corta el eje en −T<sub>N</sub>." },
    { q: "Experimentalmente θ/T<sub>N</sub> está entre 1 y 5. Si se añade una interacción ε dentro de cada subred:", o: ["θ/T<sub>N</sub> = (μ+ε)/(μ−ε)", "θ = T<sub>N</sub> siempre", "θ/T<sub>N</sub> = (μ−ε)/(μ+ε) < 1", "θ no depende de ε"], a: 0, e: "T<sub>N</sub> = (μ−ε)C y θ = (μ+ε)C: θ suma las interacciones y T<sub>N</sub> las resta. Para MnO, 5,3 ⇒ ε/μ ≈ 0,68." },
    { q: "Para el NiO, T<sub>N</sub> = 525 K y θ ≈ 2000 K. ¿Cuánto vale ε/μ?", o: ["≈ 0,58", "≈ 0,26", "≈ 3,8", "≈ 1,0"], a: 0, e: "ε/μ = (θ/T<sub>N</sub> − 1)/(θ/T<sub>N</sub> + 1) = (3,81 − 1)/(3,81 + 1) ≈ 0,58." },
    { q: "Por debajo de T<sub>N</sub>, la susceptibilidad paralela al eje de los espines χ<sub>∥</sub> a T = 0 vale:", o: ["Cero", "1/μ", "Infinito", "2C/T<sub>N</sub>"], a: 0, e: "Cada subred está saturada y un campo paralelo no puede alargar los espines. En cambio χ<sub>⊥</sub> = 1/μ: el campo inclina las subredes. Al calentar, χ<sub>∥</sub> sube hasta χ<sub>⊥</sub> en T<sub>N</sub>." },
    { q: "Para un antiferro policristalino a T = 0, la susceptibilidad es:", o: ["⅔ de χ(T<sub>N</sub>)", "Igual a χ(T<sub>N</sub>)", "Cero", "⅓ de χ(T<sub>N</sub>)"], a: 0, e: "Promedio sobre orientaciones, un tercio paralelo y dos tercios perpendicular: χ = ⅓χ<sub>∥</sub> + ⅔χ<sub>⊥</sub> con χ<sub>∥</sub> = 0 y χ<sub>⊥</sub> = χ(T<sub>N</sub>)." },
    { q: "La interacción dipolar entre iones Mn²⁺ en el MnO equivale a ~0,6 K, mientras T<sub>N</sub> = 116 K. Esto prueba que el acoplamiento antiferro es:", o: ["De canje: electrostático más principio de Pauli", "Dipolar magnético, reforzado por la anisotropía del cristal", "Gravitacional", "Debido al campo de Lorentz de los dipolos vecinos"], a: 0, e: "J = (E<sub>S</sub> − E<sub>T</sub>)/2 viene de la distinta energía de Coulomb de las configuraciones orbitales simétrica y antisimétrica." },
    { q: "En el modelo de Hubbard de dos sitios con U ≫ t, la constante de canje resulta:", o: ["J = −2t²/U (antiferro)", "J = +2t²/U (ferro)", "J = −U/t", "J = 0"], a: 0, e: "El triplete no puede saltar (Pauli); el singlete se mezcla con el estado doblemente ocupado y baja a −4t²/U." },
    { q: "La idea física del intercambio cinético es que:", o: ["Un salto virtual al vecino baja la energía solo si su espín es opuesto", "Los espines paralelos se atraen magnéticamente y bajan su energía de Coulomb", "Los electrones de espín opuesto se repelen más y prefieren quedarse quietos", "El salto virtual al vecino está prohibido para espines antiparalelos"], a: 0, e: "La excursión virtual al sitio vecino baja la energía cinética. Pauli prohíbe el salto si el vecino tiene el mismo espín: solo los antiparalelos ganan energía cinética." },
    { q: "En el superintercambio a través de un oxígeno, J<sub>SE</sub> = −2t<sub>pd</sub>⁴/(Δ²U). Si t<sub>pd</sub> disminuye un 10 %, J:", o: ["Disminuye ≈ 34 %", "Disminuye 10 %", "Disminuye 20 %", "No cambia"], a: 0, e: "0,9⁴ ≈ 0,66: son cuatro saltos virtuales. Por eso es muy sensible a la distancia." },
    { q: "Según las reglas de Goodenough–Kanamori, un enlace metal–oxígeno–metal a 180° entre orbitales semillenos da:", o: ["Antiferromagnetismo fuerte", "Ferromagnetismo débil", "Ninguna interacción", "Ferromagnetismo fuerte"], a: 0, e: "A 180° ambos metales comparten el mismo orbital p del oxígeno; a 90° (p<sub>x</sub> ⊥ p<sub>y</sub>) resulta ferro débil por Hund en el oxígeno." },
    { q: "En el MnO, el orden magnético lo fija principalmente:", o: ["J₂, entre segundos vecinos a 180°", "J₁, entre primeros vecinos a 90°, por estar más cerca", "La interacción dipolar entre los iones Mn²⁺", "El campo cristalino"], a: 0, e: "«El vecino más lejano manda»: J₂ domina aunque los segundos vecinos estén más lejos, porque el camino a 180° es mucho más eficiente para el superintercambio." },
    { q: "En una red cúbica simple con solo J₁ < 0 entre primeros vecinos, ¿qué orden gana?", o: ["Tipo G (Q = π/a(1,1,1))", "Tipo A, con planos ferro alternados", "Tipo C, con cadenas ferro alternadas", "Ferromagnético"], a: 0, e: "Cada espín tiene sus 6 vecinos opuestos. Es el tablero de ajedrez 3D de RbMnF₃ y LaFeO₃. A y C necesitan intercambio anisótropo." },
    { q: "En una red FCC con J₁ y J₂ antiferro, el orden tipo II (planos 111 alternados) gana si:", o: ["|J₂| > ⅓|J₁|", "|J₂| < ⅓|J₁|", "J₁ = 0 exactamente", "J₂ > 0"], a: 0, e: "E<sub>II</sub> = −6|J₂| frente a E<sub>I</sub> = −4|J₁| + 6|J₂|. MnO, FeO, CoO y NiO son tipo II." },
    { q: "El índice de frustración f = θ/T<sub>N</sub> es ≈ 1,2 en MnF₂ y ≈ 5,3 en MnO. Esto se debe a que:", o: ["El MnO (fcc) está frustrado y su T<sub>N</sub> baja", "El MnO tiene más espín por ion y por eso θ es mayor", "El MnF₂ es ferromagnético y su θ coincide con T<sub>c</sub>", "El MnO no llega a ordenarse a ninguna temperatura"], a: 0, e: "MnF₂ es bipartito; en el MnO (fcc) hay interacciones en competencia que bajan T<sub>N</sub>. La energía de J₁ entra en θ pero se pierde en el orden. En kagome y pirocloro puede no haber orden nunca." },
    { q: "Tres espines en un triángulo con J < 0 (clásicos). Su configuración de mínima energía es:", o: ["A 120° entre sí, con S<sub>tot</sub> = 0", "Dos arriba y uno abajo", "Todos paralelos", "Todos perpendiculares al plano"], a: 0, e: "U = |J|(S<sub>tot</sub>² − 3S²) es mínimo con S<sub>tot</sub> = 0: E = −3|J|S², mejor que el colineal (−2|J|S²)." },
    { q: "La interacción de Dzyaloshinskii–Moriya D·(S₁×S₂) aparece cuando no hay centro de inversión entre los iones y produce:", o: ["Una inclinación de las subredes y ferromagnetismo débil", "Un orden colineal perfecto, con momento neto exactamente nulo", "Superconductividad en el plano de los iones de cobre", "Un aumento de T<sub>N</sub> por la interacción dipolar entre iones"], a: 0, e: "Ejemplos: α-Fe₂O₃ y La₂CuO₄. Heisenberg quiere los espines opuestos y DM perpendiculares; el compromiso es un ángulo φ ≃ D/4|J| y un momento neto pequeño." },
    { q: "La magnetita Fe₃O₄ tiene un momento medido de 4,1 μ<sub>B</sub> por fórmula. La explicación de Néel es:", o: ["Los Fe³⁺ de A y B se cancelan y queda el Fe²⁺", "Todos los momentos de Fe son paralelos y suman 14 μ<sub>B</sub>", "El Fe²⁺ tiene momento nulo y el neto viene del oxígeno", "Es un antiferro perfecto con un pequeño momento inclinado"], a: 0, e: "μ<sub>neto</sub> = (5 + 4)<sub>B</sub> − 5<sub>A</sub> = 4 μ<sub>B</sub>: antiferro por dentro, ferro por fuera." },
    { q: "En el modelo de Néel de un ferrimagneto con constantes de Curie C<sub>A</sub> ≠ C<sub>B</sub>, la temperatura de orden es:", o: ["T<sub>c</sub> = μ√(C<sub>A</sub>C<sub>B</sub>)", "T<sub>c</sub> = μ(C<sub>A</sub> + C<sub>B</sub>)", "T<sub>c</sub> = μ|C<sub>A</sub> − C<sub>B</sub>|", "T<sub>c</sub> = 0"], a: 0, e: "Del determinante [[T, μC<sub>A</sub>],[μC<sub>B</sub>, T]] = 0. Con C<sub>A</sub> = C<sub>B</sub> se recupera T<sub>N</sub> = μC." },
    { q: "Si C<sub>A</sub> = 4C<sub>B</sub> en un ferrimagneto de Néel, justo en T<sub>c</sub> el cociente M<sub>A</sub>/M<sub>B</sub> es:", o: ["−2", "−4", "−1", "+2"], a: 0, e: "M<sub>A</sub>/M<sub>B</sub> = −√(C<sub>A</sub>/C<sub>B</sub>) = −2, y T<sub>c</sub> = μ√(4C<sub>B</sub>²) = 2μC<sub>B</sub>." },
    { q: "¿Cuál es la firma experimental de un ferrimagneto en 1/χ(T) sobre T<sub>c</sub>?", o: ["Una hipérbola que se curva hasta cero en T<sub>c</sub>", "Una recta que pasa por el origen, como en Curie", "Una recta que corta el eje T en +T<sub>c</sub>, como un ferro", "Una constante independiente de T"], a: 0, e: "Es la hipérbola de Néel: a alta T parece antiferro y cerca de T<sub>c</sub> cae a cero como un ferro. 1/χ = T/C + 1/χ₀ − σ/(T − θ′). La magnetita lo muestra sobre T<sub>c</sub> ≈ 858 K." },
    { q: "En una ferrita de espinela inversa (Fe³⁺)<sub>A</sub>[M²⁺Fe³⁺]<sub>B</sub>O₄, el momento neto por fórmula es:", o: ["El momento del ion M²⁺", "La suma de los tres momentos", "Cero", "El doble del momento del Fe³⁺"], a: 0, e: "Los dos Fe³⁺ (uno en A y otro en B) se cancelan. NiFe₂O₄ ≈ 2, CuFe₂O₄ ≈ 1, MnFe₂O₄ ≈ 5 μ<sub>B</sub>." },
    { q: "Al sustituir un poco de Zn²⁺ (no magnético) en una ferrita de níquel, el momento total:", o: ["Aumenta (μ = 2 + 8x)", "Disminuye, porque el Zn no tiene momento", "No cambia", "Se anula"], a: 0, e: "El Zn va a sitios A y quita momento a la subred que resta. Empuja Fe³⁺ a sitios B: (7 + 3x) − 5(1 − x) = 2 + 8x, válido para x pequeño." },
    { q: "Para Co<sub>1−x</sub>Zn<sub>x</sub>Fe₂O₄ (Co²⁺: 3 μ<sub>B</sub>) con x pequeño, el momento por fórmula es:", o: ["3 + 7x", "3 − 3x", "3 + 8x", "3x"], a: 0, e: "B: Co<sub>1−x</sub>(3) + Fe<sub>1+x</sub>(5) = 8 + 2x; A: Fe<sub>1−x</sub>(5) = 5 − 5x. Neto: 3 + 7x." },
    { q: "En el granate de gadolinio (GdIG), la temperatura de compensación (≈ 290 K) es aquella en la que:", o: ["M neta = 0 porque las subredes se igualan, aunque siguen ordenadas", "El material pierde todo orden magnético y pasa a ser paramagnético", "Las subredes se desordenan y la magnetización de cada una cae a cero", "El Gd se vuelve ferromagnético y su momento domina al del hierro"], a: 0, e: "Al cruzar T<sub>comp</sub>, M neta cambia de signo. El Gd³⁺ está débilmente acoplado y se desordena antes que el hierro al calentar. En T<sub>comp</sub> el campo coercitivo diverge." },
    { q: "El YIG (Y₃Fe₅O₁₂) tiene n<sub>B</sub> = 5 μ<sub>B</sub> por fórmula porque:", o: ["3 Fe³⁺ en d se oponen a 2 Fe³⁺ en a: 15 − 10 = 5", "Todos los Fe³⁺ son paralelos, aunque el canje reduce su momento", "El Y³⁺ aporta 5 μ<sub>B</sub> y los Fe³⁺ se cancelan entre sí", "Solo un Fe³⁺ por fórmula conserva su momento de 5 μ<sub>B</sub>"], a: 0, e: "El Y³⁺ no es magnético. M<sub>s</sub> ≈ 196 G. Su línea de resonancia muy estrecha lo hace ideal para microondas y magnónica." },
    { q: "Los magnones de un antiferromagneto como RbMnF₃ tienen dispersión ______ y por eso su calor específico va como ______.", o: ["lineal en k; T³", "cuadrática en k; T<sup>3/2</sup>", "lineal en k; T<sup>3/2</sup>", "constante; e<sup>−Δ/T</sup>"], a: 0, e: "ω = ω<sub>ex</sub>|sen ka| ≃ ω<sub>ex</sub>ka, como fonones acústicos (Debye T³). En el ferro, ω ∝ k² da T<sup>3/2</sup>." },
    { q: "Para RbMnF₃, el campo medio predice T<sub>N</sub> ≈ 119 K y se mide ≈ 83 K. ¿Por qué?", o: ["El campo medio ignora las fluctuaciones y sobrestima T<sub>N</sub>", "El campo medio subestima T<sub>N</sub> porque ignora el canje entre segundos vecinos", "Hay un error en el valor de J obtenido por neutrones", "El RbMnF₃ es ferrimagnético y su T<sub>c</sub> real es menor"], a: 0, e: "El cociente ≈ 0,7 coincide con el de los cálculos exactos en 3D." },
    { q: "En MnF₂, el campo de spin-flop es:", o: ["B<sub>SF</sub> = √(2B<sub>A</sub>B<sub>E</sub>) ≈ 97 kG", "B<sub>SF</sub> = B<sub>E</sub> = 540 kG", "B<sub>SF</sub> = B<sub>A</sub> = 8,8 kG", "B<sub>SF</sub> = 0"], a: 0, e: "Los espines saltan a la orientación perpendicular cuando la ganancia ½χ<sub>⊥</sub>B² supera la anisotropía. Medido: 93 kG." },
    { q: "Una ventaja de la espintrónica antiferromagnética frente a la ferromagnética es:", o: ["No hay campo parásito (M = 0) y la resonancia está en THz", "Los antiferros tienen M muy grande y se leen con más facilidad", "Funcionan solo a T = 0, donde no hay magnones", "No necesitan canje y su resonancia está en kHz"], a: 0, e: "La dinámica es ~1000 veces más rápida que en un ferro (GHz). NiO resuena a 1,09 THz. En 2016 se escribieron bits eléctricamente en CuMnAs." },
    { q: "El La₂CuO₄, compuesto madre de los cupratos superconductores, es:", o: ["Un antiferro de espín ½ que, dopado, da superconductividad", "Un ferromagneto de bandas como el Ni, con momento fraccionario", "Un ferrimagneto como la magnetita, con dos subredes de Cu distintas", "Un paramagneto de Pauli, metálico y sin orden magnético"], a: 0, e: "El superintercambio Cu–O–Cu es a 180°; al doparlo el orden muere y aparece la superconductividad. Su canje J<sub>lit</sub> ≈ 0,12 eV (medido 0,13) es uno de los más grandes conocidos." },
  ],
});
