# 🏔️ Senda Austral

Sitio web de una empresa de expediciones y trekking en la Patagonia argentina.
Cinco páginas estáticas con diseño responsive, modo oscuro y un formulario de
inscripción que se conecta con las rutas elegidas.

Trabajo final de *Programación Web Estática* — Universidad Nacional del Comahue.

<p align="center">
  <img src="docs/capturas/escritorio.png" alt="Portada del sitio con la imagen de montaña y el menú de navegación" width="850">
</p>

<p align="center">
  <img src="docs/capturas/movil.png" alt="Vista móvil del sitio" width="250">
</p>

## Funcionalidades

- **Modo oscuro adaptativo** con persistencia en `LocalStorage`, aplicado a todas las páginas.
- **Preselección de rutas**: al elegir un circuito, se completa solo en el formulario de inscripción.
- **Simulador de peso de mochila** con alertas visuales según el perfil del excursionista.
- **Validación de formularios nativa** con mensajes inyectados en el DOM, sin bloqueos ni alertas del navegador.
- **Galería de imágenes** con grilla responsive.
- **HTML semántico**, validado con el validador de la W3C.

## Stack

| Capa | Tecnología |
|---|---|
| Estructura | HTML5 semántico |
| Estilos | CSS3 con Grid, Flexbox y variables nativas |
| Interacción | JavaScript ES6+ (DOM, LocalStorage, validación) |
| Sin dependencias | Se abre directamente en el navegador, no requiere build |

## Rendimiento

El sitio tenía imágenes de hasta 7,3 MB, con un peso de **13,6 MB solo en la
portada**. Se convirtieron a WebP con variantes por ancho y se agregó carga
diferida.

| Página | Antes | Después |
|---|---|---|
| `index.html` | 13,6 MB | 0,4 MB |
| `galeria.html` | 29 MB | 2,7 MB |
| Resto de páginas | 13 MB | 0,05 MB |
| **Total de imágenes** | **68,8 MB** | **7,6 MB** |

Además, cada `<img>` declara `width` y `height` para evitar saltos de layout,
usa `loading="lazy"` fuera del área visible y `fetchpriority="high"` en la
imagen principal.

## Cómo ejecutarlo

Abrí `index.html` en el navegador, o levantá un servidor local:

```bash
npx serve
```

También podés usar la extensión **Live Server** de VS Code.

## Estructura

```
index.html            portada y slider
rutas-senderos.html   circuitos disponibles
galeria.html          galería de fotos
equipamientos.html    equipamiento recomendado
sobre-nosotros.html   información de la empresa
inscripcion.html      formulario de inscripción
CSS/style.css         estilos globales y responsive
JS/script.js          tema, validación, simulador y preselección
assets/               imágenes en WebP
docs/capturas/        capturas usadas en este README
```

## Documentación

El [texto de agradecimientos](docs/AGRADECIMIENTOS.md) de la entrega académica
se conserva por separado.

---

*Desarrollado por **Erick Fernando Clavería Urrutia** (2026).*
