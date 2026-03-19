"use client";

import { useState } from "react";
import { ShoppingCart, Zap, Heart, Share2, Minus, Plus } from "lucide-react";
import { Product, formatPrice } from "@/lib/products";
import AuthModal from "./AuthModal";
import { useCart } from "@/context/CartContext";

export default function ProductActions({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wished, setWished] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const { add } = useCart();

  const handleAddToCart = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const checkoutParams = `productId=${product.id}&qty=${qty}`;

  return (
    <>
      <div className="flex flex-col gap-4">
        {/* Stock warning */}
        {product.stock <= 10 && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg px-3 py-2">
            <p className="text-xs text-orange-700 font-medium">
              ⚠️ Restam apenas <span className="font-bold">{product.stock} unidades</span>
            </p>
          </div>
        )}

        {/* Quantity */}
        <div>
          <p className="text-sm text-gray-500 mb-2">Quantidade</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40"
              disabled={qty === 1}
            >
              <Minus size={14} />
            </button>
            <span className="text-base font-semibold w-6 text-center">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40"
              disabled={qty === product.stock}
            >
              <Plus size={14} />
            </button>
            <span className="text-xs text-gray-400">({product.stock} disponíveis)</span>
          </div>
        </div>

        {/* Total */}
        {qty > 1 && (
          <div className="bg-gray-50 rounded-lg px-3 py-2">
            <p className="text-xs text-gray-500">Total ({qty} unidades)</p>
            <p className="text-lg font-bold text-gray-900">{formatPrice(product.price * qty)}</p>
          </div>
        )}

        {/* Buy buttons */}
        <div className="space-y-2">
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
              added ? "bg-green-500 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            <ShoppingCart size={16} />
            {added ? "Adicionado ao carrinho! ✓" : "Adicionar ao carrinho"}
          </button>

          <button
            onClick={() => setShowAuth(true)}
            className="w-full py-3 rounded-xl font-semibold text-sm bg-yellow-400 hover:bg-yellow-500 text-gray-900 flex items-center justify-center gap-2 transition-colors"
          >
            <Zap size={16} />
            Comprar agora
          </button>
        </div>

        {/* Secondary actions */}
        <div className="flex gap-2">
          <button
            onClick={() => setWished((w) => !w)}
            className={`flex-1 py-2 rounded-xl border text-sm font-medium flex items-center justify-center gap-1.5 transition-colors ${
              wished ? "border-red-300 bg-red-50 text-red-500" : "border-gray-200 hover:bg-gray-50 text-gray-600"
            }`}
          >
            <Heart size={14} className={wished ? "fill-red-500" : ""} />
            {wished ? "Salvo" : "Salvar"}
          </button>
          <button className="flex-1 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-sm font-medium flex items-center justify-center gap-1.5 transition-colors">
            <Share2 size={14} />
            Compartilhar
          </button>
        </div>

        {/* Guarantees */}
        <div className="border-t border-gray-100 pt-4 space-y-2">
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <span className="text-base">🔒</span>
            <span>Pagamento seguro com criptografia SSL</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <span className="text-base">📦</span>
            <span>Embalagem discreta e protegida</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <span className="text-base">🏆</span>
            <span>Produto original com nota fiscal</span>
          </div>
        </div>
      </div>

      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} checkoutParams={checkoutParams} />
      )}
    </>
  );
}
