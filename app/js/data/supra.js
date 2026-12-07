addTopic({
  id: "supra",
  title: "Superconductividad",
  icon: "∅",
  color: "#29abca",
  day: 3,
  source: "superconductividad.pdf (Bernal, Espitia)",
  cards: [
    {
      title: "Historia de la superconductividad",
      body: `
<table class="t">
<tr><th>Año</th><th>Hito</th></tr>
<tr><td>1908</td><td>Kamerlingh Onnes licúa el helio en Leiden</td></tr>
<tr><td>1911</td><td>Onnes: la resistencia del Hg cae a cero a ≈ 4,1 K</td></tr>
<tr><td>1933</td><td>Meissner y Ochsenfeld: expulsión del campo magnético</td></tr>
<tr><td>1935</td><td>F. y H. London: primera teoría electrodinámica</td></tr>
<tr><td>1937–38</td><td>Superfluidez del helio: fluye sin viscosidad</td></tr>
<tr><td>1950</td><td>Teoría de Ginzburg–Landau</td></tr>
<tr><td>1957</td><td>Teoría BCS y vórtices de Abrikosov</td></tr>
<tr><td>1962</td><td>Efecto Josephson</td></tr>
<tr><td>1986</td><td>Bednorz y Müller: superconductores de alta <i class="v">T<sub>c</sub></i></td></tr>
</table>
<p>Hoja de ruta: fenomenología (ρ = 0, Meissner, <i class="v">H<sub>c</sub></i>) → ruptura de simetría (Goldstone, Anderson–Higgs) → London y Pippard → Ginzburg–Landau y κ → tipo I/II, vórtices, Josephson → BCS, Δ y alta <i class="v">T<sub>c</sub></i>.</p>`,
    },
    {
      title: "Resistencia cero",
      body: `
<ul>
<li>Al enfriar un metal, ρ disminuye. En un superconductor <span class="hl">cae abruptamente a cero en <i>T<sub>c</sub></i></span>.</li>
<li>En un metal normal ρ tiende a un <b>valor residual finito</b> (impurezas).</li>
<li>La caída abrupta señala una <b>transición de fase termodinámica</b>.</li>
</ul>
<table class="t">
<tr><th>Material</th><th><i class="v">T<sub>c</sub></i> (K)</th><th>Tipo</th></tr>
<tr><td>Al / Hg / Pb</td><td>1,2 / 4,1 / 7,2</td><td>I</td></tr>
<tr><td>Nb / YBa₂Cu₃O₇</td><td>9,3 / 92</td><td>II</td></tr>
<tr><td>MgB₂</td><td>≈ 39</td><td>II</td></tr>
</table>`,
    },
    {
      title: "Efecto Meissner–Ochsenfeld (1933)",
      viz: "meissner",
      body: `
<ul>
<li><span class="hl">Diamagnetismo perfecto:</span> al enfriar bajo <i class="v">T<sub>c</sub></i> una muestra normal en un campo débil, esta <b>expulsa activamente</b> el flujo.</li>
<li>En el interior de muestras masivas <b>B = 0</b>; el campo solo penetra una capa superficial λ ≈ 500 Å.</li>
<li><span class="hl">Más que un conductor perfecto:</span> ρ = 0 solo implica ∂<b>B</b>/∂<i class="v">t</i> = 0, así que un conductor perfecto <b>atraparía</b> el flujo preexistente.</li>
</ul>
<p>En cgs, <b>B</b> = <b>H</b> + 4π<b>M</b> = 0 ⇒ χ = −1/4π (en SI, χ = −1).</p>`,
    },
    {
      title: "Campo crítico y orden de la transición",
      body: `
<p>La reversibilidad del efecto Meissner implica un <span class="hl">campo crítico termodinámico <i>H<sub>c</sub></i></span> que destruye la superconductividad cuando la presión magnética iguala la energía de condensación (<i class="v">H<sub>c</sub></i>²/8π = <i class="v">f<sub>n</sub></i> − <i class="v">f<sub>s</sub></i>).</p>
<div class="eq"><i>H<sub>c</sub></i>(<i>T</i>) ≈ <i>H<sub>c</sub></i>(0)[1 − (<i>T</i>/<i>T<sub>c</sub></i>)²]</div>
<div class="note"><b>Campo nulo (<i>H</i> = 0):</b> transición de <b>segundo orden</b> (continua, sin calor latente).</div>
<div class="note y"><b>Con campo (<i>H</i> > 0):</b> transición de <b>primer orden</b> (cambio discontinuo y calor latente).</div>`,
    },
    {
      title: "¿Qué es realmente la superconductividad?",
      viz: "mexicanHat",
      body: `
<p>Una <span class="hl">transición de fase</span> donde los electrones se emparejan, se condensan en un estado cuántico macroscópico, se rompe la simetría de fase y <span class="hl">el fotón adquiere masa efectiva</span>.</p>
<ol>
<li><b>Emparejamiento:</b> electrones (fermiones) forman pares ligados.</li>
<li><b>Bosones:</b> cada par tiene espín total entero (0).</li>
<li><b>Condensación:</b> ocupan un mismo estado coherente ψ = |ψ|e<sup><i>i</i>θ</sup>.</li>
<li><b>Ruptura de simetría:</b> el condensado elige una fase global θ.</li>
<li><b>Fotón masivo:</b> el campo magnético decae: efecto Meissner.</li>
</ol>
<div class="note">Precisiones: en BCS el emparejamiento y la condensación ocurren juntos en <i class="v">T<sub>c</sub></i>; los pares de Cooper son bosones solo aproximadamente; la «ruptura de simetría gauge» se entiende con el mecanismo de Anderson–Higgs y la masa del fotón solo existe dentro del material.</div>
<p><b>Ruptura de U(1):</b> rotar ψ → ψe<sup><i>i</i>α</sup> no cambia la energía libre. Sobre <i class="v">T<sub>c</sub></i> el mínimo único es ψ = 0; bajo <i class="v">T<sub>c</sub></i> (α &lt; 0) hay un círculo de mínimos («sombrero mexicano») y el condensado se asienta en una fase θ concreta: ψ(<b>r</b>) = |ψ₀|e<sup><i>i</i>θ</sup>.</p>`,
    },
    {
      title: "Goldstone, el enigma y Anderson–Higgs",
      body: `
<p><b>Teorema de Goldstone</b> (citado por Anderson, 1963): si se rompe espontáneamente una simetría continua, aparece una <b>excitación colectiva sin masa</b>.</p>
<table class="t">
<tr><th>Sistema</th><th>Simetría rota</th><th>Modo sin masa</th></tr>
<tr><td>Cristal</td><td>traslación y rotación</td><td>fonones</td></tr>
<tr><td>Ferromagneto</td><td>rotación de espín</td><td>magnones</td></tr>
<tr><td>He superfluido</td><td>fase (condensado neutro)</td><td>sonido longitudinal</td></tr>
</table>
<div class="note r"><b>El enigma:</b> en un superconductor los fermiones tienen brecha Δ y <b>no existe ningún bosón sin masa</b>. ¿Falló Goldstone? No: <b>faltaba la carga eléctrica</b>.</div>
<p><span class="hl">Anderson (1963):</span> al inicio hay dos modos sin masa, el bosón de Goldstone (oscilación de θ) y el fotón. Como los pares tienen carga 2<i class="v">e</i>, las ondas de fase arrastran carga y se acoplan al campo EM. El fotón <b>absorbe</b> el modo de Goldstone, gana una tercera polarización (longitudinal) y se vuelve un bosón masivo (análogo al plasmón ω<sub>p</sub>). La invariancia gauge y la conservación de carga siguen intactas.</p>
<div class="eq">∇²<b>A</b>′ = <b>A</b>′/λ² ⇒ <i>m</i><sub>γ</sub> = ħ/λ<i>c</i></div>
<p>Un fotón con masa tiene <b>alcance finito λ</b>: eso es el efecto Meissner. En plomo (λ ≈ 39 nm), <i class="v">m</i><sub>γ</sub><i class="v">c</i>² ≈ 5 eV; fuera del material el fotón sigue sin masa.</p>`,
    },
    {
      title: "Ecuaciones de London (1935)",
      viz: "london",
      body: `
<p>F. y H. London describieron la conductividad perfecta y Meissner con la densidad de electrones superconductores <i class="v">n<sub>s</sub></i> (crece al bajar <i class="v">T</i> hacia <i class="v">n</i>):</p>
<div class="eq">1.ª: <b>E</b> = ∂(Λ<b>J</b><sub>s</sub>)/∂<i>t</i> &nbsp;(el campo <b>acelera</b> libremente, sin ley de Ohm)</div>
<div class="eq">2.ª: <b>h</b> = −<i>c</i>∇×(Λ<b>J</b><sub>s</sub>),&nbsp;&nbsp; Λ = 4πλ²/<i>c</i>² = <i>m</i>/<i>n<sub>s</sub>e</i>²</div>
<p>Con Ampère ∇×<b>h</b> = (4π/<i class="v">c</i>)<b>J</b> (régimen cuasiestático, ω ≪ Δ/ħ) y ∇·<b>h</b> = 0:</p>
<div class="eq">∇²<b>h</b> = <b>h</b>/λ² ⇒ <i>h</i>(<i>x</i>) = <i>h</i>₀e<sup>−<i>x</i>/λ</sup>,&nbsp;&nbsp; λ(<i>T</i>) ≈ λ(0)[1 − (<i>T</i>/<i>T<sub>c</sub></i>)⁴]<sup>−1/2</sup></div>
<p><b>Forma compacta</b> (gauge de London ∇·<b>A</b> = 0): <span class="hl"><b>J</b><sub>s</sub> = −(<i>n<sub>s</sub>e</i>²/<i>mc</i>)<b>A</b> = −<b>A</b>/Λ<i>c</i></span>; su derivada temporal da la 1.ª ecuación y su rotacional la 2.ª.</p>`,
    },
    {
      title: "Rigidez cuántica y coherencia de Pippard",
      body: `
<ul>
<li><b>Falla de la analogía del conductor perfecto</b> (ℓ = ∞): la respuesta de un gas de electrones libres es <b>no local</b> (promedia <b>E</b> en un radio ∼ℓ); con campos no uniformes la conductividad efectiva sigue finita (límite anómalo del efecto pelicular).</li>
<li><b>Motivación cuántica de Fritz London:</b> el momento canónico es <b>p</b> = <i class="v">m</i><b>v</b> + <i class="v">e</i><b>A</b>/<i class="v">c</i>. Sin campo ⟨<b>p</b>⟩ = 0 (Bloch). Si la función de onda es <span class="hl">«rígida»</span> y conserva ⟨<b>p</b>⟩ = 0 con campo: ⟨<b>v</b><sub>s</sub>⟩ = −<i class="v">e</i><b>A</b>/<i class="v">mc</i>.</li>
</ul>
<div class="eq">λ<sub>L</sub>(0) = (<i>mc</i>²/4π<i>ne</i>²)<sup>1/2</sup>,&nbsp;&nbsp; ξ₀ = <i>a</i> ħ<i>v<sub>F</sub></i>/<i>k<sub>B</sub>T<sub>c</sub></i></div>
<p>Experimentalmente siempre λ > λ<sub>L</sub>(0). Eso llevó a <b>Pippard (1953)</b> a introducir la <b>longitud de coherencia</b> ξ₀: la respuesta superconductora también es no local, a escala ξ₀.</p>`,
    },
    {
      title: "Ginzburg–Landau (1950)",
      body: `
<p>Propuesta <b>7 años antes de BCS</b>, dentro de la teoría de Landau de transiciones de segundo orden. Introduce una <span class="hl">pseudofunción de onda compleja ψ(<b>r</b>)</span> como parámetro de orden, con <i class="v">n<sub>s</sub></i> = |ψ|².</p>
<div class="eq"><i>f<sub>s</sub></i> = <i>f<sub>n</sub></i> + α|ψ|² + (β/2)|ψ|⁴ + (1/2<i>m</i>*)|(ħ∇/<i>i</i> − <i>e</i>*<b>A</b>/<i>c</i>)ψ|² + <i>h</i>²/8π</div>
<p>α(<i class="v">T</i>) ≈ α′(<i class="v">T</i> − <i class="v">T<sub>c</sub></i>), β > 0. El signo de α decide la fase. Bajo <i class="v">T<sub>c</sub></i>: |ψ<sub>∞</sub>|² = −α/β ∝ (<i class="v">T<sub>c</sub></i> − <i class="v">T</i>): condensación continua en campo cero.</p>
<p>Minimizando respecto a ψ* y <b>A</b> se obtiene una ecuación de Schrödinger no lineal y la supercorriente cuántica. Dos alcances nuevos frente a London: efectos <b>no lineales</b> de campos fuertes que reducen <i class="v">n<sub>s</sub></i>, y <b>variación espacial</b> de <i class="v">n<sub>s</sub></i> (interfaz S–N del estado intermedio).</p>
<div class="eq">ξ(<i>T</i>) = ħ/√(2<i>m</i>*|α(<i>T</i>)|),&nbsp;&nbsp; κ = λ(<i>T</i>)/ξ(<i>T</i>)</div>
<div class="note g"><b>Gor'kov (1959):</b> ignorada al inicio en Occidente por parecer fenomenológica, hasta que Gor'kov la dedujo rigurosamente de BCS cerca de <i class="v">T<sub>c</sub></i>, con ψ ∝ Δ (función de onda del centro de masa de los pares), <b><i>e</i>* = 2<i>e</i></b>, <b><i>m</i>* = 2<i>m</i></b>.</div>`,
    },
    {
      title: "Tipo I y tipo II (Abrikosov, 1957)",
      viz: "mhCurve",
      body: `
<table class="t">
<tr><th>Tipo I: κ &lt; 1/√2</th><th>Tipo II: κ > 1/√2</th></tr>
<tr><td>Energía superficial S–N <b>positiva</b> (ξ > λ)</td><td>Energía superficial S–N <b>negativa</b> (ξ &lt; λ)</td></tr>
<tr><td>Meissner completo hasta <i class="v">H<sub>c</sub></i>; luego destrucción abrupta (o estado intermedio macroscópico por geometría)</td><td>Meissner hasta <i class="v">H</i><sub>c1</sub>; entre <i class="v">H</i><sub>c1</sub> y <i class="v">H</i><sub>c2</sub> = √2 κ<i class="v">H<sub>c</sub></i>, <b>estado mixto</b> con vórtices</td></tr>
<tr><td>Al (κ ≈ 0,03), Sn, Pb (0,48)</td><td>Nb (1,3), Nb₃Ge (30), YBCO, MgB₂</td></tr>
</table>
<p><b>Estado mixto: vórtices de Abrikosov.</b></p>
<ul>
<li><b>Núcleo normal:</b> el flujo penetra en tubos de radio ∼ξ donde ψ = 0, rodeados de supercorrientes.</li>
<li><b>Red triangular:</b> los vórtices se repelen y forman una red hexagonal/triangular de energía mínima.</li>
<li><b>Movimiento y anclaje:</b> una corriente ejerce una fuerza de Lorentz <b>J</b>×Φ₀/<i class="v">c</i> que los mueve e induce voltaje resistivo, salvo que defectos los <b>anclen</b> (<i>pinning</i>).</li>
<li><b>Cuantización del fluxoide:</b> la unicidad de la fase de ψ cuantiza el fluxoide en múltiplos de Φ₀ (prueba directa de la carga 2<i class="v">e</i>):</li>
</ul>
<div class="eq">Φ₀ = <i>hc</i>/2<i>e</i> ≈ 2,07×10⁻⁷ G·cm² = 2,07×10⁻¹⁵ Wb</div>`,
    },
    {
      title: "Uniones Josephson",
      viz: "josephson",
      body: `
<p>La característica universal de todo superconductor es la <span class="hl">coherencia de fase macroscópica</span> de ψ(<b>r</b>) (con Δ<i class="v">N</i>Δφ ≥ 1).</p>
<ul>
<li><b>Efecto Josephson DC (1962):</b> pares de Cooper tunelean a través de una barrera aislante delgada <b>incluso a voltaje cero</b>.</li>
<li><b>Efecto Josephson AC:</b> un voltaje constante <i class="v">V</i> hace oscilar la supercorriente con frecuencia proporcional a <i class="v">V</i>.</li>
<li><b>Aplicaciones:</b> magnetómetros y voltímetros ultrasensibles (<b>SQUIDs</b>) y la <b>definición oficial del voltio</b> mediante la frecuencia AC.</li>
</ul>
<div class="eq"><i>J</i> = <i>J<sub>c</sub></i> sen(φ₁ − φ₂),&nbsp;&nbsp; ω = 2<i>eV</i>/ħ</div>`,
    },
    {
      title: "Teoría BCS (1957): la red vibra",
      body: `
<p>Un electrón atrae a los iones positivos de la red. Como los iones son pesados y lentos, persiste una <b>estela positiva retardada</b> que atrae a un segundo electrón, venciendo la repulsión de Coulomb apantallada a energías &lt; ħω<sub>D</sub>.</p>
<div class="note y"><b>Efecto isotópico:</b> <i class="v">T<sub>c</sub></i> ∝ <i class="v">M</i><sup>−1/2</sup> confirma que los <b>fonones</b> median la atracción en superconductores convencionales.</div>
<ul>
<li><span class="hl">Inestabilidad de Cooper (1956):</span> sobre un mar de Fermi lleno, <b>cualquier</b> atracción débil produce un par ligado.</li>
<li><b>Pares convencionales:</b> momento y espín opuestos (<b>k</b>↑, −<b>k</b>↓), momento total 0, singlete (<i class="v">S</i> = 0), carga −2<i class="v">e</i> y extensión ∼ξ₀ (miles de millones de pares solapados).</li>
</ul>
<div class="eq"><i>H</i> = Σε<sub><b>k</b></sub><i>c</i>†<sub><b>k</b>σ</sub><i>c</i><sub><b>k</b>σ</sub> − <i>V</i>Σ<i>c</i>†<sub><b>k</b>′↑</sub><i>c</i>†<sub>−<b>k</b>′↓</sub><i>c</i><sub>−<b>k</b>↓</sub><i>c</i><sub><b>k</b>↑</sub></div>
<div class="eq">|Ψ<sub>BCS</sub>⟩ = Π<sub><b>k</b></sub>(<i>u</i><sub><b>k</b></sub> + <i>v</i><sub><b>k</b></sub><i>c</i>†<sub><b>k</b>↑</sub><i>c</i>†<sub>−<b>k</b>↓</sub>)|0⟩,&nbsp; |<i>u</i>|² + |<i>v</i>|² = 1</div>
<div class="eq"><i>E<sub>b</sub></i> ≈ 2ħω<sub>D</sub>e<sup>−2/<i>N</i>(0)<i>V</i></sup>,&nbsp;&nbsp; <i>k<sub>B</sub>T<sub>c</sub></i> ≈ 1,13 ħω<sub>D</sub>e<sup>−1/<i>N</i>(0)<i>V</i></sup></div>`,
    },
    {
      title: "Brecha Δ y verificación experimental",
      viz: "bcsGap",
      body: `
<p>Entre el estado base coherente y las excitaciones de cuasipartículas (<b>bogoliubones</b>) se abre una brecha Δ(<i class="v">T</i>):</p>
<div class="eq"><i>E</i><sub><b>k</b></sub> = √(ξ<sub><b>k</b></sub>² + |Δ|²),&nbsp;&nbsp; <i>E<sub>g</sub></i>(0) = 2Δ(0) = 3,528 <i>k<sub>B</sub>T<sub>c</sub></i></div>
<ul>
<li><b>Romper un par de Cooper</b> crea dos cuasipartículas y cuesta al menos <i class="v">E<sub>g</sub></i> = 2Δ(<i class="v">T</i>).</li>
<li><b>Calor específico</b> (Corak et al.): decae exponencialmente a <i class="v">T</i> ≪ <i class="v">T<sub>c</sub></i>, <i class="v">C<sub>es</sub></i> ≈ γ<i class="v">T<sub>c</sub></i>a e<sup>−<i>bT<sub>c</sub></i>/<i>T</i></sup> (<i class="v">b</i> ≈ 1,5), frente al metal normal <i class="v">C<sub>en</sub></i> = γ<i class="v">T</i>.</li>
</ul>
<div class="note g"><b>Glover y Tinkham</b> (infrarrojo lejano / microondas): el borde de absorción en ħω<sub>g</sub> = <i class="v">E<sub>g</sub></i> = 2Δ concordó cuantitativamente con BCS: su verificación más decisiva.</div>`,
    },
    {
      title: "Alta T_c, MgB₂ y resumen",
      body: `
<ul>
<li><b>Revolución de 1986 (Bednorz y Müller):</b> óxidos de cobre laminados (cupratos) con <i class="v">T<sub>c</sub></i> ∼ 100 K. No requieren helio líquido: se enfrían con <b>nitrógeno líquido (77 K)</b>.</li>
<li><b>Mecanismo abierto:</b> está confirmado el apareamiento de 2 electrones (carga 2<i class="v">e</i>), pero el mecanismo fonónico simple de BCS no explica sus altas <i class="v">T<sub>c</sub></i>.</li>
<li><b>Simetría:</b> los clásicos son <b>onda s</b> (brecha isótropa, sin nodos: Δ(<b>k</b>) = Δ₀); en cupratos (YBCO) la evidencia favorece <b>onda d</b>, Δ(<b>k</b>) = Δ₀cos 2φ, con <b>nodos</b> en <i class="v">k<sub>x</sub></i> = ±<i class="v">k<sub>y</sub></i> y cambio de signo.</li>
</ul>
<p><b>MgB₂</b>: tipo II, <i class="v">T<sub>c</sub></i> ≈ 39 K (muy alta para un superconductor fonónico), descubierto en <b>2001</b> por Nagamatsu, Nakagawa, Muranaka, Zenitani y Akimitsu (Japón). Tiene <b>dos brechas</b> (≈ 7 y 2 meV) asociadas a las bandas σ y π. El compuesto se conocía desde los años 50. Usos: imanes de MRI sin baño de helio, cables de alta corriente (CERN), limitadores de corriente, motores y generadores.</p>
<table class="t">
<tr><th>Marco</th><th>Objeto central</th><th>Qué explica</th></tr>
<tr><td>London (1935), clásica</td><td><b>J</b><sub>s</sub> = −<b>A</b>/Λ<i class="v">c</i></td><td>ρ = 0, Meissner, λ</td></tr>
<tr><td>Ginzburg–Landau (1950), semicuántica</td><td>ψ(<b>r</b>), κ = λ/ξ</td><td>transición, estado intermedio, tipo I/II, vórtices</td></tr>
<tr><td>Anderson–Higgs (1963), simetría</td><td>θ absorbida por <b>A</b></td><td>desaparición de Goldstone, fotón masivo</td></tr>
<tr><td>BCS (1957), microscópica</td><td>pares de Cooper, Δ</td><td>electrón–fonón, isótopo, 2Δ, <i class="v">T<sub>c</sub></i></td></tr>
</table>`,
    },
  ],
  formulas: [
    ["Campo crítico", "<i>H<sub>c</sub></i>(<i>T</i>) ≈ <i>H<sub>c</sub></i>(0)[1 − (<i>T</i>/<i>T<sub>c</sub></i>)²]"],
    ["London", "<b>J</b><sub>s</sub> = −(<i>n<sub>s</sub>e</i>²/<i>mc</i>)<b>A</b>, &nbsp;Λ = <i>m</i>/<i>n<sub>s</sub>e</i>²"],
    ["Penetración", "<i>h</i>(<i>x</i>) = <i>h</i>₀e<sup>−<i>x</i>/λ</sup>, &nbsp;λ<sub>L</sub> = (<i>mc</i>²/4π<i>ne</i>²)<sup>1/2</sup>"],
    ["λ(T)", "λ(<i>T</i>) ≈ λ(0)[1 − (<i>T</i>/<i>T<sub>c</sub></i>)⁴]<sup>−1/2</sup>"],
    ["Pippard", "ξ₀ = <i>a</i>ħ<i>v<sub>F</sub></i>/<i>k<sub>B</sub>T<sub>c</sub></i>"],
    ["GL", "ξ = ħ/√(2<i>m</i>*|α|), &nbsp;κ = λ/ξ, &nbsp;|ψ|² = −α/β"],
    ["Tipo I / II", "κ &lt; 1/√2 / κ > 1/√2; &nbsp;<i>H</i><sub>c2</sub> = √2κ<i>H<sub>c</sub></i>"],
    ["Cuanto de flujo", "Φ₀ = <i>hc</i>/2<i>e</i> = 2,07×10⁻¹⁵ Wb"],
    ["Josephson", "<i>J</i> = <i>J<sub>c</sub></i> sen Δφ, &nbsp;ω = 2<i>eV</i>/ħ"],
    ["BCS", "<i>k<sub>B</sub>T<sub>c</sub></i> = 1,13ħω<sub>D</sub>e<sup>−1/<i>N</i>(0)<i>V</i></sup>, &nbsp;2Δ(0) = 3,528<i>k<sub>B</sub>T<sub>c</sub></i>"],
    ["Cuasipartículas", "<i>E<sub>k</sub></i> = √(ξ<sub><i>k</i></sub>² + Δ²)"],
    ["Isótopo", "<i>T<sub>c</sub></i> ∝ <i>M</i><sup>−1/2</sup>"],
    ["Fotón masivo", "<i>m</i><sub>γ</sub> = ħ/λ<i>c</i>"],
  ],
  questions: [
    { q: "¿En qué año y con qué material observó Kamerlingh Onnes la superconductividad por primera vez?", o: ["1911, mercurio a ≈ 4,1 K", "1908, helio a 4,2 K", "1933, plomo a ≈ 7,2 K", "1986, YBCO a ≈ 92 K"], a: 0, e: "En 1908 licuó el helio, lo que permitió en 1911 ver la caída a cero de la resistencia del Hg." },
    { q: "¿Qué distingue a un superconductor de un simple conductor perfecto (ρ = 0)?", o: ["El efecto Meissner: expulsa el flujo al enfriarse en campo", "Que su resistencia es exactamente cero", "Que su resistencia residual es finita a baja temperatura", "Que no tiene electrones de conducción libres"], a: 0, e: "Un conductor perfecto solo cumple ∂B/∂t = 0 y atraparía el flujo. El estado Meissner (B = 0) no depende de la historia: es un estado termodinámico." },
    { q: "La dependencia empírica del campo crítico termodinámico con la temperatura es:", o: ["H<sub>c</sub>(T) ≈ H<sub>c</sub>(0)[1 − (T/T<sub>c</sub>)²]", "H<sub>c</sub>(T) = H<sub>c</sub>(0)(1 − T/T<sub>c</sub>)", "H<sub>c</sub>(T) = H<sub>c</sub>(0)e<sup>−T/T<sub>c</sub></sup>", "H<sub>c</sub> no depende de T por debajo de T<sub>c</sub>"], a: 0, e: "Ley parabólica. El campo destruye la superconductividad cuando la presión magnética iguala la energía de condensación." },
    { q: "La transición superconductora en campo nulo y con campo aplicado es, respectivamente:", o: ["Continua y de primer orden", "De primer orden en ambos casos", "Continua en ambos casos", "De primer orden y continua"], a: 0, e: "En campo nulo es de segundo orden (continua). Con H > 0, al cruzar la curva H<sub>c</sub>(T) hay un cambio discontinuo con calor latente." },
    { q: "En el efecto Meissner, ¿hasta qué profundidad penetra el campo en una muestra masiva?", o: ["Una capa superficial de espesor λ", "Todo el volumen de la muestra", "Nada, ni en la superficie", "Una distancia igual a ξ siempre"], a: 0, e: "λ es la longitud de penetración, típicamente ≈ 500 Å. Dentro decae como e<sup>−x/λ</sup>; en el interior B = 0." },
    { q: "Según la teoría de London, el campo dentro de un superconductor satisface:", o: ["∇²h = h/λ²", "∇²h = 0", "∇×h = 0", "h = constante"], a: 0, e: "De ahí h(x) = h₀e<sup>−x/λ</sup>. Se obtiene combinando la 2.ª ecuación de London con la ley de Ampère y ∇·h = 0." },
    { q: "La primera ecuación de London, E = ∂(ΛJ<sub>s</sub>)/∂t, expresa que:", o: ["El campo E acelera libremente los electrones superconductores", "La corriente es proporcional al campo eléctrico, como en la ley de Ohm", "El campo magnético es nulo en todo el interior", "La densidad de pares es constante y no depende de T"], a: 0, e: "No hay ley de Ohm: describe la conductividad perfecta. La segunda ecuación describe el apantallamiento magnético (Meissner)." },
    { q: "Al acercarse a T<sub>c</sub>, la longitud de penetración λ(T):", o: ["Diverge", "Se anula", "No cambia", "Disminuye linealmente"], a: 0, e: "λ(T) ≈ λ(0)[1 − (T/T<sub>c</sub>)⁴]<sup>−1/2</sup>. Λ = m/n<sub>s</sub>e² y n<sub>s</sub> → 0 en T<sub>c</sub>, así que el campo penetra cada vez más." },
    { q: "La forma compacta de las ecuaciones de London (gauge de London) es:", o: ["J<sub>s</sub> = −(n<sub>s</sub>e²/mc)A", "J<sub>s</sub> = σE", "J<sub>s</sub> = n<sub>s</sub>eA", "J<sub>s</sub> = −∇×A"], a: 0, e: "Su derivada temporal da la 1.ª ecuación y su rotacional la 2.ª. Viene de la «rigidez» de la función de onda: ⟨p⟩ = 0." },
    { q: "¿Por qué Pippard introdujo la longitud de coherencia ξ₀ en 1953?", o: ["Porque se medía λ > λ<sub>L</sub>(0), señal de respuesta no local", "Para explicar el efecto isotópico observado en el mercurio en 1950", "Para describir la estructura de los vórtices", "Porque λ resultaba negativo en metales impuros"], a: 0, e: "Siempre se medía λ > λ<sub>L</sub>(0): la respuesta superconductora es no local a escala ξ₀ = aħv<sub>F</sub>/k<sub>B</sub>T<sub>c</sub>." },
    { q: "En la teoría de Ginzburg–Landau, el parámetro de orden es:", o: ["Una función de onda compleja ψ(r)", "La magnetización local M(r) del material", "La resistencia eléctrica, nula en la fase ordenada", "La brecha medida en eV, siempre real y positiva"], a: 0, e: "Es una pseudofunción de onda con n<sub>s</sub> = |ψ|². Gor'kov (1959) mostró que ψ ∝ Δ, la función de onda del centro de masa de los pares." },
    { q: "Gor'kov demostró que la teoría GL se deduce de BCS cerca de T<sub>c</sub>, con los parámetros:", o: ["e* = 2e y m* = 2m", "e* = e y m* = m", "e* = e/2 y m* = m/2", "e* = 2e y m* = m"], a: 0, e: "Los portadores son pares de Cooper." },
    { q: "Los superconductores de tipo I y tipo II se distinguen por el parámetro κ = λ/ξ:", o: ["Tipo I si κ < 1/√2; tipo II si κ > 1/√2", "Tipo I si κ = 1; tipo II en cualquier otro caso", "Tipo I si κ > 1/√2", "No dependen de κ, sino solo de T<sub>c</sub>"], a: 0, e: "En el tipo I la energía superficial S–N es positiva; en el tipo II es negativa. Con energía superficial negativa conviene crear interfaces: el campo entra en forma de vórtices." },
    { q: "Un superconductor tipo II entre H<sub>c1</sub> y H<sub>c2</sub> está en:", o: ["El estado mixto, con vórtices de Abrikosov", "El estado Meissner completo, con B = 0 dentro", "El estado normal", "El estado intermedio macroscópico del tipo I"], a: 0, e: "Cada vórtice lleva un cuanto de flujo. Por debajo de H<sub>c1</sub> hay Meissner completo; por encima de H<sub>c2</sub> = √2κH<sub>c</sub>, estado normal." },
    { q: "¿Cuál de estos es un superconductor de tipo I?", o: ["Plomo (κ ≈ 0,48)", "Niobio puro (κ ≈ 1,3)", "Nb₃Ge (κ ≈ 30)", "YBCO (κ ≈ 100)"], a: 0, e: "Al (κ ≈ 0,03), Sn y Pb son tipo I." },
    { q: "El núcleo de un vórtice de Abrikosov es:", o: ["Una región normal de radio ∼ξ donde ψ = 0", "Una región de máxima densidad de pares de Cooper", "Un dominio ferromagnético de radio ∼λ", "Una impureza aislante que ancla el flujo"], a: 0, e: "El núcleo está rodeado de supercorrientes. El flujo penetra en tubos; los vórtices se repelen y forman una red triangular." },
    { q: "En el estado mixto, si los vórtices se mueven por la fuerza de Lorentz J × Φ₀/c:", o: ["Aparece un voltaje y se disipa energía", "La corriente aumenta sin límite y sin disipación", "El material pasa a comportarse como tipo I", "La temperatura crítica sube"], a: 0, e: "Por eso se buscan defectos que anclen los vórtices (pinning). El anclaje es clave para transportar corriente en imanes superconductores." },
    { q: "El cuanto de flujo magnético en un superconductor es Φ₀ = hc/2e. El factor 2e es la prueba de que:", o: ["Los portadores son pares de electrones", "El electrón tiene carga 2e en el superconductor", "Hay dos bandas de conducción en el metal", "El fotón tiene masa"], a: 0, e: "Los portadores de la supercorriente son pares de Cooper. Φ₀ ≈ 2,07×10⁻⁷ G·cm² = 2,07×10⁻¹⁵ Wb." },
    { q: "En el efecto Josephson DC, a voltaje cero a través de una unión:", o: ["Fluye una supercorriente J<sub>c</sub> sen Δφ", "No fluye ninguna corriente por la barrera", "La corriente oscila con ω = 2eV/ħ", "Solo tunelean electrones individuales"], a: 0, e: "J = J<sub>c</sub> sen(φ₁ − φ₂). Es consecuencia de la coherencia de fase macroscópica. Con V ≠ 0 aparece el efecto AC." },
    { q: "En el efecto Josephson AC, un voltaje constante V produce una supercorriente que oscila con frecuencia:", o: ["ω = 2eV/ħ", "ω = eV/ħ", "ω = eV/2ħ", "ω = 0 (corriente constante)"], a: 0, e: "La diferencia de fase rota a dΔφ/dt = 2eV/ħ. Se usa para definir el voltio patrón." },
    { q: "¿Qué confirma el efecto isotópico T<sub>c</sub> ∝ M<sup>−1/2</sup>?", o: ["Que los fonones median la atracción entre electrones", "Que el mecanismo es magnético", "Que los pares de Cooper tienen espín total 1", "Que los cupratos tienen brecha de onda d"], a: 0, e: "Vale para los superconductores convencionales. Las frecuencias de la red escalan como M<sup>−1/2</sup>, igual que ħω<sub>D</sub> en la fórmula BCS." },
    { q: "La inestabilidad de Cooper (1956) dice que:", o: ["Sobre el mar de Fermi, cualquier atracción débil liga dos electrones", "Solo una atracción fuerte, por encima de un umbral, puede ligar dos electrones", "Los electrones libres son siempre estables frente a cualquier atracción", "Los pares tienen momento total grande, del orden de 2k<sub>F</sub>"], a: 0, e: "La presencia del mar de Fermi lleno (densidad de estados finita en E<sub>F</sub>) hace que no haya umbral: se forma un estado ligado." },
    { q: "Un par de Cooper convencional tiene:", o: ["Momentos y espines opuestos (k↑, −k↓)", "Espín total 1 y momento total 2k", "Carga +2e y momento total no nulo", "Un tamaño menor que la constante de red del cristal"], a: 0, e: "Momento total 0, S = 0 y extensión ∼ξ₀. Su tamaño es enorme frente a la separación media: miles de millones de pares se solapan." },
    { q: "En BCS, ¿cuánta energía cuesta como mínimo romper un par de Cooper a T = 0?", o: ["2Δ(0) = 3,528 k<sub>B</sub>T<sub>c</sub>", "Δ(0)/2 = 0,882 k<sub>B</sub>T<sub>c</sub>", "k<sub>B</sub>T<sub>c</sub>, la energía térmica", "ħω<sub>D</sub>, la energía de Debye"], a: 0, e: "Se crean dos cuasipartículas (bogoliubones), cada una con energía mínima Δ: E<sub>k</sub> = √(ξ<sub>k</sub>² + Δ²)." },
    { q: "La fórmula BCS para la temperatura crítica es:", o: ["k<sub>B</sub>T<sub>c</sub> ≈ 1,13 ħω<sub>D</sub> e<sup>−1/N(0)V</sup>", "k<sub>B</sub>T<sub>c</sub> ≈ 1,13 ħω<sub>D</sub> [1 − e<sup>−N(0)V</sup>]", "k<sub>B</sub>T<sub>c</sub> = 3,528 Δ(0)", "k<sub>B</sub>T<sub>c</sub> = E<sub>F</sub>"], a: 0, e: "Dependencia no analítica en el acoplamiento: no se obtiene por teoría de perturbaciones." },
    { q: "A T ≪ T<sub>c</sub>, el calor específico electrónico de un superconductor:", o: ["Decae exponencialmente", "Es lineal en T, como en el metal normal", "Es constante", "Diverge"], a: 0, e: "C<sub>es</sub> ∝ e<sup>−bT<sub>c</sub>/T</sup>, por la brecha. Medido por Corak et al.; en el metal normal C<sub>en</sub> = γT." },
    { q: "La verificación más decisiva de BCS según la exposición fue:", o: ["La absorción infrarroja de Glover y Tinkham", "La observación del efecto Meissner en estaño y plomo", "La resistencia cero del mercurio", "La difracción de neutrones"], a: 0, e: "Midieron la absorción en el infrarrojo lejano/microondas, con borde en ħω = 2Δ, que concordó cuantitativamente con la brecha predicha." },
    { q: "Según el teorema de Goldstone, la ruptura de la simetría de fase debería dar un modo sin masa. ¿Por qué no se observa en un superconductor?", o: ["Porque los pares tienen carga y el fotón absorbe el modo", "Porque la simetría de fase no llega a romperse", "Porque los electrones no tienen una fase definida", "Porque el modo existe pero no se acopla a ninguna sonda experimental"], a: 0, e: "El fotón absorbe el modo de Goldstone y se vuelve masivo (Anderson–Higgs). En un condensado neutro (He superfluido) sí aparece el modo sin masa (sonido)." },
    { q: "En el mecanismo de Anderson–Higgs aplicado a superconductores, el alcance finito del fotón dentro del material es:", o: ["La longitud de penetración λ", "La longitud de coherencia ξ", "La constante de red", "Infinito, como en el vacío"], a: 0, e: "m<sub>γ</sub> = ħ/λc: eso es el efecto Meissner. En plomo (λ ≈ 39 nm) la masa efectiva es m<sub>γ</sub>c² ≈ 5 eV. Fuera del material el fotón sigue sin masa." },
    { q: "Los modos de Goldstone de un cristal, un ferromagneto y el helio superfluido son, respectivamente:", o: ["Fonones, magnones y sonido superfluido", "Magnones, fonones y plasmones", "Plasmones, fonones y magnones", "Fotones, magnones y vórtices"], a: 0, e: "El sonido superfluido es un modo longitudinal (fonón superfluido). Cada uno corresponde a la simetría continua rota: traslación, rotación de espín y fase." },
    { q: "¿Qué ventaja práctica trajeron los cupratos de alta T<sub>c</sub> (1986)?", o: ["Se pueden enfriar con nitrógeno líquido (77 K)", "Son superconductores a temperatura ambiente", "Son tipo I y muy fáciles de fabricar en cables", "Su mecanismo lo explica BCS por completo"], a: 0, e: "Con T<sub>c</sub> ∼ 100 K basta el nitrógeno líquido en vez del helio. Su mecanismo sigue abierto: el emparejamiento es de 2e, pero el mecanismo fonónico simple no explica sus T<sub>c</sub>." },
    { q: "La simetría de la brecha en los cupratos como el YBCO es predominantemente:", o: ["Onda d, con nodos y cambio de signo", "Onda s isótropa, sin nodos", "Onda p de espín triplete, como el helio-3", "No tienen brecha en ninguna dirección"], a: 0, e: "Δ(k) = Δ₀cos 2φ, con nodos en k<sub>x</sub> = ±k<sub>y</sub>. Los superconductores convencionales son onda s." },
    { q: "El MgB₂ (descubierto superconductor en 2001) destaca porque:", o: ["Es fonónico, con T<sub>c</sub> ≈ 39 K y dos brechas", "Es un cuprato de onda d con nodos", "Es de tipo I, como el plomo", "Tiene T<sub>c</sub> de 92 K, como el YBCO"], a: 0, e: "Las dos brechas (≈ 7 y 2 meV) vienen de las bandas σ y π. Es tipo II y se usa en imanes de MRI sin baño de helio y cables de alta corriente." },
    { q: "¿Qué marco teórico explica el estado intermedio, la distinción tipo I/II y los vórtices?", o: ["Ginzburg–Landau (1950)", "Las ecuaciones de London (1935)", "BCS (1957) únicamente", "Modelo de Drude"], a: 0, e: "London explica ρ = 0, Meissner y λ; BCS el origen microscópico (fonones, isótopo, 2Δ, T<sub>c</sub>)." },
  ],
});
