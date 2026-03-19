"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Star, ShoppingCart, Zap } from "lucide-react";
import { products, formatPrice, discount } from "@/lib/products";
import { useCart } from "@/context/CartContext";

const filters = ["Todos", "Eletrônicos", "Casa", "Moda", "Games", "Esportes", "Beleza"];

export default function ProductGrid() {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const { add, hasItem, getQty } = useCart();

  const filtered =
    activeFilter === "Todos"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const toggleWishlist = (id: number) =>
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Ofertas do dia <span className="text-red-500 text-sm font-normal">🔥 {filtered.length} produtos</span>
        </h2>
        <a href="#" className="text-sm text-blue-600 hover:underline font-medium">Ver todos</a>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === f
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {filtered.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden group">
            <Link href={`/produto/${product.id}`} className="block">
              {/* Image area */}
              <div className="relative bg-gray-50 p-4 flex items-center justify-center h-36">
                <span className="text-5xl group-hover:scale-110 transition-transform duration-200">
                  {product.image}
                </span>

                {product.badge && (
                  <span className={`absolute top-2 left-2 ${product.badgeColor} text-[9px] font-extrabold tracking-wide px-2 py-0.5 rounded-full shadow-sm`}>
                    {product.badge}
                  </span>
                )}

                <span className="absolute top-2 right-2 bg-emerald-500 text-white text-[9px] font-extrabold tracking-wide px-2 py-0.5 rounded-full shadow-sm">
                  -{discount(product.originalPrice, product.price)}%
                </span>
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="text-xs text-gray-700 leading-tight line-clamp-2 mb-2 h-8">{product.name}</p>

                <div className="flex items-center gap-1 mb-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={10}
                        className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200 fill-gray-200"}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400">({product.reviews.toLocaleString()})</span>
                </div>

                <p className="text-[10px] text-gray-400 line-through">{formatPrice(product.originalPrice)}</p>
                <p className="text-base font-bold text-gray-900">{formatPrice(product.price)}</p>
                <p className="text-[10px] text-gray-500">
                  em {product.installments}x {formatPrice(product.price / product.installments)} sem juros
                </p>

                {product.freeShipping && (
                  <div className="flex items-center gap-1 mt-1">
                    <Zap size={10} className="text-green-500" />
                    <span className="text-[10px] text-green-600 font-medium">Frete grátis</span>
                  </div>
                )}
              </div>
            </Link>

            {/* Actions (fora do Link) */}
            <div className="px-3 pb-3 flex gap-2">
              {hasItem(product.id) ? (
                <div className="flex-1 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg px-2 py-1">
                  <span className="text-xs text-blue-700 font-semibold flex items-center gap-1">
                    <ShoppingCart size={11} /> {getQty(product.id)} no carrinho
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => add(product)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-1.5 rounded-lg flex items-center justify-center gap-1 transition-colors"
                >
                  <ShoppingCart size={12} />
                  Adicionar
                </button>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-1.5 transition-colors"
              >
                <Heart
                  size={14}
                  className={wishlist.includes(product.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
