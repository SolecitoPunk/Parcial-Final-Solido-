addTopic({
  id: "topo",
  title: "Aislantes topológicos y espintrónica",
  icon: "∞",
  color: "#5cd0b3",
  day: 4,
  source: "Materiales Cuánticos: Aislantes Topológicos (Garzón)",
  cards: [
    {
      title: "Emergencia: «más es diferente»",
      body: `
<p>La materia condensada busca entender las fases de la materia: ¿cómo están dispuestos los átomos (sólido, líquido, gas)? ¿cómo se mueven los electrones (metal, aislante)? ¿cómo están dispuestos los espines?</p>
<p>El concepto central es la <span class="hl">emergencia</span>: el sistema colectivo tiene leyes y principios propios (P. W. Anderson, <i>More Is Different</i>, Science 1972).</p>
<p>La <b>teoría de Landau</b> clasifica fases por <b>ruptura de simetría</b> y explica superconductividad, condensados de Bose–Einstein y ferromagnetismo. Pero después se descubrieron fases que <b>no pueden distinguirse solo por ruptura de simetría</b>: las <span class="hl">fases topológicas</span>.</p>
<div class="note">Para muchos cuerpos se usan teoría de campo medio, grupo de renormalización (Kenneth Wilson), Monte Carlo cuántico y teoría cuántica de campos.</div>`,
    },
    {
      title: "Repaso: bandas y por qué unos conducen",
      body: `
<p>Drude y Sommerfeld no explicaban por qué algunos materiales son aislantes o semiconductores: según ellos todos deberían conducir. La respuesta (Bloch) es el potencial periódico de los núcleos: al pasar de 1 átomo a <i class="v">N</i> ∼ 10²³, los estados se organizan en <b>bandas separadas por gaps</b>.</p>
<ul>
<li><b>Banda de valencia:</b> estados ocupados de mayor energía en el estado fundamental.</li>
<li><b>Banda de conducción:</b> estados superiores que permiten el transporte de carga.</li>
</ul>`,
    },
    {
      title: "Materiales topológicos",
      viz: "bandInversion",
      body: `
<p><span class="hl">Aislantes en su interior, conductores en su superficie.</span> La brecha del interior (bulk) no permite estados electrónicos, pero sus bordes y superficies sí.</p>
<p>Estos estados <b>no son accidentales</b>: están <b>protegidos por simetría</b>, típicamente la <b>simetría de inversión temporal</b> (TRS), y ligados a la topología del bulk mediante la <b>correspondencia bulk–borde</b>.</p>
<p><b>Inversión de bandas:</b> normalmente ciertos orbitales están por encima o por debajo de otros. Con <b>acoplamiento espín–órbita</b> suficientemente intenso, la jerarquía se invierte. Es el mecanismo fundamental por el que aparecen fases topológicas.</p>
<div class="note y">Una fase topológica solo puede cambiar a otra <b>cerrando el gap</b>. Por eso, en la interfaz con el vacío (trivial), el gap debe cerrarse: ahí viven los estados de borde.</div>`,
    },
    {
      title: "Efectos Hall: de lo clásico a lo cuántico",
      viz: "hallPlateaus",
      body: `
<ul>
<li><b>Hall clásico</b> (E. H. Hall): una corriente en un material con campo magnético perpendicular produce una diferencia de potencial transversal.</li>
<li><b>Hall cuántico entero</b>: en un sistema electrónico 2D con campo intenso y baja temperatura, los electrones ocupan estados cuantizados y la resistencia Hall forma mesetas <i class="v">h</i>/ν<i class="v">e</i>². <b>Nobel 1985: Klaus von Klitzing</b>.</li>
<li><b>Hall cuántico fraccionario</b>: <b>Nobel 1998</b> a Laughlin, Störmer y Tsui por un nuevo fluido cuántico con <b>excitaciones de carga fraccionaria</b>.</li>
<li><b>Nobel 2016</b>: Thouless (mitad), Haldane y Kosterlitz, por los descubrimientos teóricos de las <b>transiciones de fase topológicas y las fases topológicas</b> de la materia.</li>
</ul>`,
    },
    {
      title: "Hall cuántico de espín: el aislante topológico 2D",
      body: `
<p>El borde del estado Hall cuántico de espín contiene modos que se mueven a la izquierda y a la derecha con <b>espín opuesto</b>, relacionados por la <b>simetría de inversión temporal</b>: son estados <span class="hl">helicoidales</span>.</p>
<p>Puede verse como <b>la mitad de un cable cuántico</b>: un cable normal tendría espín ↑ y ↓ en ambas direcciones; aquí cada dirección lleva un solo espín.</p>
<div class="note">No necesita campo magnético externo: el papel del campo lo cumple el acoplamiento espín–órbita, que respeta TRS.</div>`,
    },
    {
      title: "Aislante topológico 3D: el cono de Dirac",
      viz: "diracCone",
      body: `
<p>La superficie de un aislante topológico 3D permite que el electrón se mueva en cualquier dirección, pero <span class="hl">la dirección del movimiento determina de forma única la dirección del espín</span> y viceversa (<b>bloqueo espín–momento</b>).</p>
<p>La relación energía–momento 2D de la superficie tiene forma de <b>cono de Dirac</b>, similar a la del grafeno.</p>
<p>Esto va <b>más allá de la teoría de Landau</b>: la fase se caracteriza por <b>invariantes topológicos globales</b>, no por un parámetro de orden local.</p>
<ul>
<li>Se observa con <b>ARPES</b> (espectroscopía de fotoemisión resuelta en ángulo), que mapea la superficie de Fermi del seleniuro de bismuto Bi₂Se₃, y con <b>STM</b> (microscopía de efecto túnel), que visualiza electrones de superficie del BiSb dispersándose en defectos.</li>
<li>Como invertir el momento exige invertir el espín, una impureza no magnética no puede retrodispersar: transporte <b>robusto frente al desorden</b> que no rompa las simetrías relevantes.</li>
</ul>`,
    },
    {
      title: "Historia de la espintrónica",
      body: `
<table class="t">
<tr><th>Año</th><th>Hito</th></tr>
<tr><td>1975</td><td>TMR en Fe/Ge/Co a 4,2 K (Jullière)</td></tr>
<tr><td>1988</td><td>Magnetorresistencia gigante, GMR (Fert; Grünberg)</td></tr>
<tr><td>1990</td><td>Propuesta del spin-FET (Datta–Das)</td></tr>
<tr><td>1995</td><td>TMR a temperatura ambiente (Moodera; Miyazaki)</td></tr>
<tr><td>1996</td><td>Torque de transferencia de espín (Slonczewski; Berger)</td></tr>
<tr><td>1997</td><td>Cabezales lectores GMR comerciales (IBM)</td></tr>
<tr><td>2004</td><td>Barreras de MgO: TMR gigante (Parkin; Yuasa)</td></tr>
<tr><td>2006</td><td>Primera MRAM comercial (Freescale)</td></tr>
<tr><td>2007</td><td>Nobel de Física: Fert y Grünberg</td></tr>
<tr><td>2011</td><td>Conmutación por torque espín–órbita (Miron et al.)</td></tr>
<tr><td>2018</td><td>BiSb: ángulo Hall de espín θ<sub>SH</sub> ≈ 52 a 300 K (Khang et al.)</td></tr>
</table>
<p>Siguiente etapa: espintrónica <b>topológica</b> y <b>antiferromagnética</b>.</p>`,
    },
    {
      title: "Aplicaciones y qubits de espín",
      body: `
<ul>
<li><span class="hl">Espintrónica y dispositivos magnetoeléctricos:</span> en los AT el espín y el momento están acoplados, ideal para dispositivos basados en el espín.</li>
<li><span class="hl">Computación cuántica:</span> las interfaces entre aislantes topológicos y superconductores podrían albergar <b>fermiones de Majorana</b>, base de la computación cuántica topológica <b>tolerante a fallos</b>.</li>
</ul>
<p><b>Qubits de espín en nanoestructuras</b> (arquitecturas Loss–DiVincenzo y Kane): la unidad es el espín de un electrón individual confinado.</p>
<ul>
<li>Operaciones de 1 qubit: resonancia o campos magnéticos de microondas locales.</li>
<li>Operaciones de 2 qubits: sintonizar temporalmente el <b>acoplamiento de intercambio</b> entre puntos vecinos.</li>
<li>Ventaja: tiempos de coherencia (μs a ms) órdenes de magnitud mayores que los estados de carga; lectura «single-shot» mediante conversión espín–carga.</li>
</ul>
<div class="note y"><b>Conclusiones:</b> 1) aislantes en el bulk con estados conductores protegidos en bordes o superficies, por espín–órbita y a menudo TRS, en 1, 2 o 3 dimensiones; 2) la conducción superficial es robusta frente a perturbaciones que no rompen las simetrías, cuantificada por invariantes del bulk (correspondencia bulk–borde); 3) candidatos para computación cuántica topológica (Majorana).</div>`,
    },
  ],
  formulas: [
    ["Hall clásico", "<i>R<sub>xy</sub></i> = <i>B</i>/<i>ne</i>"],
    ["Hall cuántico", "<i>R<sub>xy</sub></i> = <i>h</i>/ν<i>e</i>², ν entero"],
    ["Superficie TI 3D", "<i>E</i> = ±ħ<i>v</i>|<b>k</b>| (cono de Dirac)"],
    ["Inversión de bandas", "masa <i>m</i>(<i>k</i>) = <i>M</i> − <i>Bk</i>² cambia de signo"],
  ],
  questions: [
    { q: "Un aislante topológico es un material que:", o: ["Aísla en el interior y conduce en bordes o superficies", "Conduce en todo su volumen y aísla solo en la superficie externa", "Es superconductor a temperatura ambiente", "Es un metal con forma de toro"], a: 0, e: "Sus estados de borde o superficie están protegidos por simetría (a menudo la de inversión temporal) y ligados a la topología del bulk." },
    { q: "¿Por qué las fases topológicas van «más allá de la teoría de Landau»?", o: ["Se distinguen por invariantes topológicos globales", "Porque no tienen gap en el interior y por eso no hay orden", "Porque rompen todas las simetrías del cristal", "Porque solo existen a altas temperaturas"], a: 0, e: "Landau clasifica fases por simetría rota y parámetro de orden local; dos aislantes con la misma simetría pueden ser topológicamente distintos." },
    { q: "El mecanismo fundamental por el que aparecen fases topológicas en muchos materiales es:", o: ["La inversión de bandas por espín–órbita fuerte", "La interacción dipolar entre momentos", "La formación de pares de Cooper mediada por fonones de la red", "La difusión térmica de portadores"], a: 0, e: "La jerarquía energética normal de los orbitales se invierte cuando el acoplamiento espín–órbita es suficientemente intenso." },
    { q: "Los estados de superficie de un aislante topológico son robustos porque:", o: ["Los protegen la simetría y la topología del bulk", "Están a energías muy bajas y no se excitan", "Sus electrones no tienen espín", "Son estados de impurezas localizados que no pueden moverse ni dispersarse"], a: 0, e: "Por la correspondencia bulk–borde, perturbaciones y desorden que no rompen la simetría relevante (p. ej. inversión temporal) no pueden eliminarlos." },
    { q: "Para pasar de una fase topológica a una trivial (sin romper simetrías), es necesario:", o: ["Cerrar el gap", "Aumentar la temperatura sin cerrar el gap", "Aplicar presión manteniendo el gap abierto", "Nada: son siempre la misma fase"], a: 0, e: "Por eso en la interfaz con el vacío (trivial) el gap se cierra y aparecen los estados de borde." },
    { q: "¿Quién recibió el Nobel de Física de 1985 por el efecto Hall cuántico entero?", o: ["Klaus von Klitzing", "Laughlin, Störmer y Tsui", "Thouless, Haldane y Kosterlitz", "Albert Fert y Peter Grünberg"], a: 0, e: "1998: Hall cuántico fraccionario. 2016: fases topológicas. 2007: magnetorresistencia gigante." },
    { q: "El Nobel de Física de 1998 (Laughlin, Störmer y Tsui) fue por:", o: ["El efecto Hall cuántico fraccionario", "El efecto Hall clásico en metales con portadores positivos", "La magnetorresistencia gigante", "Los aislantes topológicos 3D"], a: 0, e: "Un nuevo fluido cuántico cuyas cuasipartículas llevan carga fraccionaria (e/3, e/5, etc.)." },
    { q: "El Nobel de Física 2016 (Thouless, Haldane y Kosterlitz) premió:", o: ["La teoría de transiciones y fases topológicas", "El descubrimiento experimental del grafeno", "La superconductividad de alta T<sub>c</sub>", "La magnetorresistencia túnel con MgO"], a: 0, e: "Incluye la transición Kosterlitz–Thouless (BKT) en 2D." },
    { q: "El efecto Hall clásico consiste en:", o: ["Un voltaje transversal con corriente y campo B perpendicular", "La cuantización de la resistencia longitudinal en mesetas de h/e² sin campo", "La expulsión total del campo magnético", "La emisión de luz por una unión p–n"], a: 0, e: "Se debe a la fuerza de Lorentz sobre los portadores; da R<sub>xy</sub> = B/ne." },
    { q: "En el borde de un aislante topológico 2D (estado Hall cuántico de espín):", o: ["Viajan en sentidos opuestos modos de espín opuesto", "Solo hay electrones con espín ↑ en ambos sentidos", "Los electrones permanecen inmóviles", "Ambos sentidos llevan exactamente el mismo espín"], a: 0, e: "Son estados helicoidales relacionados por la simetría de inversión temporal: «la mitad de un cable cuántico»." },
    { q: "En la superficie de un aislante topológico 3D, la dispersión de los estados superficiales es:", o: ["Un cono de Dirac con espín bloqueado al momento", "Parabólica con masa efectiva muy grande y espín independiente del momento", "Plana, sin ninguna dispersión", "Idéntica a la de las bandas del bulk"], a: 0, e: "Es similar al grafeno, pero con un solo cono y con el espín perpendicular al momento." },
    { q: "El bloqueo espín–momento en la superficie de un aislante topológico implica que:", o: ["Retrodispersarse exige invertir el espín", "Los electrones no pueden moverse en el plano", "Todos los electrones tienen el mismo espín", "El momento cristalino no se conserva"], a: 0, e: "Una impureza no magnética no puede invertir el espín, así que la retrodispersión k → −k queda prohibida y el transporte es robusto." },
    { q: "¿Qué técnicas permiten observar los estados de superficie de un aislante topológico?", o: ["ARPES y STM", "Difracción de rayos X de polvo", "Medidas de densidad y dureza", "Calorimetría diferencial"], a: 0, e: "ARPES (fotoemisión resuelta en ángulo) mapea la dispersión, p. ej. en Bi₂Se₃; STM visualiza la dispersión de electrones en defectos, p. ej. en BiSb." },
    { q: "¿Qué propuesta de computación cuántica se relaciona con los aislantes topológicos?", o: ["Fermiones de Majorana en interfaces con superconductores", "Qubits de carga en metales a temperatura ambiente", "Bits ferroeléctricos de HfO₂", "Excitones de Frenkel en cristales moleculares"], a: 0, e: "Permitirían computación cuántica topológica tolerante a fallos: la información codificada de forma no local resiste perturbaciones locales." },
    { q: "La magnetorresistencia gigante (GMR), base de los cabezales lectores, fue descubierta en:", o: ["1988, por Fert y Grünberg", "1975, por Jullière", "2004, por Parkin y Yuasa", "1996, por Slonczewski y Berger"], a: 0, e: "Fert y Grünberg ganaron el Nobel 2007. Jullière observó TMR a 4,2 K (1975); Parkin y Yuasa, TMR gigante con MgO (2004); Slonczewski y Berger propusieron el torque de transferencia de espín (1996)." },
    { q: "La primera MRAM comercial apareció en:", o: ["2006 (Freescale)", "1997 (IBM)", "1988 (Fert)", "2018 (BiSb)"], a: 0, e: "En 1997 IBM comercializó cabezales lectores GMR." },
    { q: "En los qubits de espín en nanoestructuras (Loss–DiVincenzo), las operaciones de dos qubits se realizan:", o: ["Sintonizando el canje entre puntos vecinos", "Con resonancia de microondas sobre un solo espín", "Midiendo la carga total del dispositivo", "Aplicando presión mecánica al cristal"], a: 0, e: "Las de un qubit usan resonancia o campos de microondas locales; la lectura usa conversión espín–carga." },
    { q: "La gran ventaja del espín como qubit frente a los estados de carga orbital es:", o: ["Coherencia mucho más larga (μs a ms)", "Que funciona sin necesidad de bajas temperaturas", "Que se mueve más fácilmente por el cristal", "Que no interactúa con ningún campo externo"], a: 0, e: "El espín se acopla débilmente al entorno eléctrico, así que conserva la coherencia órdenes de magnitud más tiempo." },
  ],
});
