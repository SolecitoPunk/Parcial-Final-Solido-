# Bloch · app de estudio para el parcial de Estado Sólido

App estilo Duolingo basada en las 11 presentaciones del repositorio. No necesita instalación, servidor ni internet. El progreso se guarda en el navegador (localStorage).

## Cómo abrirla

- **Un solo archivo:** `Bloch_EstadoSolido.html` trae todo incrustado (estilos, animaciones y preguntas). Se puede copiar, enviar por chat o abrir desde el celular sin la carpeta `css/` ni `js/`.
- **Versión por módulos:** `index.html` carga los archivos de `css/` y `js/`; es la cómoda para editar.

Después de editar algo en `css/` o `js/`, regenera el archivo único con:

```
python3 build.py
```

## Qué tiene

- **Plan de 4 días** con cuenta regresiva hasta la fecha del parcial (se cambia en ⚙).
- **Lecciones** por tema con tarjetas y animaciones interactivas en canvas, estilo 3Blue1Brown.
- **Práctica** con repetición espaciada: lo que fallas vuelve a los pocos minutos, lo que aciertas se espacia.
- **Simulacro** de opción múltiple con tiempo, nota de 0 a 5 y desglose por tema.
- **Formulario** imprimible con las fórmulas clave.
- XP, racha y meta diaria.

Atajos en el quiz: `1–4` o `A–D` para elegir, `Enter` para comprobar y continuar.

## Temas

| Día | Temas |
|---|---|
| 1 | Teoría de bandas, Semiconductores, DFT |
| 2 | Dia/paramagnetismo, Ferromagnetismo, Antiferro y ferrimagnetismo |
| 3 | Parámetros de orden y transiciones, Dieléctricos y ferroeléctricos, Superconductividad |
| 4 | Procesos ópticos y excitones, Aislantes topológicos, simulacro |

## Estructura

- `js/data/*.js`: contenido de cada tema (tarjetas, fórmulas y preguntas). Para añadir preguntas basta con editar el arreglo `questions` del tema.
- `js/viz/*.js`: animaciones.
- `js/app.js`: rutas, quiz, repetición espaciada y simulacro.

Las presentaciones de Ferromagnetismo, Superconductividad y DFT eran solo imágenes; su contenido se transcribió leyendo las diapositivas. En Procesos ópticos las ecuaciones eran imágenes y se completaron con Kittel, cap. 15.
