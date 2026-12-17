# RIFFSTORE – Tienda de Instrumentos Musicales

## 1. Información del proyecto

| Dato               | Información                                                                        |
| ------------------ | ---------------------------------------------------------------------------------- |
| Estudiante         | Juan Diego Cueva                                                                   |
| Institución        | Instituto Tecnológico Rumiñahui                                                    |
| Asignatura         | Aplicaciones Web                                                                   |
| Evaluación         | Examen práctico individual – Primer parcial                                        |
| Tema elegido       | N.º 16 – Tienda de instrumentos musicales                                          |
| Nombre comercial   | RIFFSTORE                                                                          |
| Tipo de aplicación | Catálogo y tienda virtual interactiva                                              |
| ENLACE DEL VIDEO   | https://drive.google.com/file/d/1qVeGPfek3-x7znxDZvrEqTAOzH_kCkzL/view?usp=sharing |

## 2. Descripción del proyecto

**RIFFSTORE** es una aplicación web que simula una tienda virtual especializada en la venta de instrumentos musicales y accesorios. Su propósito es presentar un catálogo organizado y permitir que los usuarios interactúen con los productos mediante herramientas de búsqueda, filtros por categorías y un carrito de compras.

La aplicación cuenta con una interfaz moderna, desarrollada con una temática visual oscura y detalles en tonos morados. Cada producto presenta su nombre, imagen, descripción, precio, categoría, disponibilidad y nivel de experiencia recomendado.

El proyecto fue desarrollado utilizando Next.js, TypeScript y Tailwind CSS, aplicando conceptos de desarrollo web como componentes reutilizables, propiedades tipadas, gestión de estados y renderizado dinámico de listas.

## 3. Objetivos

### Objetivo general

Desarrollar una aplicación web interactiva para la presentación y gestión de un catálogo de instrumentos musicales, aplicando los conocimientos adquiridos sobre componentes, estados, propiedades y diseño responsive.

### Objetivos específicos

- Organizar los productos en diferentes categorías para facilitar su búsqueda y visualización.
- Implementar un carrito de compras que permita agregar, quitar y eliminar productos.
- Aplicar filtros y búsquedas dinámicas para mejorar la navegación.
- Mostrar la disponibilidad de los productos y desactivar la compra de aquellos sin stock.
- Diseñar una interfaz adaptable a computadoras y dispositivos móviles.

## 4. Funcionalidades principales

RIFFSTORE cuenta con diferentes funcionalidades que permiten al usuario navegar e interactuar con el catálogo de instrumentos musicales. La aplicación permite visualizar los productos mediante tarjetas que presentan sus imágenes, descripciones, precios y características. También incorpora un buscador y filtros por categorías que funcionan de manera conjunta para localizar productos fácilmente. Además, dispone de un carrito de compras que permite agregar productos, modificar cantidades, quitar unidades y calcular automáticamente el total del pedido. Finalmente, controla la disponibilidad de los artículos y presenta un diseño responsive que facilita su utilización tanto en computadoras como en dispositivos móviles.

### Características implementadas

- **Catálogo de productos:** visualización de instrumentos musicales y accesorios mediante tarjetas individuales.
- **Categorías:** clasificación de productos en Cuerdas, Percusión y Accesorios.
- **Buscador:** permite encontrar productos escribiendo su nombre.
- **Filtro por categoría:** muestra únicamente los productos de la categoría seleccionada.
- **Filtros combinados:** permite utilizar la búsqueda y la categoría simultáneamente.
- **Carrito de compras:** permite agregar productos, aumentar cantidades, quitar unidades y vaciar el pedido.
- **Cálculo de cantidades y precios:** actualiza automáticamente las cantidades y el total del carrito.
- **Control de disponibilidad:** los productos con stock igual a cero aparecen como agotados y no pueden agregarse al carrito.
- **Diseño responsive:** adapta la presentación del catálogo y sus componentes a diferentes tamaños de pantalla.

## 5. Tecnologías utilizadas

