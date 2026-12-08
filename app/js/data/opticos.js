addTopic({
  id: "opticos",
  title: "Procesos ópticos y excitones",
  icon: "✦",
  color: "#9ad",
  day: 4,
  source: "Procesos Ópticos y Excitones (Monsalve, Sierra). Las ecuaciones de las diapositivas eran imágenes; se completan con Kittel cap. 15.",
  cards: [
    {
      title: "La función dieléctrica",
      body: `
<p>ε(ω, <b>K</b>) describe las <b>excitaciones del mar de Fermi</b> y el <b>apantallamiento</b> de las interacciones electrón–electrón, electrón–red y electrón–impureza.</p>
<p>En el rango óptico el vector de onda del fotón es mucho menor que los de la red recíproca, así que basta ε(ω, <b>K</b> ≈ 0).</p>
<p><b>Gas de electrones libres:</b> de la ecuación de movimiento <i class="v">m</i>ẍ = −<i class="v">eE</i>, con <i class="v">P</i> = −<i class="v">nex</i> (momento dipolar por volumen):</p>
<div class="eq">ε(ω) = 1 − ω<sub>p</sub>²/ω²,&nbsp;&nbsp; ω<sub>p</sub>² = <i>ne</i>²/ε₀<i>m</i></div>
<p>La polarización no es instantánea: hay desfase respecto al campo, así que ε = ε′ + <i class="v">i</i>ε″ es <b>compleja</b>.</p>
<ul>
<li><b>Parte real ε′</b>: polarización y propagación. ε′ > 0 la onda se propaga; ε′ &lt; 0 se refleja (metal bajo ω<sub>p</sub>).</li>
<li><b>Parte imaginaria ε″</b>: absorción. ε″ > 0 se disipa energía; ε″ = 0 no hay absorción; ε″ &lt; 0 solo en casos especiales (medios con ganancia).</li>
</ul>`,
    },
    {
      title: "Reflectancia y Kramers–Kronig",
      body: `
<p>ε no se mide directamente, pero sí la <b>reflectancia</b>, el <b>índice de refracción</b> <i class="v">n</i> y el <b>coeficiente de extinción</b> <i class="v">K</i>, con √ε = <i class="v">n</i> + <i class="v">iK</i>. <i class="v">n</i> y <i class="v">K</i> son difíciles de medir en sólidos opacos y muy absorbentes.</p>
<div class="eq"><i>r</i>(ω) = <i>E</i><sub>ref</sub>/<i>E</i><sub>inc</sub> = (<i>n</i> + <i>iK</i> − 1)/(<i>n</i> + <i>iK</i> + 1) = ρ(ω)e<sup><i>i</i>θ(ω)</sup></div>
<div class="eq"><i>R</i> = |<i>r</i>|² = ρ² = [(<i>n</i>−1)² + <i>K</i>²]/[(<i>n</i>+1)² + <i>K</i>²]</div>
<p>Se mide <i class="v">R</i>(ω), es decir ρ(ω), pero falta la fase θ(ω).</p>
<div class="note y"><span class="hl">Relaciones de Kramers–Kronig:</span> por causalidad, la parte real de una función de respuesta se obtiene de la imaginaria y viceversa:<br>
σ′(ω) = (2/π) P∫₀<sup>∞</sup> <i>s</i>σ″(<i>s</i>)/(<i>s</i>² − ω²) d<i>s</i>,&nbsp; σ″(ω) = −(2ω/π) P∫₀<sup>∞</sup> σ′(<i>s</i>)/(<i>s</i>² − ω²) d<i>s</i></div>
<p>Aplicándolas a ln <i class="v">r</i> = ln ρ + <i class="v">i</i>θ se obtiene la fase θ(ω) a partir de ρ(ω) medido en todo el espectro. Con ρ y θ salen <i class="v">n</i>, <i class="v">K</i> y por tanto ε.</p>`,
    },
    {
      title: "Transiciones interbanda: absorción directa e indirecta",
      viz: "directIndirect",
      body: `
<p>Un fotón incide sobre una banda de valencia llena y promueve un electrón a la de conducción <b>sin cambiar su vector de onda</b> (transición vertical), porque el fotón lleva un momento despreciable.</p>
<ul>
<li><span class="hl">Absorción directa:</span> umbral en ħω = <i class="v">E<sub>g</sub></i> cuando los extremos de banda están en el mismo <b>k</b>. Cerca del borde, α ∝ (ħω − <i class="v">E<sub>g</sub></i>)<sup>1/2</sup>.</li>
<li><span class="hl">Absorción indirecta:</span> si el mínimo de la BC está en <b>k</b><sub>c</sub> ≠ 0, se necesita un <b>fonón</b> de vector de onda <b>k</b><sub>c</sub> y energía ħΩ: ħω = <i class="v">E<sub>g</sub></i> ± ħΩ (absorción o emisión del fonón). Es un proceso de segundo orden, mucho más débil.</li>
</ul>
<div class="note">En el Si la absorción empieza en el gap indirecto de 1,12 eV, pero es fuerte solo por encima del gap directo (~3,4 eV en Γ).</div>`,
    },
    {
      title: "Excitones",
      viz: "exciton",
      body: `
<p>Un <span class="hl">excitón</span> es una cuasipartícula <b>eléctricamente neutra</b> formada por un electrón y un hueco ligados por Coulomb. Se mueve por el cristal <b>transportando energía</b>, no carga. Produce estructura de absorción <b>por debajo</b> del gap.</p>
<table class="t">
<tr><th></th><th>Frenkel</th><th>Mott–Wannier</th></tr>
<tr><td>Tamaño</td><td>pequeño: electrón y hueco en el <b>mismo átomo</b> o molécula</td><td>grande: radio de muchas constantes de red</td></tr>
<tr><td>Ligadura</td><td>fuerte (∼ eV)</td><td>débil (∼ meV)</td></tr>
<tr><td>Dónde</td><td>haluros alcalinos, cristales moleculares, gases nobles sólidos</td><td>semiconductores (GaAs, Cu₂O, Ge)</td></tr>
<tr><td>Modelo</td><td>excitación localizada que salta de sitio en sitio</td><td>«átomo de hidrógeno» con μ y ε</td></tr>
</table>
<p>Potencial de Coulomb apantallado: <i class="v">U</i> = −<i class="v">e</i>²/4πε₀ε<i class="v">r</i>. Como se parece al hidrógeno, se usa la ecuación de Rydberg modificada con la <b>masa reducida</b> 1/μ = 1/<i class="v">m<sub>e</sub></i> + 1/<i class="v">m<sub>h</sub></i>:</p>
<div class="eq"><i>R</i>* = μ<i>e</i>⁴/(2ħ²(4πε₀)²ε²) = 13,6 eV · (μ/<i>m</i>)/ε²,&nbsp;&nbsp; <i>E<sub>n</sub></i> = <i>E<sub>g</sub></i> − <i>R</i>*/<i>n</i>²</div>`,
    },
    {
      title: "Concentración de excitones y gotas electrón–hueco",
      body: `
<p>Si se mantiene el cristal a <b>baja temperatura</b> y se irradia con luz, se crea una población de excitones (y pares libres). Su concentración resulta del balance entre generación y recombinación.</p>
<p>Por encima de cierta densidad (la diapositiva menciona ∼10¹³ cm⁻³ como orden de inicio), los excitones dejan de ser un gas diluido: en Ge y Si se condensan en <span class="hl">gotas electrón–hueco</span>, un líquido metálico de electrones y huecos.</p>
<div class="note">Tiempo de vida de la gota (diapositiva, datos de Kittel): <b>≈ 40 μs</b> en Ge y <b>≈ 600 μs</b> en Ge sometido a esfuerzo. Kittel da una concentración de ≈ 2×10¹⁷ pares/cm³ en la gota.</div>
<p>En el espectro de recombinación del Ge a 3,04 K (Kittel fig. 11) aparecen dos señales: el pico estrecho del <b>excitón libre (FE)</b> a ≈ 714 meV y una banda ancha de la <b>gota (EHD)</b> a menor energía. El ancho de la banda EHD refleja la energía de Fermi del líquido ε<sub>F</sub>, y su separación del pico FE es la energía de cohesión φ<sub>s</sub> de la gota respecto a un excitón libre.</p>`,
    },
    {
      title: "Dispersión Raman en cristales",
      viz: "raman",
      body: `
<p>Al incidir luz sobre el cristal, una pequeña parte se dispersa <b>inelásticamente</b>, creando o aniquilando un <b>fonón</b> (o un magnón):</p>
<div class="eq">ω′ = ω ∓ Ω,&nbsp;&nbsp; <b>k</b>′ = <b>k</b> ∓ <b>K</b></div>
<ul>
<li><span class="hr">Stokes</span> (ω − Ω): se <b>crea</b> un fonón.</li>
<li><span class="hb">anti-Stokes</span> (ω + Ω): se <b>absorbe</b> un fonón; requiere que haya fonones excitados térmicamente.</li>
</ul>
<div class="eq"><i>I</i>(ω+Ω)/<i>I</i>(ω−Ω) ≈ ⟨<i>n</i>⟩/(⟨<i>n</i>⟩+1) = e<sup>−ħΩ/<i>k<sub>B</sub>T</i></sup></div>
<p>A baja temperatura la línea anti-Stokes casi desaparece. Raman se usa con <b>fonones ópticos</b>; la dispersión análoga con fonones <b>acústicos</b> se llama <b>Brillouin</b>. La línea elástica (sin cambio de frecuencia) es la de <b>Rayleigh</b>.</p>`,
    },
  ],
  formulas: [
    ["Gas de electrones", "ε(ω) = 1 − ω<sub>p</sub>²/ω², &nbsp;ω<sub>p</sub>² = <i>ne</i>²/ε₀<i>m</i>"],
    ["Índice complejo", "√ε = <i>n</i> + <i>iK</i>"],
    ["Reflectancia", "<i>R</i> = [(<i>n</i>−1)² + <i>K</i>²]/[(<i>n</i>+1)² + <i>K</i>²]"],
    ["Amplitud de reflexión", "<i>r</i> = ρe<sup><i>i</i>θ</sup>, &nbsp;ln <i>r</i> = ln ρ + <i>i</i>θ"],
    ["Absorción directa", "α ∝ (ħω − <i>E<sub>g</sub></i>)<sup>1/2</sup>"],
    ["Absorción indirecta", "ħω = <i>E<sub>g</sub></i> ± ħΩ"],
    ["Excitón Wannier–Mott", "<i>E<sub>n</sub></i> = <i>E<sub>g</sub></i> − 13,6 eV (μ/<i>m</i>)/ε²<i>n</i>²"],
    ["Radio del excitón", "<i>a</i>* = 0,529 Å · ε/(μ/<i>m</i>)"],
    ["Raman", "<i>I</i><sub>aS</sub>/<i>I</i><sub>S</sub> ≈ e<sup>−ħΩ/<i>k<sub>B</sub>T</i></sup>"],
  ],
  questions: [
    { q: "En el rango óptico se puede usar ε(ω, K ≈ 0) porque:", o: ["El vector de onda del fotón es mucho menor que los de la red recíproca", "El fotón tiene una masa efectiva grande dentro del cristal", "La frecuencia de la luz es prácticamente cero", "Los electrones del cristal no responden a la luz"], a: 0, e: "La longitud de onda de la luz visible (∼5000 Å) es enorme frente a la constante de red (∼5 Å)." },
    { q: "Para un gas de electrones libres, la función dieléctrica es:", o: ["ε(ω) = 1 − ω<sub>p</sub>²/ω²", "ε(ω) = 1 + ω<sub>p</sub>²/ω², siempre mayor que 1", "ε(ω) = ω<sub>p</sub>/ω, sin término constante", "ε(ω) = constante, independiente de ω"], a: 0, e: "Sale de la ecuación de movimiento mẍ = −eE con P = −nex, y ω<sub>p</sub>² = ne²/ε₀m." },
    { q: "En un metal, para frecuencias ω < ω<sub>p</sub>:", o: ["ε′ < 0 y la onda se refleja", "ε′ > 0 y la onda se propaga sin pérdidas", "ε′ = 1, como en el vacío", "La onda se amplifica dentro del metal"], a: 0, e: "Por eso los metales reflejan el visible y se vuelven transparentes en el UV, por encima de ω<sub>p</sub>." },
    { q: "La parte imaginaria ε″ de la función dieléctrica está asociada a:", o: ["La absorción de energía", "La velocidad de propagación y nada más", "La densidad de masa del material", "La respuesta al campo magnético de la onda"], a: 0, e: "ε″ > 0: hay disipación de energía en el medio; ε″ = 0: no hay absorción." },
    { q: "¿Por qué ε es compleja?", o: ["Porque la polarización responde con retardo", "Porque los electrones tienen carga negativa", "Porque la luz es una onda transversal", "Por convención, sin significado físico"], a: 0, e: "La polarización no es instantánea: el desfase (amortiguamiento) introduce una componente fuera de fase que absorbe energía." },
    { q: "La reflectancia en incidencia normal de un medio con índice complejo n + iK es:", o: ["R = [(n−1)² + K²]/[(n+1)² + K²]", "R = (n−1)/(n+1), sin depender de K", "R = K/n, el cociente de extinción e índice", "R = n² + K², la magnitud de ε"], a: 0, e: "R = |r|² con r = (n + iK − 1)/(n + iK + 1)." },
    { q: "Las relaciones de Kramers–Kronig permiten:", o: ["Obtener la parte real de una respuesta a partir de la imaginaria", "Medir ε directamente con un voltímetro", "Calcular la masa efectiva de los portadores", "Determinar la estructura cristalina por difracción"], a: 0, e: "Son consecuencia de la causalidad y funcionan en ambos sentidos. Aplicadas a ln r = ln ρ + iθ dan la fase θ(ω) desde la reflectancia." },
    { q: "En el análisis de reflectancia, ¿qué se mide y qué se obtiene con Kramers–Kronig?", o: ["Se mide R(ω) y se obtiene la fase θ(ω)", "Se mide la fase θ(ω) y se obtiene R(ω)", "Se mide ε(ω) directamente y no hace falta nada más", "Se mide la masa efectiva y se obtiene el gap"], a: 0, e: "Con ρ y θ se obtienen n, K y ε. Es el método estándar en sólidos opacos y muy absorbentes, donde n y K son difíciles de medir." },
    { q: "En una transición interbanda directa inducida por un fotón:", o: ["El vector de onda del electrón casi no cambia", "El electrón cambia mucho su vector de onda", "Se requiere siempre la emisión de un fonón", "El electrón permanece dentro de la misma banda"], a: 0, e: "Es una transición vertical de la BV a la BC: el fotón aporta energía pero casi ningún momento." },
    { q: "En la absorción indirecta (p. ej. en Si), la conservación del momento cristalino exige:", o: ["Un fonón, con ħω = E<sub>g</sub> ± ħΩ", "Un segundo fotón con el mismo vector de onda", "Un excitón de Frenkel en el mismo átomo", "Un campo magnético aplicado externamente"], a: 0, e: "El fonón aporta el vector de onda k<sub>c</sub> del mínimo de la BC. Es un proceso de segundo orden y débil." },
    { q: "Un excitón es:", o: ["Un par electrón–hueco ligado y neutro", "Un electrón libre en la banda de conducción", "Un fonón óptico de longitud de onda larga", "Un par de Cooper con carga −2e"], a: 0, e: "Es una cuasipartícula que transporta energía pero no carga. Su creación da picos de absorción justo por debajo del gap." },
    { q: "Los excitones de Frenkel se caracterizan por:", o: ["Ser pequeños y fuertemente ligados", "Tener radios de cientos de ångström", "Existir únicamente en metales alcalinos", "Seguir el modelo hidrogenoide con ε grande"], a: 0, e: "El electrón y el hueco están en el mismo átomo o molécula. Aparecen en haluros alcalinos y cristales moleculares." },
    { q: "Los excitones de Mott–Wannier se modelan como:", o: ["Un hidrógeno con masa reducida μ y dieléctrica ε", "Una excitación localizada en un solo átomo", "Un plasmón de superficie del metal", "Un fonón acústico con espín 1"], a: 0, e: "E<sub>n</sub> = E<sub>g</sub> − 13,6 eV·(μ/m)/(ε²n²). Son grandes y débilmente ligados." },
    { q: "Con μ = 0,058m y ε = 12,9 (aprox. GaAs), la energía de ligadura del excitón es del orden de:", o: ["5 meV", "13,6 eV", "1 eV", "0,05 meV"], a: 0, e: "R* = 13,6 eV × 0,058/12,9² ≈ 4,7 meV. Por eso los excitones en GaAs se ven solo a baja temperatura." },
    { q: "¿Por qué el radio de un excitón de Wannier–Mott es mucho mayor que el radio de Bohr del hidrógeno?", o: ["Porque a* = a₀ε/(μ/m)", "Porque el hueco es más pesado que el protón", "Porque la temperatura del cristal es alta", "Porque ε del cristal es menor que 1"], a: 0, e: "La constante dieléctrica grande y la masa reducida pequeña lo agrandan: con ε ≈ 13 y μ ≈ 0,06m, a* ≈ 100 Å, muchas constantes de red." },
    { q: "A baja temperatura y con iluminación intensa, en Ge los excitones a alta densidad forman:", o: ["Gotas electrón–hueco", "Pares de Cooper superconductores", "Cristales de Wigner de huecos", "Dominios ferroeléctricos"], a: 0, e: "Es un líquido metálico de pares, con ~2×10¹⁷ pares/cm³ y tiempo de vida ~40 μs en Ge (Kittel)." },
    { q: "En el espectro de recombinación del Ge a 3 K, la banda ancha de la gota (EHD) aparece respecto al pico del excitón libre (FE):", o: ["A menor energía", "A mayor energía, separada por ε<sub>F</sub>", "A la misma energía exactamente", "Sin relación energética con el pico FE"], a: 0, e: "La separación es la energía de cohesión φ<sub>s</sub>: cada par en el líquido está más ligado que en un excitón libre." },
    { q: "En la dispersión Raman en un cristal, la línea Stokes corresponde a:", o: ["Crear un fonón: ω′ = ω − Ω", "Absorber un fonón: ω′ = ω + Ω", "La dispersión elástica: ω′ = ω", "La emisión de un excitón ligado"], a: 0, e: "La línea anti-Stokes (ω + Ω) requiere un fonón ya excitado térmicamente." },
    { q: "La razón de intensidades anti-Stokes/Stokes en Raman:", o: ["Crece con la temperatura", "Es siempre igual a 1", "Disminuye al calentar el cristal", "No depende de la temperatura"], a: 0, e: "I<sub>aS</sub>/I<sub>S</sub> ≈ ⟨n⟩/(⟨n⟩+1) = e<sup>−ħΩ/k<sub>B</sub>T</sup>. A baja T casi no hay fonones que absorber." },
    { q: "La dispersión inelástica de luz por fonones acústicos se llama:", o: ["Brillouin", "Raman", "Rayleigh", "Compton"], a: 0, e: "Raman: fonones ópticos (o magnones). Rayleigh: dispersión elástica. Compton: fotones de alta energía con electrones." },
  ],
});
