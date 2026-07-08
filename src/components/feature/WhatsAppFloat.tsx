import { useState } from "react";

export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href="https://wa.me/905001234567?text=Merhaba%2C%20Display%20%C3%9Cr%C3%BCnler%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="WhatsApp ile iletişim"
    >
      {hovered && (
        <div className="bg-white text-gray-800 text-sm font-medium px-4 py-2 rounded-xl shadow-lg whitespace-nowrap animate-fade-in">
          Hızlı Teklif Al
        </div>
      )}
      <div
        className={`w-14 h-14 flex items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-200 ${
          hovered ? "scale-110" : "scale-100"
        }`}
        style={{
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.4)",
        }}
      >
        <i className="ri-whatsapp-line text-white text-2xl" />
      </div>
    </a>
  );
}
