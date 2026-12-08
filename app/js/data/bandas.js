addTopic({
  id: "bandas",
  title: "Teoría de bandas",
  icon: "〰",
  color: "#58c4dd",
  day: 1,
  source: "Teoría de Bandas de los Sólidos.pdf",
  cards: [
    {
      title: "¿De dónde salen las bandas?",
      body: `
<p>Un cristal tiene unos 10<sup>22</sup> electrones por cm³. El problema exacto de muchos cuerpos es imposible, así que la teoría de bandas usa dos aproximaciones:</p>
<ul>
<li><span class="hb">Born–Oppenheimer (adiabática):</span> los iones, mucho más pesados, quedan fijos en la red.</li>
<li><span class="hb">Electrón independiente:</span> cada electrón siente un potencial efectivo <i class="v">U</i>(<b>r</b>) de los iones y del promedio de los demás electrones.</li>
</ul>
<p>Como la red es periódica, <i class="v">U</i>(<b>r</b>+<b>R</b>) = <i class="v">U</i>(<b>r</b>). Solo con esa propiedad los niveles permitidos se agrupan en <span class="hl">bandas</span> separadas por <span class="hl">bandas prohibidas (gaps)</span>.</p>
<div class="note">Dos caminos que llegan a lo mismo: desde los <b>electrones libres</b> (un potencial débil abre gaps en los planos de Bragg) o desde los <b>átomos</b> (al acercar <i class="v">N</i> átomos, cada nivel se abre en <i class="v">N</i> niveles: enlace fuerte).</div>
<div class="note r"><b>Límites:</b> falla cuando dominan las correlaciones (aislantes de Mott como el NiO, cupratos). DFT con LDA/GGA tiende a subestimar los gaps.</div>`,
    },
    {
      title: "Teorema de Bloch",
      viz: "bloch",
      body: `
<p>Las autofunciones de un hamiltoniano periódico pueden escribirse como una <span class="hl">onda plana modulada con la periodicidad de la red</span>:</p>
<div class="eq">ψ<sub><i>n</i><b>k</b></sub>(<b>r</b>) = e<sup><i>i</i><b>k</b>·<b>r</b></sup> <i>u</i><sub><i>n</i><b>k</b></sub>(<b>r</b>),&nbsp;&nbsp; <i>u</i><sub><i>n</i><b>k</b></sub>(<b>r</b>+<b>R</b>) = <i>u</i><sub><i>n</i><b>k</b></sub>(<b>r</b>)</div>
<p>Equivale a ψ(<b>r</b>+<b>R</b>) = e<sup><i>i</i><b>k</b>·<b>R</b></sup>ψ(<b>r</b>). Consecuencias que conviene saber de memoria:</p>
<ul>
<li>|ψ|² es igual en todas las celdas: el electrón está deslocalizado y <b>una red perfecta no lo dispersa</b>. La resistividad viene de las desviaciones de la periodicidad (sobre todo vibraciones).</li>
<li><b>k</b> está definido salvo un vector <b>G</b> de la red recíproca: basta tomar <b>k</b> en la 1.ª zona de Brillouin. ħ<b>k</b> es el <span class="hl">momento cristalino</span>, no el momento real.</li>
<li>Con <i class="v">N</i> celdas hay <i class="v">N</i> valores de <b>k</b> por banda ⇒ <span class="hl">2<i>N</i> estados por banda</span> contando espín.</li>
<li>Dinámica semiclásica: <b>v</b> = (1/ħ)∇<sub><b>k</b></sub><i>E</i>, ħ d<b>k</b>/d<i>t</i> = <b>F</b>, y (1/<i>m</i>*)<sub><i>ij</i></sub> = (1/ħ²)∂²<i>E</i>/∂<i>k<sub>i</sub></i>∂<i>k<sub>j</sub></i>.</li>
</ul>`,
    },
    {
      title: "Llenado de bandas: metal, semimetal, semiconductor, aislante",
      body: `
<p>Cada banda admite <b>2 electrones por celda primitiva</b>. El carácter del sólido depende de cuántos electrones aporta cada celda y de si las bandas se solapan.</p>
<table class="t">
<tr><th>Tipo</th><th>Situación</th><th>Ejemplos</th></tr>
<tr><td>Metal</td><td>banda parcialmente llena; <i class="v">E<sub>F</sub></i> dentro de la banda</td><td>Na, K, Cu, Al</td></tr>
<tr><td>Semimetal</td><td>BV y BC se solapan un poco; pocos portadores</td><td>Bi, Sb, grafito</td></tr>
<tr><td>Semiconductor</td><td>gap de décimas de eV hasta ~3 eV</td><td>Si, Ge, GaAs</td></tr>
<tr><td>Aislante</td><td>gap grande, > 3–4 eV</td><td>diamante, SiO₂</td></tr>
</table>
<ul>
<li><b>Impar</b> de electrones por celda ⇒ metal (alcalinos, Cu, Ag, Au).</li>
<li><b>Par</b> ⇒ aislante o semiconductor si hay gap; pero si las bandas se solapan es metal: por eso Mg, Ca, Zn y Cd (divalentes) conducen.</li>
<li><span class="hl">Silicio:</span> 2 átomos por celda × 4 electrones = 8 electrones, que llenan exactamente 4 bandas de valencia.</li>
</ul>
<div class="note y">La frontera semiconductor/aislante es convencional: depende de si <i class="v">k<sub>B</sub>T</i> (0,0259 eV a 300 K) o el dopaje pueden poblar la BC. En un intrínseco, <i class="v">n</i> ∝ exp(−<i class="v">E<sub>g</sub></i>/2<i class="v">k<sub>B</sub>T</i>).</div>`,
    },
    {
      title: "Enlace fuerte, masa efectiva y huecos",
      viz: "tightBinding",
      body: `
<p>Para una cadena con un orbital por átomo:</p>
<div class="eq"><i>E</i>(<i>k</i>) = ε₀ − 2<i>t</i> cos(<i>ka</i>),&nbsp;&nbsp; −π/<i>a</i> &lt; <i>k</i> ≤ π/<i>a</i></div>
<ul>
<li><i class="v">t</i> > 0 es la <b>integral de salto</b> (solapamiento entre vecinos). El <span class="hl">ancho de banda es 4<i>t</i></span>: estrecho para orbitales internos, de varios eV para los de valencia.</li>
<li>Cerca del fondo <i class="v">E</i> ≈ ε₀ − 2<i class="v">t</i> + <i class="v">ta</i>²<i class="v">k</i>² ⇒ <span class="hl"><i>m</i>* = ħ²/(2<i>ta</i>²)</span>: más solapamiento ⇒ banda más ancha y masa menor.</li>
<li>Una <b>banda llena no conduce</b>: la suma de velocidades de todos sus estados es cero.</li>
<li>Cerca del techo la curvatura es negativa (<i class="v">m</i>* &lt; 0). Un electrón ausente en una banda casi llena se comporta como una carga positiva: el <span class="hl">hueco</span>.</li>
</ul>
<div class="note">Ejemplo (ejercicio 7): <i class="v">t</i> = 1 eV, <i class="v">a</i> = 3 Å ⇒ <i class="v">m</i>*/<i class="v">m</i>₀ = 3,81/(1·9) ≈ 0,42 y <i class="v">v</i><sub>máx</sub> = 2<i class="v">ta</i>/ħ ≈ 9×10⁵ m/s.</div>`,
    },
    {
      title: "Electrones casi libres: el origen del gap",
      body: `
<p>Si el potencial es una perturbación débil, las bandas son casi parábolas libres excepto cerca de los <b>planos de Bragg</b>, donde |<b>k</b>| = |<b>k</b>−<b>G</b>|. Ahí dos ondas planas se mezclan fuertemente y:</p>
<div class="eq"><i>E</i><sub>±</sub> = <i>E<sub>G</sub></i> ± |<i>U</i>(<i>G</i>)| &nbsp;⇒&nbsp; <i>E<sub>g</sub></i> = 2|<i>U</i>(<i>G</i>)|</div>
<p>Cuatro maneras equivalentes de entender el gap:</p>
<ul>
<li><b>Reflexión de Bragg:</b> en <i class="v">k</i> = <i class="v">n</i>π/<i class="v">a</i> la onda incidente y la reflejada forman <b>ondas estacionarias</b> con velocidad de grupo nula (d<i class="v">E</i>/d<i class="v">k</i> = 0).</li>
<li><b>Dos ondas estacionarias:</b> cos(π<i class="v">x</i>/<i class="v">a</i>) acumula carga sobre los iones (energía más baja); sen(π<i class="v">x</i>/<i class="v">a</i>) entre iones (más alta). Difieren en 2|<i class="v">U</i>(<i class="v">G</i>)|.</li>
<li><b>Soluciones evanescentes:</b> en el gap, <i class="v">k</i> es complejo; la onda crece o decae, así que no es un estado del cristal infinito (sí aparecen como estados de superficie e impurezas).</li>
<li><b>Enlace químico:</b> en Si, Ge y diamante, los híbridos <i class="v">sp</i>³ forman estados enlazantes (BV) y antienlazantes (BC). Gap grande para enlaces cortos: C 5,47 eV; Si 1,12; Ge 0,67.</li>
</ul>
<div class="note">Ejercicio 4: <i class="v">a</i> = 4 Å, <i class="v">U</i>₁ = 0,5 eV ⇒ <i class="v">E<sub>G</sub></i> = 3,81(π/4)² ≈ 2,35 eV, bordes en 2,85 y 1,85 eV, gap = 1,0 eV.</div>`,
    },
    {
      title: "Kronig–Penney y el peine de Dirac",
      viz: "kronig",
      body: `
<p>Kronig y Penney (1931) modelan el cristal como pozos y barreras rectangulares periódicas. Es exactamente soluble. En el límite de barreras finas y altas (<i class="v">V</i>₀<i class="v">b</i> fijo) queda un <b>peine de Dirac</b> y la relación de dispersión es:</p>
<div class="eq">cos(<i>ka</i>) = cos(<i>qa</i>) + <i>P</i> sen(<i>qa</i>)/(<i>qa</i>),&nbsp;&nbsp; <i>P</i> = <i>m</i>α<i>a</i>/ħ²,&nbsp; <i>q</i> = √(2<i>mE</i>)/ħ</div>
<ul>
<li>Solo hay estados donde <span class="hl">|<i>f</i>(<i>E</i>)| ≤ 1</span> (bandas). Si |<i class="v">f</i>| > 1, <i class="v">k</i> es complejo: gap.</li>
<li><i class="v">P</i> → 0: electrón libre. <i class="v">P</i> → ∞: niveles de una caja, <i class="v">E<sub>n</sub></i> = <i class="v">n</i>²π²ħ²/2<i class="v">ma</i>², y las bandas se estrechan (ancho ≈ 4<i class="v">E<sub>n</sub></i>/<i class="v">P</i>).</li>
<li>Acoplamiento débil: todos los gaps ≈ 2α/<i class="v">a</i>, porque en el peine todas las componentes de Fourier son iguales (<i class="v">U</i>(<i class="v">G</i>) = α/<i class="v">a</i>). En cristales reales <i class="v">U</i>(<i class="v">G</i>) decrece con <i class="v">G</i>, así que los gaps altos suelen ser menores.</li>
<li>Bordes de banda: <i class="v">f</i> = +1 en <i class="v">k</i> = 0 y <i class="v">f</i> = −1 en <i class="v">ka</i> = π.</li>
</ul>`,
    },
    {
      title: "Densidad de estados",
      body: `
<p><i class="v">g</i>(<i class="v">E</i>) cuenta estados por unidad de energía y volumen. Es lo que se necesita para concentraciones de portadores, calores específicos y espectros ópticos.</p>
<table class="t">
<tr><th>Dimensión</th><th>Electrón libre (con espín)</th></tr>
<tr><td>1D</td><td><i class="v">g</i> ∝ <i class="v">E</i><sup>−1/2</sup></td></tr>
<tr><td>2D</td><td><i class="v">g</i> = <i class="v">m</i>/πħ² (constante)</td></tr>
<tr><td>3D</td><td><i class="v">g</i> = (1/2π²)(2<i class="v">m</i>/ħ²)<sup>3/2</sup>√<i class="v">E</i></td></tr>
</table>
<ul>
<li>Donde ∇<sub><b>k</b></sub><i class="v">E</i> = 0 (mínimos, máximos, puntos de silla) hay <span class="hl">singularidades de van Hove</span>. En el gap, <i class="v">g</i> = 0.</li>
<li>Cerca de un borde parabólico, se cambia <i class="v">m</i> → <i class="v">m</i>*: <i class="v">g</i> ∝ (<i class="v">m</i>*)<sup>3/2</sup>√(<i class="v">E</i>−<i class="v">E<sub>c</sub></i>).</li>
<li>Energía de Fermi del gas libre 3D: <span class="hl"><i>E<sub>F</sub></i> = (ħ²/2<i>m</i>)(3π²<i>n</i>)<sup>2/3</sup></span>.</li>
</ul>
<div class="note">Sodio (ejercicio 3): <i class="v">n</i> = 2,65×10²² cm⁻³ ⇒ <i class="v">k<sub>F</sub></i> ≈ 0,92 Å⁻¹, <i class="v">E<sub>F</sub></i> ≈ 3,2 eV, <i class="v">v<sub>F</sub></i> ≈ 1,07×10⁶ m/s, <i class="v">T<sub>F</sub></i> ≈ 3,8×10⁴ K ≫ 300 K: gas fuertemente degenerado.</div>`,
    },
    {
      title: "Gaps reales, luz y puntos de alta simetría",
      body: `
<table class="t">
<tr><th>Material</th><th><i class="v">E<sub>g</sub></i> (eV, 300 K)</th><th>Tipo</th></tr>
<tr><td>InSb</td><td>0,17</td><td>directo</td></tr>
<tr><td>Ge</td><td>0,67</td><td>indirecto (mín. BC en L)</td></tr>
<tr><td>Si</td><td>1,12</td><td>indirecto (mín. BC a 85 % de Γ→X, 6 valles)</td></tr>
<tr><td>GaAs</td><td>1,42</td><td>directo en Γ</td></tr>
<tr><td>GaN</td><td>3,4</td><td>directo</td></tr>
<tr><td>Diamante</td><td>5,47</td><td>indirecto</td></tr>
</table>
<ul>
<li>Longitud de onda de corte: <span class="hl">λ(μm) ≈ 1,24/<i>E<sub>g</sub></i>(eV)</span>. Si absorbe el visible y es transparente por encima de 1,1 μm; el diamante es transparente al visible (1,6–3,1 eV).</li>
<li>Gap indirecto: absorber o emitir un fotón exige un <b>fonón</b> ⇒ el Si emite mal; el GaAs es buen emisor.</li>
<li>El gap <b>disminuye al calentar</b> (Varshni): <i class="v">E<sub>g</sub></i>(<i class="v">T</i>) = <i class="v">E<sub>g</sub></i>(0) − α<i class="v">T</i>²/(<i class="v">T</i>+β).</li>
<li>Ingeniería del gap: aleaciones (Al<sub>x</sub>Ga<sub>1−x</sub>As), confinamiento cuántico (el gap crece al reducir el tamaño), presión.</li>
<li>Convención: puntos interiores de la 1ZB con letras griegas (Γ, Δ, Λ, Σ); de la superficie con latinas (X, L, K, W, U). En la FCC, X es el centro de una cara cuadrada y L el de una cara hexagonal. La zona irreducible es 1/48 de la 1ZB en cristales cúbicos.</li>
</ul>`,
    },
    {
      title: "Historia en una tarjeta",
      body: `
<ul>
<li><b>Drude (1900)</b>: gas clásico de electrones. <b>Sommerfeld (1927–28)</b>: Pauli + Fermi–Dirac, corrige el calor específico. Seguía sin explicarse por qué unos sólidos aíslan.</li>
<li><b>Felix Bloch (1928)</b>: primer doctorando de <b>Heisenberg</b> en Leipzig. Con análisis de Fourier ve que la onda en una red periódica es una onda plana modulada. (En 1D equivale al teorema de Floquet, 1883.)</li>
<li><b>Peierls (1929–30)</b>: transporte, efecto Hall, huecos. <b>Brillouin (1930)</b>: zonas. <b>A. H. Wilson (1931)</b>: clasifica metales, semiconductores y aislantes por analogía con capas llenas. <b>Kronig–Penney (1931)</b>. <b>Wigner–Seitz (1933)</b>: primeros cálculos cuantitativos.</li>
<li><b>1947</b>: transistor (Bardeen, Brattain, Shockley).</li>
<li>Bloch compartió el <b>Nobel de 1952</b> con Purcell (resonancia magnética nuclear) y fue el primer director general del <b>CERN</b>.</li>
</ul>`,
    },
  ],
  formulas: [
    ["Teorema de Bloch", "ψ<sub><i>nk</i></sub>(<b>r</b>) = e<sup><i>i</i><b>k·r</b></sup><i>u</i><sub><i>nk</i></sub>(<b>r</b>)"],
    ["Enlace fuerte 1D", "<i>E</i> = ε₀ − 2<i>t</i> cos <i>ka</i>, ancho 4<i>t</i>, <i>m</i>* = ħ²/2<i>ta</i>²"],
    ["Velocidad y masa", "<b>v</b> = ∇<sub>k</sub><i>E</i>/ħ, &nbsp;1/<i>m</i>* = (1/ħ²) d²<i>E</i>/d<i>k</i>²"],
    ["Gap casi libres", "<i>E<sub>g</sub></i> = 2|<i>U</i>(<i>G</i>)| en <i>k</i> = <i>n</i>π/<i>a</i>"],
    ["Peine de Dirac", "cos <i>ka</i> = cos <i>qa</i> + <i>P</i> sen(<i>qa</i>)/<i>qa</i>"],
    ["Energía de Fermi", "<i>E<sub>F</sub></i> = (ħ²/2<i>m</i>)(3π²<i>n</i>)<sup>2/3</sup>"],
    ["DOS 3D libre", "<i>g</i>(<i>E</i>) = (1/2π²)(2<i>m</i>/ħ²)<sup>3/2</sup>√<i>E</i>"],
    ["Corte óptico", "λ(μm) ≈ 1,24/<i>E<sub>g</sub></i>(eV)"],
    ["Varshni", "<i>E<sub>g</sub></i>(<i>T</i>) = <i>E<sub>g</sub></i>(0) − α<i>T</i>²/(<i>T</i>+β)"],
  ],
  questions: [
    { q: "Según el teorema de Bloch, las autofunciones de un electrón en un potencial periódico tienen la forma:", o: ["ψ = e<sup>ik·r</sup> u(r), con u(r) periódica en la red", "ψ = u(r) e<sup>−r/a</sup>, localizada en un solo átomo de la red", "Una onda plana pura e<sup>ik·r</sup>, sin modulación", "ψ = e<sup>ik·r</sup> u(r), con u(r+R) = e<sup>ik·R</sup> u(r)"], a: 0, e: "Es una onda plana modulada por una función u con la periodicidad de la red. Equivale a ψ(r+R) = e<sup>ik·R</sup>ψ(r); quien adquiere la fase es ψ, no u." },
    { q: "¿Por qué una red perfectamente periódica no dispersa a los electrones?", o: ["Porque los estados de Bloch son estacionarios y extendidos", "Porque los electrones no interactúan con los iones de la red", "Porque la masa efectiva del electrón en un cristal es infinita", "Porque los electrones viajan siempre dentro de la banda prohibida"], a: 0, e: "Los estados de Bloch son autoestados del hamiltoniano periódico y |ψ|² es la misma en todas las celdas. La resistividad nace de las desviaciones de la periodicidad, sobre todo las vibraciones de la red (fonones) e impurezas." },
    { q: "La cantidad ħk de un estado de Bloch es:", o: ["El momento cristalino, definido salvo ħG", "El momento lineal real del electrón", "El espín del electrón", "La energía cinética dividida por la velocidad de la luz"], a: 0, e: "k y k+G describen el mismo estado, así que ħk no es el momento real. Bajo una fuerza externa cumple ħ dk/dt = F." },
    { q: "Un cristal tiene N celdas primitivas. ¿Cuántos estados electrónicos contiene cada banda, contando el espín?", o: ["2N", "N", "N/2", "4N"], a: 0, e: "Hay N valores de k permitidos en la 1ZB (uno por celda) y dos orientaciones de espín." },
    { q: "Una cadena de N = 10 celdas con un orbital por celda recibe 1 electrón por celda. ¿Qué se obtiene?", o: ["Un metal: la banda queda medio llena", "Un aislante: la banda queda llena", "Un semiconductor intrínseco", "Un semimetal por solapamiento obligatorio"], a: 0, e: "Hay 10 electrones para 20 estados (2 por celda): la banda queda a la mitad y el nivel de Fermi cae dentro de ella." },
    { q: "¿Cuántas bandas de valencia llena el silicio y por qué?", o: ["4, porque hay 8 electrones de valencia por celda", "2, porque cada átomo de silicio aporta solo 2 electrones", "8, porque cada electrón de valencia ocupa su propia banda", "1, porque un semiconductor tiene una sola banda de valencia"], a: 0, e: "La celda tiene 2 átomos con 4 electrones de valencia cada uno: 8 electrones, que llenan 4 bandas (2 electrones por banda). Lo mismo ocurre en Ge y diamante." },
    { q: "Mg, Ca y Zn tienen un número par de electrones por celda y, aun así, son metales. La razón es que:", o: ["Sus bandas de valencia y conducción se solapan en energía", "Tienen un gap directo muy grande entre la valencia y la conducción", "Sus electrones de valencia están localizados en cada átomo", "El acoplamiento espín–órbita los vuelve metálicos"], a: 0, e: "Con número par, el sólido sería aislante solo si hubiera gap. Si las bandas se solapan, quedan dos bandas parcialmente llenas y el material conduce." },
    { q: "En el modelo de enlace fuerte E(k) = ε₀ − 2t cos(ka), el ancho de la banda es:", o: ["4t", "2t", "t", "ε₀ + 2t"], a: 0, e: "E va de ε₀ − 2t (k = 0) a ε₀ + 2t (k = π/a): un ancho de 4t." },
    { q: "En la banda de enlace fuerte, si aumenta el solapamiento t entre vecinos:", o: ["La banda se ensancha y la masa efectiva disminuye", "La banda se estrecha y la masa efectiva aumenta", "El ancho no cambia, pero la masa efectiva aumenta", "La banda desaparece al volverse ortogonales los orbitales"], a: 0, e: "Ancho = 4t y m* = ħ²/(2ta²) en el fondo de la banda: más solapamiento, banda más ancha y electrones más ligeros." },
    { q: "Con t = 1 eV y a = 3 Å (ħ²/2m₀ = 3,81 eV·Å²), la masa efectiva en el fondo de la banda E = ε₀ − 2t cos ka es aproximadamente:", o: ["0,42 m₀", "2,4 m₀", "0,067 m₀", "1,0 m₀"], a: 0, e: "m*/m₀ = (ħ²/2m₀)/(t a²) = 3,81/(1 × 9) ≈ 0,42." },
    { q: "¿Por qué una banda completamente llena no conduce corriente?", o: ["Porque la suma de las velocidades de sus estados es cero", "Porque sus electrones tienen una masa efectiva infinita", "Porque el campo eléctrico no penetra en el sólido", "Porque sus electrones ocupan estados dentro del gap"], a: 0, e: "Por cada estado con velocidad v hay otro con −v. El campo desplaza todos los k, que reaparecen por periodicidad: la banda sigue llena y la corriente neta es cero." },
    { q: "Cerca del techo de una banda la masa efectiva es negativa. Esto se describe con:", o: ["Huecos, que actúan como cargas positivas de masa positiva", "Excitones de Frenkel, pares electrón–hueco ligados y neutros", "Fonones ópticos, cuantos de vibración de la red", "Electrones libres con masa m₀ y carga negativa"], a: 0, e: "Un electrón ausente en una banda casi llena (un estado vacío) responde a los campos como una carga +e con masa positiva. Peierls interpretó así las bandas casi llenas." },
    { q: "En el modelo de electrones casi libres, el gap que se abre en el borde de zona k = π/a vale:", o: ["2|U(G)|, con U(G) la componente de Fourier del potencial", "|U(G)|/2, la mitad de la componente de Fourier", "ħ²G²/8m, la energía cinética libre en el borde de zona", "U(0), el valor medio del potencial cristalino"], a: 0, e: "La mezcla de las ondas e<sup>ikx</sup> y e<sup>i(k−G)x</sup> da E<sub>±</sub> = E<sub>G</sub> ± |U(G)|. La separación es 2|U(G)|." },
    { q: "En k = π/a, con iones atractivos en x = na, ¿qué onda estacionaria tiene MENOR energía?", o: ["ψ ∝ cos(πx/a), que acumula la carga sobre los iones", "ψ ∝ sen(πx/a), que acumula la carga entre los iones", "Ambas tienen la misma energía", "Una onda viajera e<sup>iπx/a</sup>, con densidad uniforme en la red"], a: 0, e: "cos² concentra la densidad donde el potencial atractivo es más bajo (sobre los iones). sen² la pone entre iones, donde el potencial es más alto." },
    { q: "Una cadena con a = 4 Å tiene U(x) = −2U₁cos(2πx/a) con U₁ = 0,5 eV. ¿Cuál es el gap en k = π/a?", o: ["1,0 eV", "0,5 eV", "2,35 eV", "0,25 eV"], a: 0, e: "U(G) = −U₁, así que E<sub>g</sub> = 2U₁ = 1,0 eV. Los bordes quedan en E<sub>G</sub> ± U₁ = 2,35 ± 0,5 eV." },
    { q: "En los bordes de la zona de Brillouin (planos de Bragg), la velocidad de grupo de los electrones es:", o: ["Cero, pues dE/dk = 0", "Máxima", "Igual a la velocidad de Fermi", "Igual a c"], a: 0, e: "Las soluciones son ondas estacionarias: la onda incidente y la reflejada por Bragg se combinan sin propagarse y la pendiente de E(k) se anula en el borde." },
    { q: "En el modelo de Kronig–Penney, una energía E pertenece a una banda prohibida cuando:", o: ["|F(E)| > 1", "|F(E)| < 1", "F(E) = 0", "E es mayor que la altura de la barrera"], a: 0, e: "La relación es cos(kd) = F(E). Como |cos| ≤ 1, si |F(E)| > 1 no hay k real: k debe ser complejo y la onda crecería o decaería exponencialmente." },
    { q: "En el peine de Dirac, cuando P → ∞ (barreras muy fuertes):", o: ["Las bandas se estrechan hacia los niveles de un pozo aislado", "Se recupera el electrón libre, sin ningún gap en el espectro", "Todos los gaps se cierran y queda un continuo de estados", "Aparece una sola banda infinitamente ancha"], a: 0, e: "Con P grande, |f| ≤ 1 exige sen z → 0, es decir z = nπ. Los pozos se aíslan: las bandas tienden a los niveles de una caja de ancho a, E<sub>n</sub> = n²π²ħ²/2ma², y su anchura va como 4E<sub>n</sub>/P." },
    { q: "En el peine de Dirac con acoplamiento débil, todos los gaps son aproximadamente iguales (≈ 2α/a). ¿Por qué?", o: ["Porque U(G) = α/a es igual para todo G", "Porque la masa efectiva es la misma en todas las bandas", "Porque el potencial de las deltas es atractivo", "Porque la red es tridimensional"], a: 0, e: "El gap n-ésimo vale 2|U(nG₀)|. Para deltas, todas las componentes de Fourier son iguales, U(G) = α/a, sin depender de G. En cristales reales U(G) decrece con G y los gaps altos son menores." },
    { q: "La densidad de estados del gas de electrones libres en 2D es:", o: ["Constante, g = m/πħ²", "Proporcional a √E, como en 3D", "Proporcional a E<sup>−1/2</sup>", "Proporcional a E²"], a: 0, e: "En 1D va como E<sup>−1/2</sup>, en 2D es constante y en 3D crece como √E." },
    { q: "Las singularidades de van Hove en la densidad de estados aparecen donde:", o: ["La banda tiene puntos críticos, con ∇<sub>k</sub>E = 0", "La energía coincide con la energía de Fermi del metal", "La masa efectiva de la banda es positiva", "La temperatura del cristal es cero"], a: 0, e: "g(E) ∝ ∫ dS/|∇<sub>k</sub>E|. Donde el gradiente se anula (mínimos, máximos y puntos de silla de la banda), el integrando diverge o presenta un quiebre." },
    { q: "Con n = 2,65×10²² cm⁻³ (sodio), el modelo de electrones libres da una energía de Fermi de aproximadamente:", o: ["3,2 eV", "0,026 eV", "32 eV", "0,32 eV"], a: 0, e: "k<sub>F</sub> = (3π²n)<sup>1/3</sup> ≈ 0,92 Å⁻¹ y E<sub>F</sub> = 3,81 × 0,85 ≈ 3,2 eV. T<sub>F</sub> ≈ 3,8×10⁴ K." },
    { q: "¿Por qué el GaAs es un buen emisor de luz y el Si no?", o: ["GaAs tiene gap directo y el Si indirecto", "El Si tiene un gap mucho mayor que el del GaAs", "El GaAs es un metal con muchos portadores libres", "El Si no tiene banda de conducción"], a: 0, e: "En GaAs el máximo de la BV y el mínimo de la BC están en Γ. En Si están en k distintos y el fotón casi no lleva momento, así que la recombinación necesita además un fonón." },
    { q: "Usando λ(μm) ≈ 1,24/E<sub>g</sub>(eV), ¿por qué el diamante es transparente a la luz visible?", o: ["Su gap supera la energía de los fotones visibles", "Su gap es indirecto y prohíbe toda absorción óptica", "No tiene electrones de valencia que puedan absorber", "Su gap es menor que 1 eV y los fotones lo atraviesan"], a: 0, e: "Un fotón solo puede crear un par si ħω > E<sub>g</sub>. El gap del diamante (5,47 eV) supera la energía de los fotones visibles (1,6–3,1 eV); su corte es ≈ 0,23 μm, en el ultravioleta." },
    { q: "Según la relación de Varshni, al enfriar el silicio de 300 K a 77 K su gap:", o: ["Aumenta ligeramente (≈ 1,125 → 1,166 eV)", "Disminuye a la mitad, de ≈ 1,12 a 0,56 eV", "No cambia, porque el gap es independiente de T", "Se vuelve directo en el punto Γ"], a: 0, e: "E<sub>g</sub>(T) = E<sub>g</sub>(0) − αT²/(T+β): el gap baja al calentar por la dilatación y la interacción electrón–fonón, y sube al enfriar." },
    { q: "Los gaps calculados con DFT en las aproximaciones LDA y GGA:", o: ["Suelen subestimar el gap experimental", "Coinciden exactamente con el gap experimental", "Siempre sobrestiman el gap experimental", "Solo fallan en metales, donde no hay gap"], a: 0, e: "Suelen quedar por debajo del experimental, a veces más de un 30 %. Es un problema conocido; los funcionales híbridos y el método GW lo corrigen." },
    { q: "¿Dónde está el mínimo de la banda de conducción del silicio?", o: ["Sobre la línea Δ, a ~85 % de Γ a X", "En el punto Γ, en el centro de la zona", "En el punto L, en cuatro valles equivalentes", "En el punto K, en el borde de la zona"], a: 0, e: "Está sobre la línea Δ (Γ→X), a ~85 % del camino, en seis valles equivalentes. Por eso el gap del Si es indirecto (1,12 eV); el gap directo en Γ es ~3,4 eV. En el Ge el mínimo está en L (cuatro valles)." },
    { q: "En el esquema de zona reducida:", o: ["Todas las ramas se llevan a la 1.ª zona con vectores G", "Cada banda se dibuja en su propia zona de Brillouin, sin trasladarla", "La parábola libre se dibuja completa y sin cortes", "Se usa solo para metales, nunca para aislantes"], a: 0, e: "El extendido pone la n-ésima banda en la n-ésima zona; el reducido traslada todas las ramas E(k) por vectores G a −π/a < k ≤ π/a; el repetido dibuja E(k+G) = E(k) en todo el eje." },
    { q: "¿Quién fue el director de tesis de Felix Bloch, con quien obtuvo el teorema que lleva su nombre?", o: ["Werner Heisenberg", "Wolfgang Pauli", "Arnold Sommerfeld", "Paul Drude"], a: 0, e: "Bloch fue el primer doctorando de Heisenberg en Leipzig (1928). Luego fue asistente de Pauli, ganó el Nobel de 1952 (RMN) y dirigió el CERN." },
    { q: "La clasificación de los sólidos en metales, semiconductores y aislantes por analogía entre bandas llenas y capas atómicas completas se debe a:", o: ["A. H. Wilson (1931)", "Kronig y Penney (1931)", "Wigner y Seitz (1933)", "Drude (1900)"], a: 0, e: "Wilson señaló que una banda llena, como una capa llena, no contribuye a la conducción." },
    { q: "¿En qué tipo de materiales falla de forma notable la teoría de bandas de electrón independiente?", o: ["En aislantes de Mott como el NiO", "En metales alcalinos simples como el Na", "En semiconductores covalentes como el Si", "En metales sp como el aluminio"], a: 0, e: "Falla cuando dominan las correlaciones electrónicas, como en los aislantes de Mott y los cupratos. La teoría de bandas predice metal para el NiO, que es aislante por la repulsión electrónica fuerte." },
    { q: "En la red FCC, el punto L de la zona de Brillouin es:", o: ["El centro de una cara hexagonal", "El centro de una cara cuadrada", "El centro de la zona", "Un vértice"], a: 0, e: "La 1ZB de la FCC es un octaedro truncado: X está en el centro de las caras cuadradas, L en el de las hexagonales, Γ en el centro y W en los vértices." },
  ],
});
