"use client";

import { ShoppingCart, User, Search, MapPin, ChevronDown, Heart } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [search, setSearch] = useState("");
  const { totalItems } = useCart();

  return (
    <header className="bg-yellow-400 shadow-sm">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 py-3">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-extrabold text-blue-700 tracking-tight">
              mercado<span className="text-blue-900">shop</span>
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-2xl">
            <div className="flex">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar produtos, marcas e muito mais..."
                className="w-full px-4 py-2.5 text-sm rounded-l-sm outline-none border-0 bg-white"
              />
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-r-sm">
                <Search size={18} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <nav className="flex items-center gap-5 text-sm text-gray-800 ml-4">
            <a href="#" className="flex items-center gap-1 hover:text-blue-700 font-medium whitespace-nowrap">
              <User size={18} />
              <span className="hidden lg:inline">Entrar</span>
              <ChevronDown size={14} />
            </a>
            <a href="#" className="hover:text-blue-700 whitespace-nowrap hidden md:block">Minhas compras</a>
            <a href="#" className="hover:text-blue-700 relative">
              <Heart size={20} />
            </a>
            <Link href="/carrinho" className="hover:text-blue-700 relative">
              <ShoppingCart size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-700 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>

        {/* Sub nav */}
        <div className="flex items-center gap-6 pb-2 text-xs text-gray-700 overflow-x-auto">
          <a href="#" className="flex items-center gap-1 hover:text-blue-700 whitespace-nowrap">
            <MapPin size={12} /> Enviar para CEP 01310-100
          </a>
          <span className="text-gray-400">|</span>
          {["Ofertas do dia", "Cupons", "Supermercado", "Moda", "Eletrônicos", "Livros"].map((item) => (
            <a key={item} href="#" className="hover:text-blue-700 whitespace-nowrap font-medium">
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
