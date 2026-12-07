addTopic({
  id: "orden",
  title: "Parámetros de orden y transiciones de fase",
  icon: "φ",
  color: "#f4d35e",
  day: 3,
  source: "Parametros de orden y transiciones de fase (Escobar, Carrillo)",
  cards: [
    {
      title: "Un mismo lenguaje para sistemas muy distintos",
      body: `
<p>Sólido–líquido–gas, imanes, ferroeléctricos, superconductores: microscópicamente muy diferentes, macroscópicamente comparten estructura.</p>
<div class="note y"><b>Transición de fase:</b> un potencial termodinámico <b>deja de ser analítico</b>. Con interacciones de corto alcance, la singularidad estricta exige el <b>límite termodinámico</b> <i class="v">N</i>, <i class="v">V</i> → ∞.</div>
<p>En el diagrama <i class="v">P</i>–<i class="v">T</i> del agua aparecen el punto triple, el punto crítico (más allá, fluido supercrítico) y las líneas de coexistencia.</p>
<p>Hoja de ruta: 1) ¿cómo cuantificar el orden? 2) ¿cómo surge un estado asimétrico de leyes simétricas? 3) ¿qué predice Landau con simetría y minimización? 4) ¿cuándo el cambio es continuo y cuándo hay salto?</p>`,
    },
    {
      title: "¿Qué es un parámetro de orden?",
      body: `
<p>Un <span class="hl">promedio térmico, a escala macroscópica, que distingue las fases</span>: φ<sub>s</sub> = 0 en la fase simétrica y φ<sub>s</sub> ≠ 0 en la ordenada.</p>
<div class="eq">Ising: <i>H</i> = −<i>J</i>Σ<sub>⟨ij⟩</sub><i>s<sub>i</sub>s<sub>j</sub></i> − <i>h</i>Σ<i>s<sub>i</sub></i>,&nbsp; <i>m</i> = (1/<i>N</i>)Σ⟨<i>s<sub>i</sub></i>⟩</div>
<ul>
<li>Cambia bajo la simetría: <i class="v">m</i> → −<i class="v">m</i>.</li>
<li>Campo conjugado: <i class="v">h</i>. Respuesta: χ = (∂<i class="v">m</i>/∂<i class="v">h</i>)<sub><i>T</i></sub>.</li>
<li>Orden de largo alcance: ⟨φ(<b>r</b>)φ(0)⟩ → φ<sub>s</sub>² cuando <i class="v">r</i> → ∞.</li>
</ul>
<table class="t">
<tr><th>Sistema</th><th>Parámetro de orden</th><th>Naturaleza</th></tr>
<tr><td>Imán uniaxial</td><td>magnetización <i class="v">M</i></td><td>escalar, Z₂</td></tr>
<tr><td>Imán isótropo</td><td>vector <b>M</b></td><td>vector, SO(3)</td></tr>
<tr><td>Antiferroimán</td><td>magnetización alternada</td><td>diferencia entre subredes</td></tr>
<tr><td>Ferroeléctrico</td><td>polarización <b>P</b></td><td>vector; simetrías del cristal</td></tr>
</table>
<div class="note r">No siempre es un número, y no toda transición tiene un parámetro de orden local ligado a una ruptura de simetría (p. ej. Kosterlitz–Thouless, fases topológicas).</div>`,
    },
    {
      title: "Ruptura espontánea de simetría",
      body: `
<p><b>La paradoja:</b> sin campo, <i class="v">H</i>({<i class="v">s<sub>i</sub></i>}) = <i class="v">H</i>({−<i class="v">s<sub>i</sub></i>}). En un sistema finito <i class="v">m</i> y −<i class="v">m</i> pesan igual ⇒ ⟨<i class="v">m</i>⟩ = 0 exactamente. ¿Cómo puede existir un imán?</p>
<ul>
<li><span class="hl">Ruptura espontánea:</span> las leyes son invariantes bajo un grupo <i class="v">G</i>; el estado realizado solo bajo un subgrupo <i class="v">H</i> ⊂ <i class="v">G</i>.</li>
<li><span class="hl">Ruptura explícita:</span> un término de la energía (p. ej. <i class="v">h</i> ≠ 0) elimina la simetría.</li>
</ul>
<div class="eq">lím<sub><i>h</i>→0⁺</sub> lím<sub><i>N</i>→∞</sub> ⟨<i>m</i>⟩ = <i>m<sub>s</sub></i> ≠ 0 &nbsp;&nbsp;pero&nbsp;&nbsp; lím<sub><i>N</i>→∞</sub> lím<sub><i>h</i>→0⁺</sub> ⟨<i>m</i>⟩ = 0</div>
<p><b>El orden de los límites importa.</b> Modelo de juguete: ⟨<i class="v">m</i>⟩ = <i class="v">m</i>₀ tanh(<i class="v">N</i>β<i class="v">m</i>₀<i class="v">h</i>). Al crecer <i class="v">N</i> basta un campo mínimo para definir el estado, e invertir toda la muestra espontáneamente se vuelve inobservable: <b>ruptura de ergodicidad</b>.</p>
<p>«Más es diferente» (Anderson, 1972): el colectivo puede tener estados que no comparten la simetría de sus leyes.</p>`,
    },
    {
      title: "Simetría continua: modos de Goldstone",
      viz: "mexicanHat",
      body: `
<div class="eq"><i>f</i> − <i>f</i>₀ = (<i>a</i>/2)|φ|² + (<i>b</i>/4)|φ|⁴,&nbsp;&nbsp; <i>a</i> &lt; 0 &lt; <i>b</i></div>
<p>Hay un <b>círculo de mínimos</b> |φ|² = −<i class="v">a</i>/<i class="v">b</i>. La dirección radial tiene curvatura −2<i class="v">a</i> > 0; la dirección de la fase es <b>plana</b>. Variaciones lentas de θ cuestan ∝ (∇θ)².</p>
<div class="note y"><b>Goldstone:</b> si se rompe una simetría global continua (con interacciones de corto alcance), aparecen <b>excitaciones sin brecha</b>: fonones, magnones. Sin invariancia de Lorentz puede haber menos modos que generadores rotos (Watanabe–Murayama).</div>
<p><b>Tres precauciones:</b></p>
<ul>
<li><span class="hl">Mermin–Wagner–Hohenberg:</span> con interacciones de corto alcance no hay orden de largo alcance que rompa una simetría <b>continua</b> a <i class="v">T</i> > 0 en <i class="v">d</i> ≤ 2. El Ising 2D (simetría discreta) sí se ordena; el XY 2D tiene una transición topológica (BKT).</li>
<li><span class="hl">Elitzur:</span> en teorías gauge en la red, sin fijar el gauge, un observable local no invariante tiene promedio nulo. En superconductores, «romper la simetría gauge» exige precisar la descripción.</li>
<li>«Más es diferente».</li>
</ul>`,
    },
    {
      title: "El método de Landau",
      viz: "landau",
      body: `
<ol>
<li>Elegir φ.</li>
<li>Escribir <i class="v">f</i>(φ) compatible con la simetría de la fase <b>desordenada</b>.</li>
<li>Expandir para φ pequeño (se supone analiticidad).</li>
<li>Garantizar estabilidad.</li>
<li>Minimizar.</li>
</ol>
<div class="eq"><i>f</i> = <i>f</i>₀ + (<i>a</i>/2)φ² + (<i>b</i>/4)φ⁴ − <i>h</i>φ,&nbsp;&nbsp; <i>a</i> = <i>a</i>₀(<i>T</i> − <i>T<sub>c</sub></i>),&nbsp; <i>a</i>₀, <i>b</i> > 0</div>
<p>Con <i class="v">h</i> = 0: ∂<i class="v">f</i>/∂φ = φ(<i class="v">a</i> + <i class="v">b</i>φ²) = 0 y ∂²<i class="v">f</i>/∂φ² = <i class="v">a</i> + 3<i class="v">b</i>φ² ≥ 0:</p>
<div class="eq">φ<sub>s</sub> = 0 (<i>T</i> ≥ <i>T<sub>c</sub></i>),&nbsp;&nbsp; φ<sub>s</sub> = ±√(<i>a</i>₀(<i>T<sub>c</sub></i> − <i>T</i>)/<i>b</i>) (<i>T</i> &lt; <i>T<sub>c</sub></i>)</div>
<p>Bajo <i class="v">T<sub>c</sub></i> el potencial sigue siendo simétrico, pero <b>cada mínimo no lo es</b>.</p>`,
    },
    {
      title: "Predicciones medibles y campo medio",
      body: `
<ul>
<li>φ<sub>s</sub> ∝ (<i class="v">T<sub>c</sub></i> − <i class="v">T</i>)<sup>1/2</sup>.</li>
<li>En <i class="v">T<sub>c</sub></i>: <i class="v">h</i> = <i class="v">b</i>φ³.</li>
<li>χ₊ = 1/[<i class="v">a</i>₀(<i class="v">T</i>−<i class="v">T<sub>c</sub></i>)] y χ₋ = 1/[2<i class="v">a</i>₀(<i class="v">T<sub>c</sub></i>−<i class="v">T</i>)]: diverge a ambos lados, con razón 2.</li>
<li>Calor específico: <b>salto</b> Δ<i class="v">c</i> = <i class="v">a</i>₀²<i class="v">T<sub>c</sub></i>/2<i class="v">b</i>. La entropía es continua: <i class="v">L</i> = 0.</li>
</ul>
<div class="eq">Exponentes de Landau: α = 0 (salto), β = ½, γ = 1, δ = 3</div>
<p><b>Respaldo microscópico:</b> Ising en campo medio da <i class="v">a</i> = <i class="v">k<sub>B</sub></i>(<i class="v">T</i> − <i class="v">T<sub>c</sub></i>) con <i class="v">k<sub>B</sub>T<sub>c</sub></i> = <i class="v">zJ</i> y <i class="v">b</i> = <i class="v">k<sub>B</sub>T</i>/3 > 0.</p>
<div class="note r">Pero es una aproximación. Red cuadrada: campo medio <i class="v">k<sub>B</sub>T<sub>c</sub></i>/<i class="v">J</i> = 4; exacto ≈ 2,269. <b>En 1D predice una transición inexistente.</b></div>`,
    },
    {
      title: "¿Cuándo falla Landau? Las fluctuaciones",
      body: `
<p>Ginzburg–Landau añade el costo de variar en el espacio: <i class="v">f</i> → <i class="v">f</i> + (<i class="v">c</i>/2)|∇φ|². Aparece una <b>longitud de correlación</b>:</p>
<div class="eq">ξ = √(<i>c</i>/<i>r</i>) ∝ |<i>T</i> − <i>T<sub>c</sub></i>|<sup>−1/2</sup></div>
<p><span class="hl">Criterio de Ginzburg:</span> las fluctuaciones dentro de un volumen ξ<sup><i>d</i></sup> comparadas con φ<sub>s</sub>² escalan como |<i class="v">t</i>|<sup>(<i>d</i>−4)/2</sup>. Si <b><i>d</i> &lt; 4</b>, Landau falla suficientemente cerca de <i class="v">T<sub>c</sub></i>. El ancho de esa región depende del material.</p>
<table class="t">
<tr><th></th><th>β</th><th>γ</th><th>δ</th><th>ν</th><th>η</th></tr>
<tr><td>Landau</td><td>0,5</td><td>1</td><td>3</td><td>0,5</td><td>0</td></tr>
<tr><td>Ising 2D (exacto)</td><td>0,125</td><td>1,75</td><td>15</td><td>1</td><td>0,25</td></tr>
<tr><td>Ising 3D</td><td>0,326</td><td>1,237</td><td>4,790</td><td>0,630</td><td>0,036</td></tr>
</table>
<p><b>Universalidad:</b> los exponentes dependen solo de la dimensión y la simetría, no de los detalles; la explica el <b>grupo de renormalización</b>.</p>`,
    },
    {
      title: "Continuas y de primer orden",
      body: `
<p><b>Ehrenfest (1933):</b> orden de la derivada más baja de <i class="v">G</i> que es discontinua. No acomoda bien las divergencias.</p>
<ul>
<li><span class="hl">Primer orden (discontinua):</span> salta alguna primera derivada. Si salta <i class="v">S</i> = −∂<i class="v">G</i>/∂<i class="v">T</i> hay <b>calor latente</b> <i class="v">L</i> = <i class="v">T</i>₁Δ<i class="v">s</i>.</li>
<li><span class="hl">Continua:</span> primeras derivadas continuas; singularidades en derivadas superiores o en correlaciones. Por tradición «de segundo orden»; <b>«continua» es el término moderno más preciso</b>.</li>
</ul>
<p><b>Mecanismo I: término cúbico</b> <i class="v">f</i> = (<i class="v">a</i>/2)φ² − (<i class="v">w</i>/3)φ³ + (<i class="v">b</i>/4)φ⁴. Coexistencia en φ₁ = 2<i class="v">w</i>/3<i class="v">b</i>, <i class="v">a</i>₁ = 2<i class="v">w</i>²/9<i class="v">b</i>. (Potts 2D es de primer orden solo si <i class="v">q</i> > 4, aunque el campo medio lo predice desde <i class="v">q</i> = 3.)</p>
<p><b>Mecanismo II: <i>b</i> &lt; 0</b> con (<i class="v">u</i>/6)φ⁶, <i class="v">u</i> > 0: coexistencia en <i class="v">a</i>₁ = 3<i class="v">b</i>²/16<i class="v">u</i>, φ₁² = 3|<i class="v">b</i>|/4<i class="v">u</i>. En <i class="v">a</i> = <i class="v">b</i> = 0 está el <b>punto tricrítico</b>, donde Landau da β = ¼.</p>
<p><b>Mecanismo III y metaestabilidad:</b> con <i class="v">T</i> &lt; <i class="v">T<sub>c</sub></i>, al invertir <i class="v">h</i> el parámetro salta en <i class="v">h</i> = 0 (equilibrio), pero la metaestabilidad permite <b>histéresis</b> hasta ±<i class="v">h<sub>s</sub></i>. En la práctica suele haber antes <b>nucleación</b>: Δ<i class="v">F</i> = −(4π/3)<i class="v">R</i>³Δ<i class="v">g</i> + 4π<i class="v">R</i>²σ, <i class="v">R</i>* = 2σ/Δ<i class="v">g</i>, Δ<i class="v">F</i>* = 16πσ³/3Δ<i class="v">g</i>².</p>
<div class="note">El mismo imán: transición continua al variar <i class="v">T</i> con <i class="v">h</i> = 0; de primer orden al invertir <i class="v">h</i> con <i class="v">T</i> &lt; <i class="v">T<sub>c</sub></i>.</div>`,
    },
    {
      title: "Comparación final",
      body: `
<table class="t">
<tr><th></th><th>Continua</th><th>Primer orden</th></tr>
<tr><td>Parámetro de orden</td><td>sin salto</td><td>salto finito</td></tr>
<tr><td>Calor latente (variando <i class="v">T</i>)</td><td>no</td><td>sí</td></tr>
<tr><td>Longitud de correlación en la transición</td><td>diverge (punto crítico)</td><td>típicamente finita</td></tr>
<tr><td>Coexistencia / metaestabilidad</td><td>no hay dos fases distintas</td><td>sí / posibles</td></tr>
</table>
<p>Las fluctuaciones pueden inducir primer orden (Halperin–Lubensky–Ma). En sistemas finitos los saltos se redondean.</p>
<div class="note y"><b>Cuatro ideas para llevarse:</b> 1) el parámetro de orden dice qué orden hay y cuánto; 2) las leyes pueden ser simétricas y el estado no; 3) Landau = simetría + expansión + minimización, potente pero limitado por las fluctuaciones; 4) continua: el orden cambia sin salto; primer orden: estados distintos coexisten y φ salta.</div>`,
    },
  ],
  formulas: [
    ["Landau", "<i>f</i> = <i>f</i>₀ + (<i>a</i>/2)φ² + (<i>b</i>/4)φ⁴ − <i>h</i>φ, &nbsp;<i>a</i> = <i>a</i>₀(<i>T</i>−<i>T<sub>c</sub></i>)"],
    ["Orden", "φ<sub>s</sub> = √(<i>a</i>₀(<i>T<sub>c</sub></i>−<i>T</i>)/<i>b</i>)"],
    ["Susceptibilidad", "χ₊ = 1/<i>a</i>₀(<i>T</i>−<i>T<sub>c</sub></i>), &nbsp;χ₋ = 1/2<i>a</i>₀(<i>T<sub>c</sub></i>−<i>T</i>)"],
    ["Salto de calor específico", "Δ<i>c</i> = <i>a</i>₀²<i>T<sub>c</sub></i>/2<i>b</i>"],
    ["Exponentes de Landau", "α = 0, β = ½, γ = 1, δ = 3, ν = ½"],
    ["Longitud de correlación", "ξ ∝ |<i>T</i> − <i>T<sub>c</sub></i>|<sup>−1/2</sup>"],
    ["Ginzburg", "fluctuaciones/φ<sub>s</sub>² ∝ |<i>t</i>|<sup>(<i>d</i>−4)/2</sup>"],
    ["Calor latente", "<i>L</i> = <i>T</i>₁Δ<i>s</i>"],
    ["Tricrítico (b<0)", "<i>a</i>₁ = 3<i>b</i>²/16<i>u</i>"],
    ["Nucleación", "<i>R</i>* = 2σ/Δ<i>g</i>, &nbsp;Δ<i>F</i>* = 16πσ³/3Δ<i>g</i>²"],
  ],
  questions: [
    { q: "Una transición de fase, en sentido estricto, ocurre cuando:", o: ["Un potencial termodinámico deja de ser analítico en sus variables", "La temperatura llega a cero absoluto y la entropía del sistema se anula", "El sistema tiene pocas partículas y sus fluctuaciones son muy grandes", "La energía libre es una función suave y analítica de la temperatura y el campo"], a: 0, e: "Con interacciones de corto alcance, la no analiticidad exige el límite termodinámico: en un sistema finito la función de partición es una suma finita de exponenciales y es analítica." },
    { q: "Un parámetro de orden es:", o: ["Un promedio macroscópico nulo en la fase simétrica y no nulo en la ordenada", "La temperatura crítica a la que el sistema pierde su simetría original", "La energía libre del sistema evaluada en su mínimo de equilibrio", "Siempre un número escalar positivo, que crece al subir la temperatura del sistema"], a: 0, e: "Es un promedio térmico. Puede ser escalar (imán uniaxial), vector (imán isótropo, P), complejo (superconductor) o una diferencia entre subredes (antiferro)." },
    { q: "En el modelo de Ising, ¿cuál es el campo conjugado al parámetro de orden m?", o: ["El campo magnético externo h", "La temperatura T del baño térmico", "La constante de canje J entre vecinos", "El número de vecinos z"], a: 0, e: "La respuesta lineal es χ = (∂m/∂h)<sub>T</sub>." },
    { q: "¿Cuál es el parámetro de orden de un antiferroimán?", o: ["La magnetización alternada M<sub>A</sub> − M<sub>B</sub>", "La magnetización total M<sub>A</sub> + M<sub>B</sub>", "La polarización eléctrica espontánea", "La densidad de electrones de conducción"], a: 0, e: "La magnetización total es cero; la diferencia entre subredes M<sub>A</sub> − M<sub>B</sub> distingue la fase ordenada." },
    { q: "En un sistema finito y sin campo, ⟨m⟩ = 0 exactamente. Para que exista un imán con m<sub>s</sub> ≠ 0 se necesita:", o: ["Tomar primero el límite N → ∞ y después h → 0⁺", "Tomar primero h → 0⁺ y solo después el límite N → ∞", "Aumentar la temperatura por encima de T<sub>c</sub>", "Que el sistema tenga pocas partículas y un borde libre"], a: 0, e: "El orden de los límites importa: lím<sub>h→0⁺</sub>lím<sub>N→∞</sub>⟨m⟩ = m<sub>s</sub>, mientras el orden inverso da 0." },
    { q: "La diferencia entre ruptura espontánea y ruptura explícita de simetría es que:", o: ["En la espontánea solo el estado rompe la simetría; en la explícita la rompe el propio hamiltoniano", "Son el mismo fenómeno: en ambos casos un campo externo fija el estado elegido", "La espontánea requiere un campo externo h ≠ 0; la explícita no necesita ninguno", "La explícita solo ocurre en 1D; la espontánea solo en sistemas tridimensionales"], a: 0, e: "Espontánea: leyes invariantes bajo G y estado invariante solo bajo un subgrupo H ⊂ G. Explícita: un término de la energía (p. ej. −hφ con h ≠ 0) rompe la simetría de las propias leyes." },
    { q: "Si se rompe espontáneamente una simetría global continua con interacciones de corto alcance, el teorema de Goldstone predice:", o: ["Excitaciones colectivas sin brecha (modos de Goldstone)", "Una brecha de energía en el espectro", "Ausencia total de excitaciones a baja temperatura", "Una transición de primer orden con calor latente"], a: 0, e: "Mover el estado a lo largo del valle de mínimos degenerados no cuesta energía a longitudes de onda largas. Ejemplos: fonones y magnones." },
    { q: "El teorema de Mermin–Wagner–Hohenberg afirma que, con interacciones de corto alcance:", o: ["En d ≤ 2 no se rompe espontáneamente una simetría continua a T > 0", "No hay transiciones de fase en 3D con simetría continua", "El Ising 2D no se ordena a ninguna temperatura finita", "Siempre hay orden de largo alcance a T > 0, sin importar la dimensión d"], a: 0, e: "No hay orden de largo alcance que rompa una simetría continua a T > 0 en d ≤ 2. El Ising 2D (simetría discreta Z₂) sí se ordena; el XY 2D tiene una transición topológica BKT." },
    { q: "En la teoría de Landau, el potencial f(φ) debe escribirse:", o: ["Con la simetría de la fase desordenada, en potencias de φ pequeño", "Con la simetría reducida de la fase ordenada, en potencias de φ grande", "Sin términos pares, solo con potencias impares de φ", "Solo con términos lineales en φ, para cualquier valor"], a: 0, e: "Si el sistema es invariante bajo φ → −φ, solo aparecen potencias pares (salvo el acoplamiento −hφ al campo)." },
    { q: "En Landau con f = f₀ + (a/2)φ² + (b/4)φ⁴, a = a₀(T − T<sub>c</sub>), b > 0, el parámetro de orden bajo T<sub>c</sub> es:", o: ["φ<sub>s</sub> = ±√(a₀(T<sub>c</sub> − T)/b)", "φ<sub>s</sub> = a₀(T<sub>c</sub> − T)/b", "φ<sub>s</sub> = 0 para todo T", "φ<sub>s</sub> = ±[a₀(T<sub>c</sub> − T)/b]<sup>1/4</sup>"], a: 0, e: "De ∂f/∂φ = φ(a + bφ²) = 0 con a < 0. Exponente β = ½ (el exponente ¼ corresponde al punto tricrítico)." },
    { q: "Los exponentes críticos de la teoría de Landau son:", o: ["α = 0 (salto), β = ½, γ = 1, δ = 3", "α = 0 (log), β = ⅛, γ = 7/4, δ = 15", "α = 1, β = 1, γ = 1, δ = 1", "α ≈ 0,11, β ≈ 0,326, γ ≈ 1,237, δ ≈ 4,79"], a: 0, e: "Los de Ising 2D exacto son β = 1/8, γ = 7/4, δ = 15; los de Ising 3D β ≈ 0,326, γ ≈ 1,237." },
    { q: "En Landau, la susceptibilidad justo debajo de T<sub>c</sub> comparada con la de justo arriba (a la misma distancia |T − T<sub>c</sub>|) es:", o: ["La mitad", "El doble", "Exactamente la misma", "Cero"], a: 0, e: "Bajo T<sub>c</sub> la curvatura en el mínimo es −2a en lugar de a: χ₋ = 1/[2a₀(T<sub>c</sub> − T)] frente a χ₊ = 1/[a₀(T − T<sub>c</sub>)]." },
    { q: "En la transición continua de Landau, el calor específico:", o: ["Presenta un salto finito, sin calor latente", "Diverge logarítmicamente", "Es continuo y suave en toda la transición", "Tiene calor latente proporcional a T<sub>c</sub>"], a: 0, e: "El salto es Δc = a₀²T<sub>c</sub>/2b. La entropía es continua (L = 0); lo que salta es su derivada." },
    { q: "El campo medio para el Ising en red cuadrada predice k<sub>B</sub>T<sub>c</sub>/J = 4, y en 1D:", o: ["Predice una transición que en realidad no existe", "Acierta exactamente el valor de T<sub>c</sub> en 1D", "Predice T<sub>c</sub> = 0, que es el resultado correcto", "No da ninguna predicción, porque requiere al menos dos dimensiones"], a: 0, e: "Ignora las correlaciones y predice k<sub>B</sub>T<sub>c</sub> = zJ = 2J. En 1D no hay orden a T > 0; en 2D el valor exacto (Onsager) es ≈ 2,269." },
    { q: "Según el criterio de Ginzburg, la teoría de Landau falla cerca de T<sub>c</sub> cuando:", o: ["La dimensión es d < 4", "La dimensión supera d = 4", "La temperatura es muy alta", "El parámetro de orden es un vector"], a: 0, e: "Las fluctuaciones relativas crecen como |t|<sup>(d−4)/2</sup>. d = 4 es la dimensión crítica superior; por encima los exponentes de campo medio son exactos." },
    { q: "En la teoría de Ginzburg–Landau, la longitud de correlación cerca de T<sub>c</sub> se comporta como:", o: ["ξ ∝ |T − T<sub>c</sub>|<sup>−1/2</sup>: diverge en T<sub>c</sub>", "ξ = constante, independiente de T", "ξ ∝ |T − T<sub>c</sub>|², que se anula en T<sub>c</sub>", "ξ → 0 en T<sub>c</sub>"], a: 0, e: "ξ = √(c/r), con r = a sobre T<sub>c</sub> y r = −2a debajo. Exponente ν = ½ en Landau." },
    { q: "La universalidad de los exponentes críticos (dependen solo de la dimensión y la simetría) se explica con:", o: ["El grupo de renormalización", "El teorema de Bloch para redes periódicas", "La teoría BCS del apareamiento", "La ley de Curie–Weiss"], a: 0, e: "Sistemas muy distintos (fluido en su punto crítico, imán uniaxial) comparten los exponentes de Ising 3D." },
    { q: "En la clasificación moderna, una transición de primer orden se caracteriza por:", o: ["Un salto en alguna primera derivada del potencial termodinámico", "La divergencia de la longitud de correlación", "La ausencia de coexistencia entre las dos fases", "Un parámetro de orden que varía de forma continua"], a: 0, e: "Salta p. ej. la entropía, con calor latente L = T₁Δs si se varía T. En la continua las primeras derivadas son continuas y ξ diverge." },
    { q: "¿Por qué hoy se prefiere decir «transición continua» en lugar de «de segundo orden»?", o: ["Porque la clasificación de Ehrenfest no acomoda las divergencias", "Porque todas las transiciones resultan ser de primer orden", "Porque Ehrenfest se refería solo a transiciones líquido–gas", "Porque no hay ninguna transición en la que salte una segunda derivada"], a: 0, e: "En muchas transiciones continuas las segundas derivadas (p. ej. el calor específico) divergen en vez de saltar." },
    { q: "Un término cúbico −(w/3)φ³ en la expansión de Landau produce:", o: ["Una transición de primer orden", "Una transición continua con β = ½", "Ninguna transición de fase", "Un punto tricrítico obligatorio"], a: 0, e: "La coexistencia ocurre en φ₁ = 2w/3b. Se permite cuando la simetría no prohíbe φ → −φ. Ejemplo: Potts con q = 3 en campo medio." },
    { q: "Con b < 0 en la expansión de Landau, ¿qué término asegura la estabilidad y qué tipo de transición resulta?", o: ["(u/6)φ⁶ con u > 0; primer orden", "Un término lineal −hφ; transición continua", "Un término cúbico; transición continua", "Ninguno; el sistema es siempre inestable"], a: 0, e: "Un término (u/6)φ⁶ con u > 0 estabiliza y la transición es de primer orden. La coexistencia ocurre en a₁ = 3b²/16u. Es el caso del BaTiO₃." },
    { q: "El punto tricrítico en la teoría de Landau ocurre en:", o: ["a = b = 0", "a = 0 con b > 0", "T = 0", "Donde u = 0"], a: 0, e: "Allí la línea de transiciones continuas se convierte en línea de primer orden. Con b = 0 el primer término estabilizador es φ⁶, y φ<sub>s</sub> ∝ (−a)<sup>1/4</sup>: β = ¼." },
    { q: "Un imán por debajo de T<sub>c</sub> al invertir el campo h muestra histéresis. Esto se debe a:", o: ["La metaestabilidad del mínimo local de la fase previa", "Una transición continua en h = 0", "Que el sistema está por encima de T<sub>c</sub>", "Que el parámetro de orden no está definido bajo T<sub>c</sub>"], a: 0, e: "El sistema permanece en el mínimo local hasta ±h<sub>s</sub> o hasta que nuclea la otra fase. En equilibrio φ saltaría en h = 0; la nucleación suele ocurrir antes del límite ideal h<sub>s</sub>." },
    { q: "En la teoría clásica de nucleación, el radio crítico de un núcleo de la nueva fase es:", o: ["R* = 2σ/Δg", "R* = σ/2Δg²", "R* = 3Δg/2σ", "R* = 16πσ³/3Δg²"], a: 0, e: "Δ F(R) = −(4π/3)R³Δg + 4πR²σ tiene un máximo en R* = 2σ/Δg, con barrera ΔF* = 16πσ³/3Δg²." },
    { q: "En una transición continua, en el punto de transición la longitud de correlación:", o: ["Diverge (punto crítico)", "Es típicamente finita", "Es cero", "Salta discontinuamente"], a: 0, e: "En una de primer orden ξ suele permanecer finita y hay coexistencia de fases." },
    { q: "Un mismo imán puede mostrar una transición continua y una de primer orden. ¿Cuándo es cada una?", o: ["Continua al variar T con h = 0; de primer orden al invertir h con T < T<sub>c</sub>", "Continua al invertir h bajo T<sub>c</sub>; de primer orden al enfriar con h = 0 hasta T<sub>c</sub>", "Siempre continua, sea cual sea el camino", "Siempre de primer orden, por la histéresis"], a: 0, e: "Al cruzar h = 0 bajo T<sub>c</sub>, m salta de +m<sub>s</sub> a −m<sub>s</sub>." },
  ],
});
