# MD Solutions — Sitio Web Corporativo

**Tecnología que impulsa tu negocio.**

Sitio web corporativo multipágina construido **exclusivamente con HTML5, CSS3 y JavaScript vanilla (ES6+)**. Sin frameworks ni librerías. Tema claro y limpio: fondo gris cálido, tarjetas blancas, tipografía grande y un solo color de acento.

## Estructura del proyecto

```
index.html              → Inicio: hero con titular rotatorio, servicios apilados, bento y proyectos
servicios.html          → Los 5 servicios en detalle + proceso de trabajo
nosotros.html           → Historia, línea de tiempo, misión/visión, valores y equipo
proyectos.html          → Portafolio con filtro por categoría
contacto.html           → Formulario (Formspree), información y FAQ
assets/
  css/
    style.css           → Tokens, componentes y animaciones
    responsive.css      → Media queries
  js/
    app.js              → Reveal on scroll, rotador, tarjetas apiladas, acordeón, filtro, formulario
  images/               → Logos e imágenes de la empresa
robots.txt
```

## Características

- **Navegación flotante** en píldora, fija en la parte inferior, con indicador de página activa.
- **Titular rotatorio** en el hero (impulsa / acelera / protege / automatiza).
- **Tarjetas apiladas** (inicio): cada servicio se desliza sobre el anterior al hacer scroll.
- **Bento grid** con tecnologías, ubicación y razones para elegirnos.
- **Footer revelado**: la página se desliza y descubre el cierre negro con la llamada a la acción.
- Filtro de proyectos sin recargar y formulario con validación y envío a Formspree.

## Diseño

| Rol          | Valor     |
|--------------|-----------|
| Fondo        | `#F5F5F7` |
| Tarjetas     | `#FFFFFF` |
| Texto        | `#0A0A0B` |
| Acento       | `#2563EB` |
| Líneas       | `#E4E4E7` |

Tipografía: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts). Los tokens están en `:root` al inicio de `style.css`.

## Cómo ejecutarlo

No requiere compilación ni dependencias. Abre `index.html` en el navegador o sírvelo con XAMPP: `http://localhost/PROYECTOS-PHP/MD_Solutions/`.

## Formulario de contacto

Envía los mensajes a **Formspree** (`https://formspree.io/f/xykowzaj`). Para cambiar el destino, edita la constante `FORM_ENDPOINT` en `assets/js/app.js`.

## Accesibilidad y rendimiento

- HTML semántico, `aria-current` en la navegación y estados ARIA en filtros y formulario
- `prefers-reduced-motion` respetado en todas las animaciones
- Lazy loading en imágenes fuera del viewport inicial
- Sin CSS ni JavaScript inline

## Idiomas (ES / EN)

El sitio está en español (raíz) e inglés (`en/`). El selector **ES | EN** de la barra superior enlaza cada página con su equivalente. Las páginas de `en/` usan los mismos `assets/`.

## Generador de páginas (opcional)

Las diez páginas HTML son estáticas y se pueden editar a mano, pero para no repetir cambios en ambos idiomas existe un generador sin dependencias:

```
node tools/build.mjs
```

- `tools/build.mjs` — contenido y plantillas en español (navegación, footer, servicios, proyectos, equipo…).
- `tools/en.mjs` — traducciones al inglés. Si un texto nuevo no tiene traducción, el generador lo lista al terminar.

Ojo: el generador **sobrescribe** los HTML; si editas un HTML a mano, replica el cambio en `tools/` o se perderá al regenerar.
