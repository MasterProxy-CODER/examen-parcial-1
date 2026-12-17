Examen práctico del primer parcial — Tu tienda interactiva
Asignatura: Aplicaciones Web · Individual · Nota: sobre 100
Fecha límite: miércoles 16 de diciembre de 2026, 23:59 (hora de Ecuador)
Entrega: tu proyecto en esta carpeta de GitHub + un video explicativo + el enlace de tu repositorio en
la plataforma institucional.
Vas a construir, con Next.js, TypeScript y Tailwind, una tienda o catálogo interactivo del tema que
elijas de la lista de la sección 5. Cada estudiante tiene un tema distinto, con sus propias categorías y
un campo propio. Elige tu tema antes de empezar.
Todo lo que necesitas lo vimos en clase: componentes, props, listas con map , Tailwind, useState y
eventos. Puedes consultar tu material y la documentación.
Regla de autoría
Lo que no expliques en tu video vale la mitad. El video demuestra que el código es tuyo y que lo
entiendes. Un proyecto que funciona perfecto pero no está explicado no aprueba.
0 — Crea el proyecto dentro de esta carpeta
Abre una terminal dentro de la carpeta examen-parcial-1 de tu repositorio y ejecuta:
Debe quedar así:
La carpeta del proyecto se llama exactamente proyecto .
Abre en VS Code la carpeta proyecto para trabajar.
El proyecto ya trae un .gitignore que evita subir node_modules . No lo borres.
bash
npx create-next-app@latest proyecto --yes
cd proyecto
npm run dev
examen-parcial-1/
├── ENUNCIADO.md ← este archivo
├── README.md ← tus enlaces (complétalo)
└── proyecto/ ← tu aplicación de Next.js
├── app/
├── components/
├── data/
├── package.json
└── ...
Si npm run build falla por las fuentes de Google sin internet, quita next/font de
app/layout.tsx , como hicimos en la clase 2.1.
1 — Requisitos de la aplicación
R1 · Datos
Un archivo data/productos.ts (o con el nombre de tu tema, como data/libros.ts ) con:
un type que describa un elemento, con al menos: id , nombre , descripcion , precio ,
categoria , stock y el campo propio de tu tema (sección 5);
un array exportado de ese tipo con al menos 8 elementos, de las 3 categorías de tu tema,
y al menos 1 con stock: 0 .
R2 · Componentes
Al menos 3 componentes propios en la carpeta components/ , por ejemplo Encabezado ,
Tarjeta y uno que maneje el pedido.
Los que reciben datos lo hacen con props tipadas ( type Props = { ... } ).
app/page.tsx arma la página con tus componentes.
R3 · Lista de productos
Los productos se muestran con map y cada tarjeta lleva su key .
La lista es un grid responsive: 1 columna en celular y 2 o más en pantallas grandes.
Cada tarjeta muestra al menos categoría, nombre, descripción, precio con 2 decimales y el
campo propio de tu tema.
R4 · Productos sin stock
Si stock es 0, la tarjeta muestra un aviso (por ejemplo "Agotado") y su botón queda
desactivado ( disabled ) y se ve atenuado ( disabled: ).
R5 · Pedido (carrito) con estado
Un componente con "use client" guarda el pedido con useState .
Cada tarjeta tiene un botón Agregar que recibe la función por props.
Agregar un producto que ya está en el pedido suma 1 a su cantidad, sin duplicar la línea.
El pedido muestra cada línea ( cantidad × nombre y subtotal), la cantidad total de unidades y
el total a pagar, calculados con reduce .
Cada línea tiene un botón Quitar y hay un botón Vaciar.
Si el pedido está vacío, se muestra un mensaje.
El estado nunca se modifica directamente: nada de push ni de cambiar propiedades. Usa
spread, map y filter .
R6 · Búsqueda y filtro por categoría
Un buscador (input controlado con value y onChange ) que filtra por nombre sin importar
mayúsculas, mientras se escribe.
Botones de categoría (incluido "Todas") que filtran la lista. El botón de la categoría activa se ve
distinto: su className cambia con un ternario.
El buscador y la categoría funcionan juntos: por ejemplo, la categoría "Bebidas" y la búsqueda
"café" a la vez.
Si ningún producto coincide, se muestra un mensaje.
R7 · Diseño con Tailwind
Estilos solo con clases de Tailwind: colores coherentes con tu tema, espaciado ordenado,
tarjetas con borde o sombra, y hover: en los botones.
Se ve bien en computador y en celular (pruébalo con F12 → modo dispositivo).
R8 · Compila
npm run build termina sin errores. Ejecútalo antes de entregar: revisa TypeScript, cosa que
npm run dev no hace.
2 — Video explicativo (40 puntos)
Graba un video de 10 a 15 minutos. Debe escucharse tu voz; la cámara es opcional.

