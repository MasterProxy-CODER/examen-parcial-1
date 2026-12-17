type Props = {
  cantidad: number;
};

export default function Encabezado({ cantidad }: Props) {
  return (
    <header className="border-b border-white/10 bg-[#100d19]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <div>
          <h1 className="text-3xl font-black tracking-wider text-white">
            RIFF<span className="text-violet-500">STORE</span>
          </h1>
          <p className="mt-1 text-xs tracking-[0.25em] text-gray-400">
            TU SONIDO, TU ESTILO
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-3">
          <span className="text-xl">🛒</span>
          <span className="text-sm font-bold text-white">
            {cantidad} productos
          </span>
        </div>
      </div>
    </header>
  );
}