| Tecnología   | Uso dentro del proyecto                           |
| ------------ | ------------------------------------------------- |
| Next.js      | Framework para desarrollar la aplicación web.     |
| React        | Construcción de la interfaz mediante componentes. |
| TypeScript   | Definición de tipos y comprobación del código.    |
| Tailwind CSS | Diseño y estilos de la interfaz.                  |
| JavaScript   | Lógica de interacción y manipulación de datos.    |
| HTML         | Estructura de la aplicación web.                  |

## 6. Estructura del proyecto

```text
examen-parcial-1/
│
├── ENUNCIADO.md
├── README.md
│
└── proyecto/
    │
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    │
    ├── components/
    │   ├── Encabezado.tsx
    │   ├── TarjetaProducto.tsx
    │   ├── Carrito.tsx
    │   └── Catalogo.tsx
    │
    ├── data/
    │   └── productos.ts
    │
    ├── public/
    │   └── productos/
    │
    ├── package.json
    ├── package-lock.json
    └── ...
```

## 7. Organización de los componentes

- **Encabezado:** presenta el nombre de la tienda y la cantidad de productos agregados al carrito.
- **TarjetaProducto:** muestra la información individual de cada instrumento, incluyendo imagen, precio, categoría, nivel y disponibilidad.
- **Carrito:** administra los productos seleccionados, sus cantidades y el total del pedido.
- **Catalogo:** controla el estado de la aplicación, la búsqueda, los filtros por categoría y la interacción entre los componentes.

## 8. Instalación y ejecución

Para ejecutar el proyecto en un entorno local, es necesario tener instalado Node.js y npm.

### Requisitos previos

- Node.js.
- npm.
- Un editor de código, como Visual Studio Code.

### Paso 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

Reemplazar `URL_DEL_REPOSITORIO` por la dirección del repositorio de GitHub.

### Paso 2. Ingresar a la carpeta del proyecto

```bash
cd examen-parcial-1/proyecto
```

### Paso 3. Instalar las dependencias

```bash
npm install
```

### Paso 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

### Paso 5. Abrir la aplicación

Ingresar desde el navegador a:

```text
http://localhost:3000
```

### Compilación de producción

Para comprobar que el proyecto puede compilarse correctamente, ejecutar:

```bash
npm run build
```

Este comando permite verificar la compilación y detectar posibles errores de TypeScript.

## 9. Pruebas realizadas

Durante el desarrollo se realizaron pruebas para verificar el funcionamiento de las características principales:

- Búsqueda de productos por nombre.
- Filtrado individual y combinado por categorías.
- Agregar varias unidades de un mismo producto sin duplicar líneas en el carrito.
- Quitar unidades y eliminar productos cuando su cantidad llega a cero.
- Vaciar completamente el carrito.
- Comprobar los cálculos de cantidades y precios.
- Verificar que los productos sin disponibilidad no puedan agregarse.
- Comprobar la adaptación de la interfaz a dispositivos móviles.
- Ejecutar correctamente el comando `npm run build`.

## 10. Conclusiones

1. El desarrollo de RIFFSTORE permitió aplicar los conocimientos adquiridos en la asignatura de Aplicaciones Web, especialmente en la creación de componentes reutilizables, el uso de propiedades tipadas y la organización de proyectos mediante Next.js y TypeScript.

2. La implementación del buscador, los filtros por categorías y el carrito de compras permitió comprender cómo gestionar estados e interacciones dentro de una aplicación web, logrando que la información se actualice dinámicamente sin necesidad de recargar la página.

3. Finalmente, las pruebas realizadas permitieron comprobar el funcionamiento de las características implementadas, la adaptación de la interfaz a dispositivos móviles y la correcta compilación del proyecto, obteniendo una aplicación funcional y organizada.

## 11. Enlaces de entrega

- **Repositorio de GitHub:** PENDIENTE
- **Video explicativo:** PENDIENTE

## 12. Autor

**Juan Diego Cueva**

Instituto Tecnológico Rumiñahui  
Tecnología en Sistemas y Gestión de Data

Proyecto académico desarrollado para la asignatura de Aplicaciones Web.
