addTopic({
  id: "semi",
  title: "Semiconductores",
  icon: "⚡",
  color: "#83c167",
  day: 1,
  source: "Semiconductores (1).pdf (Velandia, Becerra)",
  cards: [
    {
      title: "¿Qué es un semiconductor?",
      body: `
<p>Un sólido cristalino cuya conductividad está entre la de un metal y la de un aislante. Su gap es pequeño (Si: <b>1,12 eV</b>) y <span class="hl">la temperatura, la luz y el dopaje controlan cuántos portadores tiene</span>.</p>
<p>Conducen <b>dos portadores</b>: electrones en la banda de conducción y huecos en la de valencia.</p>
<ul>
<li>Procesadores y memorias: miles de millones de transistores de Si.</li>
<li>LED y láseres: GaAs y GaN, de <b>gap directo</b>.</li>
<li>Celdas solares y sensores: la luz crea pares electrón–hueco.</li>
<li>Electrónica de potencia y cargadores rápidos: GaN y SiC.</li>
</ul>
<div class="note">Del átomo al cristal: un átomo tiene niveles discretos; al juntar <i class="v">N</i> átomos cada nivel se desdobla en <i class="v">N</i> niveles muy próximos ⇒ bandas separadas por gaps (enlace fuerte). Desde los electrones libres, la reflexión de Bragg abre gaps en <i class="v">k</i> = <i class="v">n</i>π/<i class="v">a</i>.</div>`,
    },
    {
      title: "Gap directo e indirecto",
      viz: "directIndirect",
      body: `
<ul>
<li><span class="hl">Directo</span> (GaAs, GaN, InP): recombina emitiendo luz eficientemente ⇒ LED y láser.</li>
<li><span class="hl">Indirecto</span> (Si, Ge, GaP): necesita un fonón; emite luz con poca eficiencia.</li>
</ul>
<p>La <b>masa efectiva</b> resume la curvatura de la banda: 1/<i class="v">m</i>* = (1/ħ²) d²<i class="v">E</i>/d<i class="v">k</i>². Un estado vacío en la banda de valencia se comporta como una partícula de carga +<i class="v">e</i>: el <b>hueco</b>. Seguir al hueco es más simple que seguir a todos los electrones de la banda.</p>
<div class="note">Masas típicas en el fondo de la BC: GaAs 0,067 <i class="v">m</i>₀; Si 0,98 <i class="v">m</i>₀ (longitudinal) y 0,19 <i class="v">m</i>₀ (transversal).</div>`,
    },
    {
      title: "Semiconductor intrínseco",
      viz: "fermiDOS",
      body: `
<p>A <i class="v">T</i> = 0 la valencia está llena y la conducción vacía. Al calentar, algunos electrones cruzan el gap y dejan un hueco: <span class="hl">los portadores se crean por pares</span> (<i class="v">n</i> = <i class="v">p</i> = <i class="v">n<sub>i</sub></i>).</p>
<p>Aunque <i class="v">k<sub>B</sub>T</i> ≈ 0,026 eV ≪ <i class="v">E<sub>g</sub></i> ≈ 1,12 eV, la cola de la distribución de Fermi–Dirac basta para conducir.</p>
<p>La concentración es <b>estados disponibles × probabilidad de ocupación</b>: <i class="v">n</i> = ∫ <i class="v">g<sub>c</sub></i>(<i class="v">E</i>) <i class="v">f</i>(<i class="v">E</i>) d<i class="v">E</i>.</p>
<div class="eq"><i>n</i> = <i>N<sub>c</sub></i> e<sup>−(<i>E<sub>c</sub></i>−μ)/<i>k<sub>B</sub>T</i></sup>,&nbsp;&nbsp; <i>p</i> = <i>N<sub>v</sub></i> e<sup>−(μ−<i>E<sub>v</sub></i>)/<i>k<sub>B</sub>T</i></sup></div>
<div class="eq"><i>np</i> = <i>n<sub>i</sub></i>² = <i>N<sub>c</sub>N<sub>v</sub></i> e<sup>−<i>E<sub>g</sub></i>/<i>k<sub>B</sub>T</i></sup> &nbsp;(ley de acción de masas)</div>
<ul>
<li><i class="v">N<sub>c</sub></i>, <i class="v">N<sub>v</sub></i>: densidades efectivas de estados (∝ <i class="v">T</i><sup>3/2</sup>).</li>
<li>En el intrínseco, μ está <b>cerca de la mitad del gap</b> (se corre (3/4)<i class="v">k<sub>B</sub>T</i> ln(<i class="v">m<sub>h</sub></i>/<i class="v">m<sub>e</sub></i>)).</li>
<li>Si sube <i class="v">n</i>, baja <i class="v">p</i>: el producto es fijo a una temperatura dada.</li>
</ul>`,
    },
    {
      title: "Temperatura y conductividad",
      body: `
<p>σ = <i class="v">e</i>(<i class="v">n</i>μ<sub>e</sub> + <i class="v">p</i>μ<sub>h</sub>). Al calentar, <i class="v">n<sub>i</sub></i> crece <b>exponencialmente</b> (∝ e<sup>−<i>E<sub>g</sub></i>/2<i>k<sub>B</sub>T</i></sup>) y vence la caída de la movilidad:</p>
<div class="note y"><b>La resistividad de un semiconductor baja al calentar</b>, al revés que en un metal, donde el número de portadores es fijo y solo aumenta la dispersión por fonones.</div>
<table class="t">
<tr><th>Gap (eV)</th><th>Material</th><th>Uso histórico</th></tr>
<tr><td>0,66</td><td>Ge</td><td>primeros transistores</td></tr>
<tr><td>1,12</td><td>Si</td><td>microelectrónica</td></tr>
<tr><td>1,42</td><td>GaAs</td><td>láseres y celdas</td></tr>
<tr><td>3,4</td><td>GaN</td><td>LED azules y cargadores</td></tr>
</table>`,
    },
    {
      title: "Dopaje tipo n y tipo p",
      body: `
<ul>
<li><span class="hb">Tipo n:</span> fósforo (grupo V) en Si dona un electrón. Portadores mayoritarios: electrones. El nivel donador <i class="v">E<sub>d</sub></i> queda justo bajo <i class="v">E<sub>c</sub></i>.</li>
<li><span class="hr">Tipo p:</span> boro (grupo III) acepta un electrón y deja un hueco. Mayoritarios: huecos. El nivel aceptor <i class="v">E<sub>a</sub></i> queda justo sobre <i class="v">E<sub>v</sub></i>.</li>
</ul>
<p>Estos niveles se ionizan con <b>decenas de meV</b>, así que a temperatura ambiente casi todos los dopantes están ionizados.</p>
<div class="note">Modelo hidrogenoide (Kittel): <i class="v">E<sub>d</sub></i> ≈ 13,6 eV · (<i class="v">m</i>*/<i class="v">m</i>)/ε². Con ε ≈ 11,7 y <i class="v">m</i>* ≈ 0,3<i class="v">m</i> da decenas de meV (P en Si: 45 meV).</div>
<div class="note y"><b>El cristal sigue siendo neutro.</b> «n» y «p» solo dicen cuál es el portador mayoritario: cada electrón donado deja un ion donador positivo fijo.</div>
<p>Con dopaje, μ se mueve hacia <i class="v">E<sub>c</sub></i> (tipo n) o hacia <i class="v">E<sub>v</sub></i> (tipo p), pero <i class="v">np</i> = <i class="v">n<sub>i</sub></i>² sigue valiendo en equilibrio.</p>`,
    },
    {
      title: "Procesos de dopaje",
      body: `
<table class="t">
<tr><th>Proceso</th><th>Idea</th></tr>
<tr><td>Crecimiento Czochralski</td><td>el dopante se añade al fundido antes de jalar el lingote</td></tr>
<tr><td>Transmutación neutrónica</td><td>neutrones convierten ³⁰Si en ³¹P: dopaje muy uniforme</td></tr>
<tr><td>Difusión térmica</td><td>a 900–1100 °C los átomos penetran desde la superficie</td></tr>
<tr><td>Implantación iónica</td><td>iones acelerados (keV–MeV): control exacto de dosis y profundidad; la red queda dañada y el <b>recocido</b> la repara y activa los dopantes</td></tr>
<tr><td>Epitaxia in situ</td><td>gases dopantes durante el crecimiento de la capa</td></tr>
<tr><td>Dopaje modulado (δ)</td><td>donadores en una capa y electrones de alta movilidad en otra (HEMT)</td></tr>
</table>
<div class="note r">Más dopaje ⇒ más dispersión por impurezas ionizadas ⇒ <b>menor movilidad</b>.</div>`,
    },
    {
      title: "Transporte: deriva, difusión y recombinación",
      body: `
<ul>
<li><span class="hl">Deriva:</span> un campo eléctrico da una velocidad media <i class="v">v<sub>d</sub></i> = μ<i class="v">E</i>. <i class="v">J</i> = <i class="v">en</i>μ<sub>e</sub><i class="v">E</i>.</li>
<li><span class="hl">Difusión:</span> un gradiente produce flujo de más a menos concentración. <i class="v">J</i> = <i class="v">eD</i><sub>e</sub> d<i class="v">n</i>/d<i class="v">x</i>. Relación de Einstein: <i class="v">D</i>/μ = <i class="v">k<sub>B</sub>T</i>/<i class="v">e</i>.</li>
<li><span class="hl">Generación y recombinación:</span> los portadores en exceso viven un tiempo τ y difunden una <b>longitud de difusión</b> <i class="v">L</i> = √(<i class="v">D</i>τ).</li>
</ul>
<p>Las ecuaciones fundamentales del dispositivo:</p>
<ul>
<li><b>Poisson:</b> las cargas (portadores e iones) crean el campo, ∇·(ε<b>E</b>) = ρ.</li>
<li><b>Continuidad</b> (electrones y huecos): los portadores no desaparecen; entran, salen, se generan o se recombinan.</li>
<li><b>Deriva–difusión</b> (electrones y huecos): campo y gradiente mueven a los portadores.</li>
</ul>`,
    },
    {
      title: "La unión p–n",
      body: `
<p>Al juntar una región p y una n, los portadores difunden y dejan una <b>zona de carga espacial</b> de iones fijos. Su campo interno se opone a la difusión hasta equilibrarla: aparece un potencial de contacto y el nivel de Fermi queda constante en todo el dispositivo.</p>
<ul>
<li><b>Polarización directa:</b> baja la barrera, la corriente crece exponencialmente: <i class="v">I</i> = <i class="v">I</i>₀(e<sup><i>eV</i>/<i>k<sub>B</sub>T</i></sup> − 1).</li>
<li><b>Polarización inversa:</b> sube la barrera, solo circula la pequeña corriente de saturación −<i class="v">I</i>₀.</li>
</ul>
<p>Con la unión p–n se obtienen el <b>diodo</b>, el <b>transistor</b>, el <b>LED</b> (recombinación radiativa en gap directo) y la <b>celda solar</b> (la luz crea pares que el campo interno separa).</p>`,
    },
  ],
  formulas: [
    ["Electrones", "<i>n</i> = <i>N<sub>c</sub></i> e<sup>−(<i>E<sub>c</sub></i>−μ)/<i>k<sub>B</sub>T</i></sup>"],
    ["Huecos", "<i>p</i> = <i>N<sub>v</sub></i> e<sup>−(μ−<i>E<sub>v</sub></i>)/<i>k<sub>B</sub>T</i></sup>"],
    ["Acción de masas", "<i>np</i> = <i>n<sub>i</sub></i>² = <i>N<sub>c</sub>N<sub>v</sub></i> e<sup>−<i>E<sub>g</sub></i>/<i>k<sub>B</sub>T</i></sup>"],
    ["Conductividad", "σ = <i>e</i>(<i>n</i>μ<sub>e</sub> + <i>p</i>μ<sub>h</sub>)"],
    ["Einstein", "<i>D</i>/μ = <i>k<sub>B</sub>T</i>/<i>e</i>"],
    ["Longitud de difusión", "<i>L</i> = √(<i>D</i>τ)"],
    ["Diodo ideal", "<i>I</i> = <i>I</i>₀(e<sup><i>eV</i>/<i>k<sub>B</sub>T</i></sup> − 1)"],
    ["Donador hidrogenoide", "<i>E<sub>d</sub></i> ≈ 13,6 eV (<i>m</i>*/<i>m</i>)/ε²"],
  ],
  questions: [
    { q: "En un semiconductor intrínseco, los portadores de carga se generan:", o: ["Por pares electrón–hueco, así que n = p = nᵢ", "Solo como electrones, porque los huecos no existen", "Solo por los dopantes donadores", "Por pares solo a T = 0"], a: 0, e: "Cada electrón que salta a la BC deja un hueco en la BV." },
    { q: "La ley de acción de masas en un semiconductor en equilibrio afirma que:", o: ["np = nᵢ² a T fija, sin importar el dopaje", "n + p = constante, sin importar la temperatura", "n = p siempre, incluso en un material dopado", "np crece con el dopaje a temperatura fija"], a: 0, e: "np = NcNv e<sup>−Eg/kBT</sup> depende solo de la temperatura, no de μ. Si el dopaje sube n, p baja en la misma proporción." },
    { q: "¿Cómo varía la resistividad de un semiconductor intrínseco al aumentar la temperatura?", o: ["Disminuye, porque nᵢ crece exponencialmente", "Aumenta, como en un metal, por la dispersión con fonones", "No cambia, porque el gap es fijo", "Se hace infinita por encima de cierta temperatura"], a: 0, e: "nᵢ ∝ T<sup>3/2</sup>e<sup>−Eg/2kBT</sup> crece tan rápido que vence la caída de la movilidad. En el metal el número de portadores es fijo y la resistividad sube por los fonones." },
    { q: "En un semiconductor intrínseco, el potencial químico μ se encuentra:", o: ["Cerca de la mitad del gap", "Dentro de la banda de conducción", "Dentro de la banda de valencia", "Siempre justo en Ec"], a: 0, e: "Con n = p, μ queda en el centro del gap salvo una corrección (3/4)kBT ln(mₕ/mₑ)." },
    { q: "Al dopar silicio con fósforo (grupo V) se obtiene:", o: ["Un semiconductor tipo n", "Un semiconductor tipo p", "Un aislante, por compensación de cargas", "Un metal, por exceso de electrones"], a: 0, e: "El P tiene un electrón de valencia más que el Si; ese electrón queda débilmente ligado y pasa fácilmente a la BC. Los electrones son los portadores mayoritarios." },
    { q: "El boro (grupo III) en silicio actúa como:", o: ["Aceptor: crea huecos y da un material tipo p", "Donador: crea electrones libres", "Centro de recombinación sin efecto sobre el tipo", "Impureza isoelectrónica"], a: 0, e: "Al B le falta un electrón para completar los enlaces; acepta uno de la BV y deja un hueco." },
    { q: "¿Dónde se ubican los niveles donadores y aceptores dentro del gap?", o: ["Ed justo bajo Ec y Ea justo sobre Ev", "Ambos cerca de la mitad del gap", "Ed justo sobre Ev y Ea justo bajo Ec", "Fuera del gap, dentro de las bandas"], a: 0, e: "Quedan a decenas de meV de su banda. Por eso se ionizan con poca energía térmica y a temperatura ambiente casi todos los dopantes están ionizados." },
    { q: "Un semiconductor tipo n, ¿tiene carga neta negativa?", o: ["No: el cristal sigue siendo neutro", "Sí, porque tiene un exceso de electrones libres", "Sí, pero solo a temperaturas altas", "No, porque tiene más huecos que electrones"], a: 0, e: "Cada electrón donado deja un ion donador positivo fijo. «n» solo indica que los electrones son los portadores mayoritarios." },
    { q: "El modelo hidrogenoide predice energías de ionización de donadores mucho menores que 13,6 eV porque:", o: ["m* < m y la constante dieléctrica apantalla la atracción", "El electrón donado se comporta como un hueco ligado", "El ion donador no tiene carga neta en el cristal", "La energía térmica a temperatura ambiente ya es muy alta"], a: 0, e: "E<sub>d</sub> ∝ (m*/m)/ε². Con ε ≈ 12 y m* ≈ 0,3m, la energía cae a decenas de meV." },
    { q: "La transmutación neutrónica como método de dopaje:", o: ["Convierte ³⁰Si en ³¹P y da un dopaje n muy uniforme", "Añade boro al fundido durante el crecimiento Czochralski", "Acelera iones dopantes de keV a MeV hacia la oblea", "Introduce gases dopantes durante la epitaxia de la capa"], a: 0, e: "El ³⁰Si captura un neutrón y decae a ³¹P, repartido de forma homogénea en todo el lingote." },
    { q: "Después de una implantación iónica es necesario un recocido porque:", o: ["Repara la red dañada y activa los dopantes", "Los iones implantados son siempre aceptores", "Elimina los dopantes que quedaron en la superficie", "Convierte el Si en amorfo para mejorar la movilidad"], a: 0, e: "Los iones energéticos desplazan átomos de la red; al calentar, la red se repara y los dopantes ocupan sitios sustitucionales, donde quedan eléctricamente activos." },
    { q: "Al aumentar mucho la concentración de dopantes, la movilidad de los portadores:", o: ["Disminuye por dispersión con impurezas ionizadas", "Aumenta con la concentración de dopantes", "No cambia, porque solo depende de la temperatura", "Se hace infinita al degenerarse el semiconductor"], a: 0, e: "Más impurezas ionizadas significan más centros de dispersión coulombiana." },
    { q: "El dopaje modulado (δ) que se usa en los HEMT consiste en:", o: ["Separar donadores y electrones en capas distintas", "Dopar todo el cristal uniformemente con boro", "Usar neutrones para transmutar silicio en fósforo", "Difundir dopantes desde la superficie a 1100 °C"], a: 0, e: "Los donadores van en una capa y los electrones viajan por otra, lejos de las impurezas. Separarlos espacialmente reduce la dispersión y da alta movilidad." },
    { q: "La corriente de deriva se debe a ______ y la de difusión a ______.", o: ["un campo eléctrico; un gradiente de concentración", "un gradiente de concentración; un campo eléctrico", "la temperatura; la luz", "los fonones de la red; los fotones absorbidos por el cristal"], a: 0, e: "Deriva: J = enμE. Difusión: J = eD dn/dx, de mayor a menor concentración." },
    { q: "La longitud de difusión de los portadores minoritarios es:", o: ["L = √(Dτ)", "L = Dτ, con τ el tiempo de vida", "L = μE", "L = kBT/e"], a: 0, e: "τ es el tiempo de vida de los portadores. L es la distancia típica que recorre un portador antes de recombinarse." },
    { q: "¿Qué ecuación expresa que «las cargas (portadores e iones) crean el campo eléctrico»?", o: ["La ecuación de Poisson", "La ecuación de continuidad", "La relación de Einstein", "La ley de acción de masas"], a: 0, e: "Poisson: ∇·(εE) = ρ. Continuidad expresa la conservación de portadores y deriva–difusión su movimiento." },
    { q: "En una unión p–n en equilibrio:", o: ["La difusión y el campo interno se equilibran", "No hay campo eléctrico interno en la zona de unión", "Circula una gran corriente sin voltaje aplicado", "Los huecos y electrones se distribuyen uniformemente"], a: 0, e: "La difusión deja iones fijos descubiertos (zona de carga espacial); su campo frena la difusión hasta anular la corriente neta." },
    { q: "La relación de Einstein entre difusión y movilidad es:", o: ["D/μ = kBT/e", "D·μ = kBT", "D = μ²", "D/μ = Eg/(kBT)"], a: 0, e: "Vincula la respuesta al gradiente (D) con la respuesta al campo (μ) en equilibrio térmico." },
    { q: "¿Qué materiales son preferidos para LED azules y electrónica de potencia (cargadores rápidos)?", o: ["GaN (y SiC para potencia)", "Ge (y Si amorfo para potencia)", "Si amorfo (y Ge para potencia)", "InSb (e InAs para potencia)"], a: 0, e: "GaN tiene gap directo de ~3,4 eV (emite en azul/UV) y, como el SiC, soporta altos campos y temperaturas." },
    { q: "Si en un semiconductor tipo n a 300 K se tiene n = 10¹⁶ cm⁻³ y nᵢ = 10¹⁰ cm⁻³, la concentración de huecos es:", o: ["10⁴ cm⁻³", "10¹⁰ cm⁻³", "10¹⁶ cm⁻³", "10²⁶ cm⁻³"], a: 0, e: "p = nᵢ²/n = 10²⁰/10¹⁶ = 10⁴ cm⁻³." },
  ],
});
