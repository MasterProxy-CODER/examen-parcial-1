"use client";

export type ItemPedido = {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
};

type Props = {
  pedido: ItemPedido[];
  quitar: (id: number) => void;
  vaciar: () => void;
};

export default function Carrito({ pedido, quitar, vaciar }: Props) {
  const totalUnidades = pedido.reduce(
    (total, item) => total + item.cantidad,
    0,
  );

  const totalPagar = pedido.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0,
  );

  return (
    <aside className="h-fit rounded-2xl border border-white/10 bg-[#191524] p-5 shadow-xl lg:sticky lg:top-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-black text-white">🛒 Tu pedido</h2>

        <span className="rounded-full bg-violet-500/20 px-3 py-1 text-sm font-bold text-violet-300">
          {totalUnidades}
        </span>
      </div>

      {pedido.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/20 py-10 text-center">
          <p className="text-4xl">🎵</p>
          <p className="mt-3 font-semibold text-white">Tu carrito está vacío</p>
          <p className="mt-1 text-sm text-gray-400">
            Agrega instrumentos para comenzar.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pedido.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border-b border-white/10 pb-4"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">
                  {item.cantidad} × {item.nombre}
                </p>

                <p className="mt-1 text-sm text-violet-300">
                  Subtotal: ${(item.precio * item.cantidad).toFixed(2)}
                </p>
              </div>

              <button
                onClick={() => quitar(item.id)}
                className="shrink-0 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
              >
                Quitar
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
        <div className="flex justify-between text-sm text-gray-400">
          <span>Total de unidades</span>
          <span>{totalUnidades}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-bold text-white">Total a pagar</span>
          <span className="text-2xl font-black text-violet-400">
            ${totalPagar.toFixed(2)}
          </span>
        </div>

        <button
          onClick={vaciar}
          disabled={pedido.length === 0}
          className="w-full rounded-xl border border-red-500/30 py-3 text-sm font-bold text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Vaciar carrito
        </button>
      </div>
    </aside>
  );
}
