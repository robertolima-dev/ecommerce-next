"use client";

import { useState } from "react";

type Props = {
  images: string[];
  badge: string | null;
  badgeColor: string | null;
};

export default function ProductImages({ images, badge, badgeColor }: Props) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative bg-gray-50 rounded-xl flex items-center justify-center h-72">
        <span className="text-9xl">{images[selected]}</span>
        {badge && (
          <span className={`absolute top-3 left-3 ${badgeColor} text-[10px] font-extrabold tracking-wide px-2.5 py-1 rounded-full shadow`}>
            {badge}
          </span>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 justify-center">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center text-2xl border-2 transition-colors ${
              i === selected ? "border-blue-500" : "border-transparent hover:border-gray-300"
            }`}
          >
            {img}
          </button>
        ))}
      </div>
    </div>
  );
}
