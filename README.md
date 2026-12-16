<p align="center">
  <img src="img/logo.png" alt="Logo de Socket & Byte" width="120">
</p>

# Socket & Byte

**Socket & Byte** es un proyecto web desarrollado para el módulo de **Implantación de Aplicaciones Web (IAW)** y ampliado en **Administración de Sistemas Gestores de Bases de Datos (ASGBD)** en 2º curso del Grado Superior en **ASIR**.

Se trata del diseño, maquetación y planteamiento de una tienda online especializada en hardware y componentes de PC, orientada a montadores, *gamers* y entusiastas de la informática.

![Bienvenida de Socket & Byte](img/bienvenida.jpg)

## Propuesta de valor

Uno de los mayores problemas al montar un ordenador por piezas es comprobar si los componentes son compatibles entre sí. Por eso, el proyecto plantea un catálogo estructurado para poder validar la compatibilidad física (socket entre procesador, placa base y refrigeración, y tipo de memoria RAM compatible entre placa base y módulos RAM) apoyándose en una base de datos relacional.

## Estado actual del proyecto (qué hay implementado)

En esta versión (`socket-byte-2`) se ha realizado un rediseño completo en tonos cálidos y monocromáticos (crema, beige y gris oscuro), con logotipo propio y una estructura web en HTML5, CSS3 y JavaScript básico:

- **Diseño y maquetación (`css/styles.css`):** diseño adaptable con Flexbox, cabecera con botón de menú lateral, logotipo enlazado al inicio, barra de navegación principal, migas de pan y tarjetas de producto con barra lateral de ofertas.
- **Páginas HTML5 (12 archivos):**
  - `index.html`: página de bienvenida.
  - `procesadores.html`, `placas_base.html`, `memoria_ram.html`, `almacenamiento.html`, `tarjetas_graficas.html` y `refrigeracion.html`: catálogo dividido en 6 categorías con 2 productos cada una (imágenes reales en `img/`, especificaciones, precio, botón de añadir a la cesta y columna lateral `OFERTAS`).
  - `sobre_nosotros.html`: presentación e historia de la tienda.
  - `contacto.html`: datos de contacto, mapa de ubicación y formulario de contacto.
  - `login.html`: formulario de inicio de sesión (`Email o usuario`, `Contraseña` y `Recordar este usuario`) más enlaces externos a Google, Twitter y Facebook.
  - `cesta.html`: vista simulada del carrito de compra (`Pedido #0001`, 3 artículos de ejemplo con casilla de selección y controles de cantidad, resumen con total y opciones de pago).
  - `pago.html`: pantalla simple que simula una pasarela de pago externa.
- **JavaScript básico (`js/`):**
  - `js/menu.js`: función `abrirMenu()` para mostrar u ocultar el menú lateral (`aside#menu`).
  - `js/validacion.js`: validación de campos vacíos en los formularios de contacto (`validarContacto()`) y login (`validarLogin()`).

## Estructura del proyecto

```text
socket-byte-2/
├── Balsamiq/                  # Bocetos originales (.bmpr)
├── css/
│   └── styles.css             # Hoja de estilos principal
├── img/                       # Logo, bienvenida, mapa e imágenes de productos
├── js/
│   ├── menu.js                # Despliegue del menú lateral
│   └── validacion.js          # Validación básica de formularios
├── index.html
├── procesadores.html
├── placas_base.html
├── memoria_ram.html
├── almacenamiento.html
├── tarjetas_graficas.html
├── refrigeracion.html
├── sobre_nosotros.html
├── contacto.html
├── login.html
├── cesta.html
├── pago.html
└── README.md
```

## Fases del proyecto

- **Fase 1 — Frontend (Completada):** wireframes en Balsamiq, maquetación en HTML5 y CSS3 tras el rediseño visual, y JavaScript básico para el menú lateral y la validación de formularios.
- **Fase 2 — Base de Datos / ASGBD (En curso):** análisis de información dinámica frente a estática, diagrama E/R extendido, E/R conceptual modificado, paso a esquema relacional y normalización hasta 3FN para gestionar usuarios, categorías, productos (y sus atributos técnicos de compatibilidad), ofertas, pedidos/cesta y mensajes de contacto.
- **Fase 3 — Backend y Despliegue (Pendiente):** conexión dinámica con el SGBD y despliegue de la aplicación web en contenedores.

## Autor

- **Carlos Revueltas Carrillo** — 2º ASIR A
- *I.E.S. Virgen del Carmen (Jaén) - Curso 2026/2027*
