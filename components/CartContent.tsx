"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ChevronRight, Zap, ShieldCheck, Tag, X } from "lucide-react";
import { formatPrice, discount } from "@/lib/products";
import { useState } from "react";

export default function CartContent() {
  const { items, remove, setQty, subtotal, totalItems, clear } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  const shipping = subtotal > 299 ? 0 : 19.9;
  const couponDiscount = couponApplied ? subtotal * 0.1 : 0;
  const total = subtotal - couponDiscount + shipping;

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === "MERCADO10") {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError("Cupom inválido ou expirado");
      setCouponApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="max-w-5xl mx-auto px-4 py-16 flex flex-col items-center text-center gap-6">
        <div className="w-28 h-28 bg-blue-50 rounded-full flex items-center justify-center">
          <ShoppingBag size={52} className="text-blue-300" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Seu carrinho está vazio</h1>
          <p className="text-gray-400 text-sm">Adicione produtos para continuar comprando</p>
        </div>
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Explorar produtos
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-800">
          Meu carrinho <span className="text-gray-400 font-normal text-base">({totalItems} {totalItems === 1 ? "item" : "itens"})</span>
        </h1>
        <button onClick={clear} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
          <Trash2 size={13} /> Limpar carrinho
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {/* Free shipping bar */}
          {shipping > 0 && (
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <p className="text-sm text-gray-600 mb-2">
                Falta <span className="font-bold text-blue-600">{formatPrice(299 - subtotal)}</span> para frete grátis
              </p>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (subtotal / 299) * 100)}%` }}
                />
              </div>
            </div>
          )}

          {shipping === 0 && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-3 flex items-center gap-2">
              <Zap size={16} className="text-green-500 flex-shrink-0" />
              <p className="text-sm text-green-700 font-medium">Parabéns! Você ganhou frete grátis 🎉</p>
            </div>
          )}

          {/* Cart items */}
          {items.map((item) => {
            const disc = discount(item.product.originalPrice, item.product.price);
            return (
              <div key={item.product.id} className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex gap-4">
                  {/* Image */}
                  <Link href={`/produto/${item.product.id}`}>
                    <div className="w-20 h-20 bg-gray-50 rounded-xl flex items-center justify-center text-4xl flex-shrink-0 hover:bg-gray-100 transition-colors">
                      {item.product.image}
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/produto/${item.product.id}`}>
                        <p className="text-sm text-gray-800 leading-snug hover:text-blue-600 transition-colors line-clamp-2">
                          {item.product.name}
                        </p>
                      </Link>
                      <button
                        onClick={() => remove(item.product.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 mt-0.5"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      {item.product.badge && (
                        <span className={`${item.product.badgeColor} text-[9px] font-extrabold tracking-wide px-2 py-0.5 rounded-full`}>
                          {item.product.badge}
                        </span>
                      )}
                      <span className="text-[10px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded-full">
                        -{disc}%
                      </span>
                      {item.product.freeShipping && (
                        <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                          <Zap size={9} /> Frete grátis
                        </span>
                      )}
                    </div>

                    {/* Price + Qty */}
                    <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => setQty(item.product.id, item.qty - 1)}
                          className="px-2.5 py-1.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors disabled:opacity-30"
                          disabled={item.qty <= 1}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-3 py-1.5 text-sm font-semibold text-gray-800 border-x border-gray-200 min-w-[36px] text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => setQty(item.product.id, item.qty + 1)}
                          className="px-2.5 py-1.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors disabled:opacity-30"
                          disabled={item.qty >= item.product.stock}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="text-right">
                        {item.qty > 1 && (
                          <p className="text-[10px] text-gray-400">
                            {formatPrice(item.product.price)} cada
                          </p>
                        )}
                        <p className="text-base font-bold text-gray-900">
                          {formatPrice(item.product.price * item.qty)}
                        </p>
                        <p className="text-[10px] text-gray-400 line-through">
                          {formatPrice(item.product.originalPrice * item.qty)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Continue shopping */}
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium py-1"
          >
            ← Continuar comprando
          </Link>
        </div>

        {/* Summary */}
        <div className="space-y-3">
          {/* Coupon */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
              <Tag size={14} className="text-blue-500" /> Cupom de desconto
            </p>
            {couponApplied ? (
              <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <span className="text-sm text-green-700 font-semibold">MERCADO10 — 10% OFF</span>
                <button
                  onClick={() => { setCouponApplied(false); setCoupon(""); }}
                  className="text-green-500 hover:text-red-500 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => { setCoupon(e.target.value.toUpperCase()); setCouponError(""); }}
                  placeholder="Digite o cupom"
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
                  onKeyDown={(e) => e.key === "Enter" && handleCoupon()}
                />
                <button
                  onClick={handleCoupon}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  Aplicar
                </button>
              </div>
            )}
            {couponError && <p className="text-xs text-red-500 mt-1">{couponError}</p>}
            {!couponApplied && <p className="text-[10px] text-gray-400 mt-1">Tente: MERCADO10</p>}
          </div>

          {/* Order summary */}
          <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-4">
            <h2 className="font-semibold text-gray-800 mb-4">Resumo do pedido</h2>

            <div className="space-y-2.5 text-sm mb-4">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal ({totalItems} {totalItems === 1 ? "item" : "itens"})</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {couponApplied && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Cupom MERCADO10</span>
                  <span>- {formatPrice(couponDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Frete</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-medium">Grátis</span>
                ) : (
                  <span>{formatPrice(shipping)}</span>
                )}
              </div>

              <div className="flex justify-between text-green-600 text-xs font-medium pt-1">
                <span>Você economiza</span>
                <span>
                  {formatPrice(
                    items.reduce(
                      (s, i) => s + (i.product.originalPrice - i.product.price) * i.qty,
                      0
                    ) + couponDiscount
                  )}
                </span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 mb-5">
              <div className="flex justify-between font-bold text-gray-900 text-lg">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-gray-400 text-right mt-0.5">
                ou 12x de {formatPrice(total / 12)} sem juros
              </p>
              <p className="text-xs text-blue-600 text-right font-medium mt-0.5">
                {formatPrice(total * 0.95)} no Pix
              </p>
            </div>

            <Link
              href={`/checkout?productId=${items[0]?.product.id}&qty=${items[0]?.qty}`}
              className="block w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3.5 rounded-xl text-center transition-colors flex items-center justify-center gap-2"
            >
              Finalizar compra <ChevronRight size={16} />
            </Link>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={13} className="text-green-500" />
                <span>Pagamento 100% seguro</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>🔄</span>
                <span>Devolução grátis em 30 dias</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
