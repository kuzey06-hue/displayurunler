import { Link, useLocation } from "react-router-dom";
import { useSeo } from "@/lib/seo";

export default function NotFound() {
  const location = useLocation();
  useSeo({
    title: "Sayfa Bulunamadı",
    description: "Aradığınız sayfa bulunamadı.",
    path: location.pathname,
    noindex: true,
  });

  return (
    <div className="relative flex flex-col items-center justify-center h-screen text-center px-4">
      <p className="absolute bottom-0 text-9xl md:text-[12rem] font-black text-gray-50 select-none pointer-events-none z-0">
        404
      </p>
      <div className="relative z-10">
        <h1 className="text-xl md:text-2xl font-semibold mt-6">Sayfa bulunamadı</h1>
        <p className="mt-2 text-base text-gray-400 font-mono">{location.pathname}</p>
        <p className="mt-4 text-lg md:text-xl text-gray-500">Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.</p>
        <Link to="/" className="inline-block mt-6 text-[#E63329] font-semibold hover:underline">
          Anasayfaya dön
        </Link>
      </div>
    </div>
  );
}
