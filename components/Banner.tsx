"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const banners = [
  {
    id: 1,
    title: "Até 60% OFF em Eletrônicos",
    subtitle: "Smartphones, notebooks e muito mais",
    cta: "Ver ofertas",
    bg: "from-blue-600 to-blue-800",
    emoji: "📱",
  },
  {
    id: 2,
    title: "Moda Verão 2026",
    subtitle: "As melhores marcas com frete grátis",
    cta: "Comprar agora",
    bg: "from-pink-500 to-rose-600",
    emoji: "👗",
  },
  {
    id: 3,
    title: "Super Oferta de Games",
    subtitle: "PS5, Xbox, Nintendo Switch e acessórios",
    cta: "Conferir",
    bg: "from-purple-600 to-indigo-700",
    emoji: "🎮",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? banners.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === banners.length - 1 ? 0 : c + 1));

  const b = banners[current];

  return (
    <div className={`relative rounded-xl bg-gradient-to-r ${b.bg} text-white overflow-hidden h-48 md:h-64 flex items-center`}>
      <button onClick={prev} className="absolute left-3 z-10 bg-white/20 hover:bg-white/30 rounded-full p-1">
        <ChevronLeft size={20} />
      </button>

      <div className="flex-1 px-16 text-center">
        <div className="text-6xl mb-3">{b.emoji}</div>
        <h2 className="text-2xl md:text-3xl font-bold mb-1">{b.title}</h2>
        <p className="text-sm opacity-90 mb-4">{b.subtitle}</p>
        <button className="bg-white text-blue-700 font-semibold px-6 py-2 rounded-full text-sm hover:bg-gray-100">
          {b.cta}
        </button>
      </div>

      <button onClick={next} className="absolute right-3 z-10 bg-white/20 hover:bg-white/30 rounded-full p-1">
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-white w-5" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}
