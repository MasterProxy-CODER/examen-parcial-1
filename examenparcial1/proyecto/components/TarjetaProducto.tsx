import { Producto } from "@/data/productos";

type Props = {
  producto: Producto;
  agregar: (producto: Producto) => void;
};

export default function TarjetaProducto({ producto, agregar }: Props) {
  const agotado = producto.stock === 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#191524] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-violet-950/40">
      <div className="flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-violet-950/60 to-[#211a31] p-3">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="h-full w-full rounded-lg object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-300">
            {producto.categoria}
          </span>

          <span className="text-xs text-gray-400">Stock: {producto.stock}</span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-white">{producto.nombre}</h3>

        <p className="mb-4 min-h-12 text-sm leading-relaxed text-gray-400">
          {producto.descripcion}
        </p>

        <div className="mb-4 rounded-lg bg-white/5 p-3">
          <p className="text-xs text-gray-400">Nivel recomendado</p>
          <p className="mt-1 font-semibold text-violet-300">{producto.nivel}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-2xl font-black text-white">
            ${producto.precio.toFixed(2)}
          </span>

          <button
            onClick={() => agregar(producto)}
            disabled={agotado}
            className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-400"
          >
            {agotado ? "Agotado" : "Agregar +"}
          </button>
        </div>

        {agotado && (
          <p className="mt-3 text-center text-xs font-semibold text-red-400">
            Producto sin disponibilidad
          </p>
        )}
      </div>
    </article>
  );
}