1. La aplicación funcionando (2 min): recorre todo, sin cortes. Agrega productos (uno dos veces),
   quita, vacía, busca, filtra por categoría y muestra un producto agotado. Muéstrala también en
   modo celular.
2. Los datos y los componentes (3 min): tu type , tu archivo de datos, y cómo page.tsx usa tus
   componentes. Elige una tarjeta y explica qué props recibe y de dónde vienen.
3. El estado (4 min): explica línea por línea tu función de agregar (por qué no duplica), la de
   quitar, cómo calculas el total con reduce y cómo funciona el filtro (búsqueda y categoría
   juntas). Explica por qué ese componente lleva "use client" .
4. Cambio en vivo (2 min). Con el video grabando:
   agrega un producto nuevo a tu archivo de datos, con stock: 0 , guarda y muestra que
   aparece agotado y con el botón desactivado;
   cambia el color principal de los botones de tu tarjeta y muestra el resultado.
5. Cierre (1 min): ejecuta npm run build y muestra que termina sin errores. Muestra tu carpeta
   ya subida en GitHub.
   Sube el video a YouTube (no listado), Google Drive u OneDrive, con el enlace público (que
   cualquiera con el enlace pueda verlo). Pruébalo en una ventana de incógnito. No lo modifiques
   después de entregar.
   3 — Cómo entregar
6. Completa README.md (en esta carpeta, no el de proyecto/ ) con tu nombre, tu tema, el enlace
   de tu repositorio y el enlace del video.
7. Desde la carpeta raíz de tu repositorio:
8. Entra a tu repositorio en GitHub y comprueba que ves examen-parcial-1/proyecto/ con
   app/ , components/ y data/ , y que no aparece node_modules .
9. En la plataforma institucional (Moodle), en la actividad del examen, pega el enlace de tu
   repositorio.
   Se califica lo último que subas antes de la hora límite. Lo que se suba después no cuenta.
   4 — Cómo se califica
   Parte Puntos
   Aplicación: requisitos R1 a R8 50
   Video explicativo 40
   Entrega correcta (carpeta, README, enlace en la plataforma, a tiempo) 10
   Total 100
   Regla de autoría: cada requisito de la aplicación que no expliques en el video vale la mitad.
   Sin video, o con el enlace privado: pierdes los 40 puntos del video y, por la regla de autoría, la
   aplicación vale la mitad. La nota máxima queda en 35 sobre 100, aunque la aplicación esté
   completa.
   Si npm run build falla, la parte de aplicación se califica sobre la mitad.
   Copia: si dos proyectos son iguales o casi iguales, ambos tienen 0.
   Tema: un proyecto con un tema distinto al que elegiste, o sin el campo propio, pierde los puntos
   de R1.
   Errores frecuentes
   Crear el proyecto fuera de examen-parcial-1/ o con otro nombre que no sea proyecto .
   Borrar el .gitignore y subir node_modules (miles de archivos).
   Probar solo con npm run dev y no ejecutar npm run build : los errores de TypeScript
   aparecen ahí.
   Usar push o cambiar el estado directamente: la pantalla no se actualiza.
   Escribir onClick={agregar(p)} en lugar de onClick={() => agregar(p)} .
   Poner el enlace del video privado.
   bash
   git add .
   git commit -m "Examen primer parcial"
   git push
   Dejarlo para el último día: crear el proyecto necesita internet y tarda unos minutos.
   5 — Temas: elige uno
   Cada estudiante tiene un tema distinto. Elige uno de la lista en la actividad "Tema del examen" de la
   plataforma institucional: cada tema solo lo puede tomar una persona, así que el que llega primero se
   lo queda. No empieces hasta tener tu tema confirmado.
   Cada tema trae:
   Categorías: usa estas tres (puedes agregar más).
   Campo propio: un dato extra que solo tiene tu tema. Va en tu type (además de id , nombre ,
   descripcion , precio , categoria y stock ), tiene un valor en cada producto y se muestra
   en la tarjeta. Si es boolean , la tarjeta muestra el texto solo cuando es true (con && o un
   ternario).

