import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById, formatPrice, discount } from "@/lib/products";
import CheckoutForm from "@/components/CheckoutForm";
import { ShieldCheck, Lock, ChevronRight } from "lucide-react";

type Props = {
  searchParams: Promise<{ productId?: string; qty?: string }>;
};

export default async function CheckoutPage({ searchParams }: Props) {
  const { productId, qty: qtyParam } = await searchParams;
  const product = getProductById(Number(productId));
  if (!product) notFound();

  const qty = Math.max(1, Number(qtyParam) || 1);
  const subtotal = product.price * qty;
  const shipping = product.freeShipping ? 0 : 19.9;
  const total = subtotal + shipping;
  const disc = discount(product.originalPrice, product.price);
  const savings = (product.originalPrice - product.price) * qty;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Checkout Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-extrabold tracking-tight text-blue-700">
            mercado<span className="text-blue-900">shop</span>
          </Link>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Lock size={12} className="text-green-500" />
              <span>Ambiente seguro</span>
            </div>
            <div className="hidden sm:flex items-center gap-1">
              <ShieldCheck size={12} className="text-green-500" />
              <span>Compra protegida</span>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto px-4 pb-3">
          <div className="flex items-center gap-1 text-xs">
            {["Identificação", "Entrega", "Pagamento", "Confirmação"].map((step, i) => (
              <div key={step} className="flex items-center gap-1">
                {i > 0 && <ChevronRight size={10} className="text-gray-300" />}
                <span className={`px-2 py-0.5 rounded-full font-medium ${
                  i === 2 ? "bg-blue-600 text-white" : i < 2 ? "text-green-600" : "text-gray-400"
                }`}>
                  {i < 2 ? "✓ " : ""}{step}
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Form */}
          <div className="lg:col-span-2">
            <CheckoutForm />
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-4">
              <h2 className="font-semibold text-gray-800 mb-4">Resumo do pedido</h2>

              {/* Product */}
              <div className="flex gap-3 mb-4 pb-4 border-b border-gray-100">
                <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                  {product.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700 leading-snug line-clamp-2">{product.name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded">
                      -{disc}% OFF
                    </span>
                    <span className="text-xs text-gray-400">Qtd: {qty}</span>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal ({qty} {qty > 1 ? "itens" : "item"})</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Desconto ({disc}%)</span>
                  <span>- {formatPrice(savings)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Frete</span>
                  <span className={product.freeShipping ? "text-green-600 font-medium" : ""}>
                    {product.freeShipping ? "Grátis" : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-3 mb-4">
                <div className="flex justify-between font-bold text-gray-900 text-base">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">
                  ou {product.installments}x de {formatPrice(total / product.installments)} sem juros
                </p>
                <p className="text-xs text-blue-600 text-right font-medium mt-0.5">
                  {formatPrice(total * 0.95)} no Pix
                </p>
              </div>

              {/* Guarantees */}
              <div className="space-y-2 text-xs text-gray-500 border-t border-gray-100 pt-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={13} className="text-green-500 flex-shrink-0" />
                  <span>Compra 100% garantida</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm">🔄</span>
                  <span>Devolução grátis em 30 dias</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock size={13} className="text-green-500 flex-shrink-0" />
                  <span>Pagamento com SSL 256-bit</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
