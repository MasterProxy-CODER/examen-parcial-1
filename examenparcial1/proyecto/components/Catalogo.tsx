"use client";

import { useState } from "react";
import { Producto, productos } from "@/data/productos";
import TarjetaProducto from "./TarjetaProducto";
import Carrito, { ItemPedido } from "./Carrito";
import Encabezado from "./Encabezado";

const categorias = ["Todas", "Cuerdas", "Percusión", "Accesorios"];

export default function Catalogo() {
  const [pedido, setPedido] = useState<ItemPedido[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("Todas");

  function agregar(producto: Producto) {
    setPedido((anterior) => {
      const existe = anterior.some((item) => item.id === producto.id);

      if (existe) {
        return anterior.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }

      return [
        ...anterior,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1,
        },
      ];
    });
  }

  function quitar(id: number) {
    setPedido((anterior) =>
      anterior
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item,
        )
        .filter((item) => item.cantidad > 0),
    );
  }

  function vaciar() {
    setPedido([]);
  }

  const filtrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const coincideCategoria =
      categoriaActiva === "Todas" || producto.categoria === categoriaActiva;

    return coincideNombre && coincideCategoria;
  });

  const cantidadTotal = pedido.reduce(
    (total, item) => total + item.cantidad,
    0,
  );

  return (
    <>
      <Encabezado cantidad={cantidadTotal} />

      <main className="mx-auto max-w-7xl px-5 py-10">
        <section className="mb-10 rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-950/70 via-[#21172f] to-[#171222] p-8 md:p-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-violet-400">
            Bienvenido a RIFFSTORE
          </p>

          <h2 className="max-w-2xl text-4xl font-black leading-tight text-white md:text-5xl">
            Encuentra el sonido que
            <span className="text-violet-400"> te representa.</span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-gray-300">
            Explora nuestra colección de instrumentos musicales y accesorios.
            Todo lo que necesitas para llevar tu música al siguiente nivel.
          </p>

          <p className="mt-6 text-sm font-semibold text-violet-300">
            🎸 Instrumentos · Calidad · Pasión por la música
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <section>
            <div className="mb-7">
              <h2 className="text-2xl font-black text-white">
                Nuestro catálogo
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Explora nuestros instrumentos y encuentra tu favorito.
              </p>
            </div>

            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar instrumento..."
              className="mb-5 w-full rounded-xl border border-white/10 bg-[#191524] px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            />

            <div className="mb-7 flex flex-wrap gap-2">
              {categorias.map((categoria) => (
                <button
                  key={categoria}
                  onClick={() => setCategoriaActiva(categoria)}
                  className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
                    categoriaActiva === categoria
                      ? "bg-violet-600 text-white shadow-lg"
                      : "border border-white/10 bg-[#191524] text-gray-300 hover:border-violet-500 hover:text-white"
                  }`}
                >
                  {categoria}
                </button>
              ))}
            </div>

            <p className="mb-5 text-sm text-gray-400">
              Mostrando {filtrados.length} productos
            </p>

            {filtrados.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/20 p-12 text-center">
                <p className="text-3xl">🔎</p>
                <p className="mt-3 font-bold text-white">
                  No encontramos productos
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Prueba con otro nombre o categoría.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {filtrados.map((producto) => (
                  <TarjetaProducto
                    key={producto.id}
                    producto={producto}
                    agregar={agregar}
                  />
                ))}
              </div>
            )}
          </section>

          <Carrito pedido={pedido} quitar={quitar} vaciar={vaciar} />
        </div>
      </main>
    </>
  );
}
