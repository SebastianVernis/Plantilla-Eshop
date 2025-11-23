# ROPAShop - Tienda en línea de ropa

Una tienda en línea moderna, atractiva y fácil de usar para la venta de ropa.

## Características

- Diseño moderno y atractivo
- Catálogo de productos con filtros
- Carrito de compras funcional
- Detalle de productos
- Preparada para integrar pasarela de pagos

## Tecnologías utilizadas

- React.js
- React Router
- Bootstrap / React-Bootstrap
- FontAwesome Icons
- Context API para manejo de estados

## Instalación

1. Clona este repositorio
2. Instala las dependencias:

```bash
npm install
```

3. Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

## Generación de imágenes

Para generar las imágenes de productos mediante Blackbox AI:

1. Asegúrate de tener configurada la variable de entorno `BLACKBOX_API_KEY`
2. Ejecuta el script de generación de imágenes:

```bash
BLACKBOX_API_KEY=tu_api_key node generate_images.js
```

Este script generará imágenes para todos los productos y las guardará en `/public/images/`.

## Estructura del proyecto

- `/src/components/` - Componentes reutilizables
- `/src/pages/` - Páginas principales
- `/src/context/` - Contextos para manejo de estado global
- `/src/data/` - Datos de productos
- `/public/images/` - Imágenes de productos

## Pasarela de pagos

Para implementar la pasarela de pagos, se puede integrar fácilmente con:
- Stripe
- PayPal
- MercadoPago

La estructura del checkout ya está preparada para añadir estas integraciones.

## Contacto

Para cualquier pregunta o sugerencia, por favor contacta al equipo de desarrollo.
