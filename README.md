# LR profesional-estudio

Catálogo profesional educativo y guía interactiva de soluciones capilares de **LR profesional-estudio**.

> **Enfoque 100% educativo y de asesoría:** esta aplicación web presenta beneficios, tipo de cabello ideal, activos clave y protocolos paso a paso sin precios ni carrito de compras, con conexión directa a asesoría personalizada por WhatsApp.

## Características principales

- **Diseño editorial estilo flagship:** barra fija con glassmorphism oscuro, logotipo oficial dorado de 5 estrellas, Hero en negro mate y módulos Bento Grid alternados por línea.
- **9 líneas capilares con identidad de color propia:**
  1. Ecoplastia Natural
  2. Eco Plastia Blond
  3. Línea Luxurio
  4. LAXL Profesional (Sin Formol)
  5. LAXL Cristal & Botox
  6. Keratina de Argán
  7. Tratamientos Express & Selladores
  8. Divina Princess (Especial Niñas)
  9. Línea Brasileña Especializada
- **Sección exclusiva de Kits Profesionales y Postcuidado:** carrusel horizontal fluido y vista en cuadrícula con los **20 kits** del catálogo, filtros por categoría y modal de modo de uso paso a paso.
- **Diagnóstico Capilar Interactivo (3 pasos):** recomienda el producto o kit ideal según tipo de cabello, objetivo y formato.
- **Rutinas de Salón y Buscador en vivo:** guías educativas en modal y búsqueda instantánea por producto, kit, necesidad o activo.
- **Assets optimizados de estudio:** envases en PNG transparente (`560×560`) con sombra de contacto sutil y rutas 100% relativas listas para GitHub Pages.

## Estructura del proyecto

```text
.
├── index.html          # Página principal (raíz para GitHub Pages)
├── styles.css          # Sistema de diseño editorial y motor de colores por línea
├── data.js             # Catálogo completo (9 líneas, 14 productos, 20 kits y 4 rutinas)
├── mockups.js          # Renderizador de envases transparentes y mockups SVG de respaldo
├── app.js              # Interactividad, carrusel, buscador, diagnóstico y modales
├── server.js           # Servidor HTTP ligero opcional para pruebas locales
├── .nojekyll           # Desactiva Jekyll para servir assets estáticos directamente
└── assets/
    ├── logo-lr.png     # Logo oficial dorado de 5 estrellas
    ├── products-png/   # 29 envases y kits en PNG transparente de estudio
    └── products/       # Respaldo JPG optimizado
```

## Vista previa local

Puedes abrir directamente `index.html` en tu navegador o iniciar el servidor local con Node.js:

```bash
node server.js
```

Luego abre `http://localhost:5500`.

## Despliegue en GitHub Pages

El repositorio está preparado para servirse directamente desde la rama `main` en la carpeta raíz `/ (root)` mediante **GitHub Pages**.

## Asesoría directa

- **WhatsApp:** [+593 99 551 0724](https://wa.me/593995510724?text=Hola%20LR%20profesional-estudio%2C%20deseo%20informaci%C3%B3n%20sobre%20sus%20l%C3%ADneas%20capilares)
