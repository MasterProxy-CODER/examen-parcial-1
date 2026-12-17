import Encabezado from "@/components/Encabezado";
import Catalogo from "@/components/Catalogo";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#100d19]">
      <Catalogo />
      <footer className="border-t border-white/10 bg-[#100d19] px-5 py-8 text-center">
        <h2 className="text-xl font-black text-white">
          RIFF<span className="text-violet-500">STORE</span>
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Tu sonido, tu estilo. © 2026 RIFFSTORE.
        </p>
      </footer>
    </div>
  );
}
