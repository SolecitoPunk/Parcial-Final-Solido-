addTopic({
  id: "dft",
  title: "Teoría del Funcional de la Densidad",
  icon: "ρ",
  color: "#a684c9",
  day: 1,
  source: "DFT_Expo.html / Presentacion_DFT_Peralta_Ramos.pdf",
  cards: [
    {
      title: "El muro de las dimensiones",
      body: `
<p>La ecuación de Schrödinger electrónica tiene tres términos: la cinética <i class="v">T̂</i>, la atracción de los núcleos <i class="v">V̂<sub>ne</sub></i> (que define <b>qué material es</b>, el potencial externo <i class="v">v</i><sub>ext</sub>) y la repulsión <i class="v">V̂<sub>ee</sub></i>, que acopla a todos los electrones y <b>lo complica todo</b>.</p>
<div class="note y">Benceno C₆H₆: 42 electrones ⇒ Ψ depende de <b>126 variables</b> (3<i class="v">N</i>). Con 50 puntos por eje harían falta 50<sup>126</sup> números. Un sólido tiene ~10²³ electrones: hace falta otra idea.</div>
<p>La idea: usar la <span class="hl">densidad electrónica ρ(<b>r</b>)</span>, electrones por unidad de volumen. Depende solo de <b>3 variables</b> sin importar <i class="v">N</i>, y se puede medir (difracción de rayos X).</p>
<p>La DFT calcula desde <b>primeros principios</b> (solo hay que decir qué átomos hay y dónde) el <b>estado fundamental</b>: energía, estructura, densidad, bandas y fuerzas. Walter Kohn recibió el <b>Nobel de Química de 1998</b>.</p>`,
    },
    {
      title: "Dos caminos históricos",
      body: `
<table class="t">
<tr><th>Ruta de la función de onda</th><th>Ruta de la densidad</th></tr>
<tr><td>Hartree (1928)</td><td>Thomas–Fermi (1927)</td></tr>
<tr><td>Hartree–Fock (1930)</td><td>Hohenberg–Kohn (1964)</td></tr>
<tr><td>Post-HF: CI, CCSD</td><td>Kohn–Sham (1965)</td></tr>
<tr><td>Muy precisa, muy costosa</td><td>Precisión útil a bajo costo</td></tr>
</table>
<p>En estado sólido la DFT da constantes de red y posiciones atómicas, bandas (¿metal, semiconductor o aislante?), fonones y propiedades térmicas, y permite probar materiales nuevos antes de fabricarlos. Hoy es el método estándar en ciencia de materiales.</p>`,
    },
    {
      title: "Teoremas de Hohenberg–Kohn (1964)",
      body: `
<p><span class="hl">Teorema I:</span> la densidad del estado fundamental ρ(<b>r</b>) determina de forma única el potencial externo <i class="v">v</i><sub>ext</sub>(<b>r</b>) (salvo una constante). Con <i class="v">v</i><sub>ext</sub> se conoce <i class="v">Ĥ</i>, con <i class="v">Ĥ</i> se conoce Ψ y con Ψ todo. La flecha habitual potencial → densidad también va al revés.</p>
<p><b>Demostración por reducción al absurdo:</b> se suponen dos potenciales distintos <i class="v">v</i> y <i class="v">v</i>′ con la misma ρ; el principio variacional aplicado a cada hamiltoniano da dos desigualdades; al sumarlas los términos integrales se cancelan y queda <i class="v">E</i> + <i class="v">E</i>′ &lt; <i class="v">E</i> + <i class="v">E</i>′, una contradicción.</p>
<div class="eq"><i>E</i>[ρ] = <i>F</i>[ρ] + ∫ <i>v</i><sub>ext</sub>(<b>r</b>) ρ(<b>r</b>) d³<i>r</i></div>
<p>El funcional universal <i class="v">F</i>[ρ] = <i class="v">T</i>[ρ] + <i class="v">V<sub>ee</sub></i>[ρ] <b>existe</b>, pero el teorema no dice cómo escribirlo: es un teorema de existencia, no una receta.</p>
<p><span class="hl">Teorema II (variacional):</span> la densidad verdadera ρ₀ es la que <b>minimiza</b> <i class="v">E</i>[ρ]. Receta: minimizar la energía respecto a ρ.</p>
<div class="note">Un <b>funcional</b> recibe una función entera y devuelve un número: <i class="v">E</i>[ρ]. Una función recibe un número: <i class="v">f</i>(<i class="v">x</i>).</div>`,
    },
    {
      title: "Kohn–Sham (1965): el truco del sistema ficticio",
      body: `
<p>La pieza más difícil es la <b>energía cinética</b> como funcional de ρ. Thomas–Fermi lo intentó y falla: no reproduce las capas atómicas y las moléculas no se enlazan.</p>
<p>Kohn y Sham reemplazan el sistema real (electrones que interactúan) por uno <span class="hl">ficticio de electrones independientes con la misma densidad</span>. Su cinética <i class="v">T<sub>s</sub></i> se calcula <b>exacta</b> con orbitales. Todo lo que falta se mete en <i class="v">E<sub>xc</sub></i>:</p>
<div class="eq"><i>E</i>[ρ] = <i>T<sub>s</sub></i>[ρ] + ∫<i>v</i><sub>ext</sub>ρ + <i>E<sub>H</sub></i>[ρ] + <i>E<sub>xc</sub></i>[ρ]</div>
<ul>
<li><b>Intercambio:</b> principio de Pauli, los electrones de igual espín se evitan.</li>
<li><b>Correlación:</b> cada electrón ajusta su movimiento para esquivar a los demás.</li>
</ul>
<div class="eq">[−½∇² + <i>v</i><sub>KS</sub>(<b>r</b>)] φ<sub><i>i</i></sub> = ε<sub><i>i</i></sub> φ<sub><i>i</i></sub>,&nbsp; <i>v</i><sub>KS</sub> = <i>v</i><sub>ext</sub> + <i>v<sub>H</sub></i> + <i>v<sub>xc</sub></i>,&nbsp; ρ = Σ|φ<sub><i>i</i></sub>|²</div>
<p><i class="v">N</i> electrones que interactúan se convierten en <i class="v">N</i> problemas de una partícula. <span class="hl">Si conociéramos <i>E<sub>xc</sub></i> exacto, la DFT sería exacta.</span></p>`,
    },
    {
      title: "Ciclo autoconsistente (SCF)",
      viz: "scf",
      body: `
<p>El potencial de Kohn–Sham depende de ρ, y ρ depende del potencial. Se itera:</p>
<ol>
<li>ρ<sub>in</sub> inicial (p. ej., suma de densidades atómicas).</li>
<li>Construir <i class="v">v</i><sub>KS</sub>[ρ].</li>
<li>Resolver las ecuaciones de KS → φ<sub><i>i</i></sub>, ε<sub><i>i</i></sub>.</li>
<li>ρ<sub>out</sub> = Σ|φ<sub><i>i</i></sub>|².</li>
<li>¿ρ<sub>out</sub> ≈ ρ<sub>in</sub>? Sí → <i class="v">E</i>[ρ]. No → <b>mezclar</b> densidades y volver a 2.</li>
</ol>
<div class="note">En la simulación del silicio de la exposición, cada ciclo SCF tardaba unos 3 segundos en un computador normal.</div>`,
    },
    {
      title: "Ventajas, limitaciones y la escalera de Jacob",
      body: `
<table class="t">
<tr><th>Ventajas</th><th>Limitaciones</th></tr>
<tr><td>Cinética casi exacta (orbitales)</td><td><i class="v">E<sub>xc</sub></i>[ρ] no se conoce exactamente</td></tr>
<tr><td>Potencial local y sencillo</td><td>Los ε<sub><i>i</i></sub> no son energías físicas (salvo el HOMO)</td></tr>
<tr><td>Costo ∼ <i class="v">N</i>³: sistemas grandes</td><td>Solo estado fundamental (excitaciones → TD-DFT)</td></tr>
</table>
<p><span class="hl">Escalera de Jacob</span>: cada peldaño usa más información física, con más precisión y más costo.</p>
<ol>
<li><b>LDA</b>: usa ρ.</li>
<li><b>GGA</b> (p. ej. PBE): + gradiente ∇ρ.</li>
<li><b>meta-GGA</b>: + densidad de energía cinética orbital τ.</li>
<li><b>Híbridos</b>: + intercambio exacto (tipo Hartree–Fock).</li>
</ol>
<div class="note r">Problemas conocidos: gaps subestimados (→ GW), autointeracción en LDA/GGA, correlación fuerte (→ DFT+U, DMFT), van der Waals (→ funcionales no locales).</div>`,
    },
    {
      title: "Del papel al computador",
      viz: "energiaRed",
      body: `
<ul>
<li><b>Teorema de Bloch</b>: basta una celda, muestreando la zona de Brillouin con una <b>malla de puntos k</b>.</li>
<li><b>Ondas planas</b>: los orbitales se expanden hasta una <b>energía de corte</b>.</li>
<li>Entrada: átomos y celda, malla k, energía de corte, funcional. Salida: energía, ρ, bandas, DOS, fuerzas, fonones.</li>
</ul>
<table class="t">
<tr><th>Programa</th><th>Método</th></tr>
<tr><td>Wien2k</td><td>LAPW, todos los electrones, muy preciso</td></tr>
<tr><td>VASP</td><td>ondas planas + PAW; comercial</td></tr>
<tr><td>Quantum ESPRESSO</td><td>ondas planas + pseudopotenciales; código abierto</td></tr>
<tr><td>GPAW</td><td>ondas planas + PAW; abierto. <b>El usado en la simulación</b></td></tr>
</table>
<p><b>Simulación del silicio:</b> estructura diamante (FCC, 2 átomos por celda, enlaces <i class="v">sp</i>³ a 109,5°), <i class="v">a</i> = 5,431 Å, 8 electrones de valencia por celda; GPAW con LDA y PBE, corte de 350 eV, malla 8×8×8.</p>
<div class="note y"><b>Resultado:</b> la DFT acierta la estructura pero subestima el gap. LDA da 0,47 eV frente a 1,17 eV experimental (indirecto). Los ε<sub><i>i</i></sub> de Kohn–Sham no son energías de excitación; para gaps se usa GW.</div>`,
    },
    {
      title: "Frontera: QEDFT",
      body: `
<p>La DFT normal ignora las fluctuaciones cuánticas de la luz. La <b>QEDFT</b> (Fan, Lu, Ruggenthaler y Rubio, 2026) estudia materiales dentro de una <b>cavidad óptica</b> añadiendo un potencial de intercambio–correlación <b>electrón–fotón</b>. El acoplamiento crece con el tamaño del cristal.</p>
<p>Para GaN en una cavidad, sin láser y solo por el vacío cuántico:</p>
<ul>
<li>el band gap <b>aumenta</b>;</li>
<li>se renormaliza el desdoblamiento LO–TO de los fonones;</li>
<li>cambian las cargas de Born y ε;</li>
<li>aparecen nuevos picos de absorción.</li>
</ul>
<p>Corrimientos de varios GHz en el rango de THz, medibles hoy. Perspectivas: funcionales con machine learning, TD-DFT, integración con GW y DMFT.</p>`,
    },
  ],
  formulas: [
    ["Funcional de energía", "<i>E</i>[ρ] = <i>F</i>[ρ] + ∫ <i>v</i><sub>ext</sub>ρ d³<i>r</i>"],
    ["Kohn–Sham", "<i>E</i> = <i>T<sub>s</sub></i> + ∫<i>v</i><sub>ext</sub>ρ + <i>E<sub>H</sub></i> + <i>E<sub>xc</sub></i>"],
    ["Ecuación KS", "[−½∇² + <i>v</i><sub>KS</sub>]φ<sub><i>i</i></sub> = ε<sub><i>i</i></sub>φ<sub><i>i</i></sub>"],
    ["Densidad", "ρ(<b>r</b>) = Σ<sub><i>i</i></sub> |φ<sub><i>i</i></sub>(<b>r</b>)|²"],
    ["Potencial KS", "<i>v</i><sub>KS</sub> = <i>v</i><sub>ext</sub> + <i>v<sub>H</sub></i> + <i>v<sub>xc</sub></i>"],
    ["Escalera de Jacob", "LDA (ρ) → GGA (∇ρ) → meta-GGA (τ) → híbridos"],
  ],
  questions: [
    { q: "¿Cuál es la variable fundamental de la DFT en lugar de la función de onda de N electrones?", o: ["La densidad electrónica ρ(r)", "La matriz densidad de dos cuerpos", "El potencial de Hartree de los electrones", "La función de onda de un solo electrón"], a: 0, e: "Ψ depende de 3N variables; ρ(r) siempre de 3, y además es medible por rayos X." },
    { q: "Para el benceno (42 electrones), ¿de cuántas variables espaciales depende la función de onda electrónica?", o: ["126", "42", "3", "1764"], a: 0, e: "3N = 3 × 42 = 126. Con 50 puntos por eje harían falta 50¹²⁶ números." },
    { q: "El primer teorema de Hohenberg–Kohn establece que:", o: ["ρ del estado fundamental determina unívocamente v<sub>ext</sub>", "La energía es siempre igual a la suma de autovalores de Kohn–Sham", "La energía cinética es un funcional local y explícito de ρ", "Las excitaciones se obtienen de ρ en tiempo real"], a: 0, e: "ρ → v<sub>ext</sub> → Ĥ → Ψ → todo. La densidad contiene tanta información como Ψ, así que determina todo el sistema." },
    { q: "La demostración del primer teorema de Hohenberg–Kohn se hace:", o: ["Por reducción al absurdo", "Por inducción sobre el número de electrones", "Resolviendo exactamente la ecuación de Schrödinger", "Con teoría de perturbaciones a segundo orden"], a: 0, e: "Se suponen dos potenciales distintos con la misma ρ, se aplica el principio variacional a cada hamiltoniano y se suman las desigualdades; los términos integrales se cancelan y queda E + E′ < E + E′, una contradicción." },
    { q: "Sobre el funcional universal F[ρ], el teorema de Hohenberg–Kohn:", o: ["Demuestra que existe, pero no dice cómo escribirlo", "Da su forma explícita exacta para cualquier sistema", "Demuestra que es igual a la energía de Hartree del sistema", "Demuestra que no existe para sólidos"], a: 0, e: "Es un teorema de existencia, no una receta. Todo el esfuerzo práctico se concentra en aproximar E<sub>xc</sub>." },
    { q: "El segundo teorema de Hohenberg–Kohn dice que:", o: ["La densidad verdadera minimiza E[ρ]", "La densidad verdadera maximiza el funcional E[ρ]", "La energía no depende de la densidad", "Los orbitales KS son las funciones de onda reales"], a: 0, e: "Es un principio variacional: la densidad verdadera del estado fundamental minimiza E[ρ] y cualquier densidad de prueba da una energía mayor o igual." },
    { q: "¿Por qué falla el modelo de Thomas–Fermi?", o: ["Aproxima mal la energía cinética como funcional de ρ", "Usa demasiados orbitales y no converge", "Es demasiado costoso de calcular para sistemas grandes", "Trata exactamente la correlación pero ignora el núcleo"], a: 0, e: "Escribir T como funcional explícito de ρ es muy difícil: Thomas–Fermi no reproduce las capas atómicas y las moléculas no se enlazan. Kohn–Sham lo evita con orbitales." },
    { q: "La idea central del esquema de Kohn–Sham es:", o: ["Usar electrones independientes ficticios con la misma ρ", "Ignorar por completo la repulsión entre los electrones", "Resolver la ecuación de Schrödinger de N cuerpos con ondas planas", "Reemplazar los electrones por bosones sin espín"], a: 0, e: "El sistema ficticio tiene la misma densidad que el real y su cinética T<sub>s</sub> se calcula exacta con orbitales. La diferencia entre ambos sistemas (parte de la cinética, intercambio y correlación) se agrupa en E<sub>xc</sub>." },
    { q: "En DFT, el término de intercambio–correlación E<sub>xc</sub>[ρ] contiene:", o: ["Los efectos de intercambio (Pauli) y de correlación", "Solo la repulsión clásica de Hartree entre las densidades", "La atracción de los núcleos sobre los electrones", "La energía cinética exacta del sistema real completo"], a: 0, e: "Intercambio: principio de Pauli. Correlación: evitación dinámica entre electrones. Si E<sub>xc</sub> fuera exacto, la DFT sería exacta. Por eso se le llama el «Santo Grial» de la DFT." },
    { q: "¿Por qué las ecuaciones de Kohn–Sham se resuelven de forma autoconsistente?", o: ["Porque v<sub>KS</sub> depende de ρ, que a su vez depende de v<sub>KS</sub>", "Porque son ecuaciones lineales con solución analítica", "Porque la energía de corte cambia en cada paso", "Porque el número de electrones varía en cada iteración"], a: 0, e: "ρ se obtiene de los orbitales que resuelven ese potencial. Se itera ρ<sub>in</sub> → v<sub>KS</sub> → φᵢ → ρ<sub>out</sub> hasta que la densidad deja de cambiar, mezclando densidades entre pasos." },
    { q: "Sobre los autovalores εᵢ de Kohn–Sham es correcto afirmar que:", o: ["No son energías físicas, salvo el del HOMO", "Son exactamente las energías de las cuasipartículas", "Siempre reproducen el gap experimental", "No tienen relación con la estructura de bandas"], a: 0, e: "No son energías de excitación. Por eso los gaps de KS (LDA/GGA) quedan subestimados; para gaps se usan GW o funcionales híbridos." },
    { q: "El costo computacional típico de la DFT de Kohn–Sham escala como:", o: ["∼ N³", "∼ eᴺ", "∼ N⁷", "Independiente de N"], a: 0, e: "Este escalamiento permite tratar sistemas grandes, a diferencia de los métodos post-Hartree–Fock." },
    { q: "Ordena los peldaños de la «escalera de Jacob» de menor a mayor información:", o: ["LDA → GGA → meta-GGA → híbridos", "GGA → LDA → híbridos → meta-GGA", "Híbridos → meta-GGA → GGA → LDA", "LDA → híbridos → GGA → meta-GGA"], a: 0, e: "LDA usa ρ; GGA añade ∇ρ; meta-GGA añade la densidad cinética τ; los híbridos añaden intercambio exacto." },
    { q: "PBE es un funcional de tipo:", o: ["GGA (usa la densidad y su gradiente)", "LDA (usa solo la densidad local)", "Híbrido (añade intercambio exacto)", "Meta-GGA (añade la τ orbital)"], a: 0, e: "PBE (Perdew–Burke–Ernzerhof) es el GGA más usado en estado sólido." },
    { q: "En cálculos DFT de sólidos con ondas planas, ¿qué parámetro controla cuántas ondas planas se usan?", o: ["La energía de corte", "La malla de puntos k", "El número de átomos", "La temperatura electrónica"], a: 0, e: "La malla de puntos k controla el muestreo de la zona de Brillouin; la energía de corte, el tamaño de la base." },
    { q: "Gracias al teorema de Bloch, un cálculo DFT de un cristal:", o: ["Solo necesita una celda unidad y una malla de puntos k", "Necesita simular los ~10²³ átomos del cristal", "No puede usar ondas planas como base de los orbitales", "Solo funciona para moléculas aisladas, no para sólidos"], a: 0, e: "La periodicidad permite reducir el problema a una celda y un conjunto de vectores k que muestrean la zona de Brillouin." },
    { q: "¿Qué programa se usó en la simulación del silicio de la exposición y qué método emplea?", o: ["GPAW, con ondas planas + PAW", "VASP, con LAPW", "Wien2k, con pseudopotenciales", "Quantum ESPRESSO, con orbitales gaussianos"], a: 0, e: "GPAW es abierto y usa PAW (el mismo método de VASP). Se usó LDA y PBE, corte de 350 eV y malla 8×8×8." },
    { q: "En la simulación del Si, ¿qué gap dio LDA frente al experimental?", o: ["0,47 eV frente a 1,17 eV", "1,17 eV frente a 0,47 eV", "Exactamente 1,17 eV, el valor experimental", "3,4 eV frente a 1,17 eV"], a: 0, e: "La DFT acierta la estructura pero subestima el gap, un problema conocido de LDA/GGA." },
    { q: "Para estudiar estados excitados dentro del marco de la DFT se usa:", o: ["TD-DFT (DFT dependiente del tiempo)", "LDA estática con más puntos k", "El teorema de Bloch con una supercelda", "El modelo de Thomas–Fermi"], a: 0, e: "La DFT de Kohn–Sham es una teoría del estado fundamental." },
    { q: "Para sistemas con correlación electrónica fuerte (p. ej. óxidos de metales de transición), la DFT se complementa con:", o: ["DFT+U o DMFT", "Más puntos k", "Una energía de corte mayor", "El funcional LDA"], a: 0, e: "LDA/GGA tratan mal la repulsión local fuerte; DFT+U y DMFT la añaden explícitamente." },
    { q: "Según la QEDFT aplicada a GaN en una cavidad óptica, el vacío cuántico de la luz:", o: ["Aumenta el band gap del GaN", "Cierra el band gap y vuelve metálico al GaN", "No tiene ningún efecto medible sobre el cristal", "Solo cambia la constante de red y la densidad"], a: 0, e: "Además se renormaliza el desdoblamiento LO–TO, cambian las cargas de Born y ε, y aparecen nuevos picos de absorción; los corrimientos son de varios GHz en el rango THz." },
    { q: "Walter Kohn recibió el Premio Nobel de Química en:", o: ["1998", "1964", "1965", "1952"], a: 0, e: "1964 y 1965 son los años de los trabajos de Hohenberg–Kohn y Kohn–Sham." },
  ],
});