# Tema Categorías Campo propio Ejemplo de valor

1 Cafetería de
especialidad
Cafés calientes · Bebidas
frías · Postres
tamano (texto) "Mediano"
2 Librería Novela · Ciencia · Infantil autor (texto) "Gabriel García
Márquez"
3 Farmacia Medicamentos · Cuidado
personal · Vitaminas
requiereReceta
(boolean)
true → muestra
"Requiere receta"
4 Ferretería Herramientas · Pintura ·
Electricidad
marca (texto) "Truper"
5 Tienda de mascotas Alimento · Juguetes ·
Accesorios
especie (texto) "Gato"
6 Floristería Ramos · Plantas · Arreglos color (texto) "Rojo"
7 Panadería Panes · Pasteles · Galletas pesoGramos
(número)
250
8 Pizzería Pizzas · Entradas ·
Bebidas
porciones (número) 8
9 Tienda deportiva Fútbol · Running ·
Gimnasio
talla (texto) "M"

# Tema Categorías Campo propio Ejemplo de valor

10 Juguetería Didácticos · Peluches ·
Juegos de mesa
edadMinima
(número)
6 → "Desde 6 años"
11 Papelería Cuadernos · Arte · Oficina marca (texto) "Norma"
12 Óptica Lentes de sol · Monturas ·
Accesorios
material (texto) "Acetato"
13 Artesanías
ecuatorianas
Textiles · Cerámica ·
Tagua
provincia (texto) "Imbabura"
14 Frutería Frutas · Verduras ·
Hierbas
unidad (texto) "kg" → "$1.20 / kg"
15 Chocolatería Barras · Bombones ·
Cacao
porcentajeCacao
(número)
70 → "70 % cacao"
16 Tienda de
instrumentos
musicales
Cuerdas · Percusión ·
Accesorios
nivel (texto) "Principiante"
17 Vivero Plantas · Macetas ·
Abonos
riego (texto) "Una vez por semana"
18 Boutique de ropa Camisetas · Pantalones ·
Abrigos
talla (texto) "S"
19 Zapatería Deportivos · Formales ·
Sandalias
numero (número) 38
20 Tienda de
cosméticos
Maquillaje · Cuidado de la
piel · Fragancias
tipoPiel (texto) "Grasa"
21 Agencia de turismo Costa · Sierra · Amazonía dias (número) 3 → "3 días"
22 Confitería de cine Entradas · Combos ·
Snacks
formato (texto) "3D"
23 Gimnasio (planes y
suplementos)
Planes · Suplementos ·
Accesorios
duracion (texto) "Mensual"

# Tema Categorías Campo propio Ejemplo de valor

24 Restaurante de
comida típica
Sopas · Platos fuertes ·
Bebidas
picante (boolean) true → muestra
"Picante"
25 Restaurante de sushi Rolls · Entradas · Bebidas piezas (número) 10
26 Pastelería Tortas · Cupcakes ·
Postres
porciones (número) 12
27 Tienda de bicicletas Bicicletas · Repuestos ·
Accesorios
aro (número) 29
28 Tienda de camping Carpas · Mochilas ·
Cocina
pesoKg (número) 2.5
29 Productos de granja Lácteos · Huevos · Granos origen (texto) "Cayambe"
30 Bazar de regalos Tazas · Peluches ·
Decoración
personalizable
(boolean)
true →
"Personalizable"
31 Escuela de idiomas
(cursos)
Inglés · Francés ·
Portugués
nivelIdioma (texto) "B1" — el stock son los
cupos
32 Tienda de té e
infusiones
Té verde · Infusiones ·
Accesorios
gramos (número) 100
33 Juguería Jugos · Batidos · Bowls mililitros
(número)
500
34 Tienda de vinilos Rock · Pop · Salsa artista (texto) "Héctor Lavoe"
35 Mueblería Sala · Dormitorio · Oficina medidas (texto) "120 × 60 cm"
36 Tienda de cómics Cómics · Manga · Figuras editorial (texto) "Panini"
Puedes cambiar el nombre comercial (por ejemplo, "Librería El Quijote"), pero no el tema ni el campo
propio.
