import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductImages from "@/components/ProductImages";
import ProductActions from "@/components/ProductActions";
import { getProductById, formatPrice, discount } from "@/lib/products";
import { Star, Zap, ShieldCheck, Truck, RotateCcw, ChevronRight } from "lucide-react";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) notFound();

  const disc = discount(product.originalPrice, product.price);
  const installmentPrice = formatPrice(product.price / product.installments);

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-blue-600">Início</Link>
          <ChevronRight size={12} />
          <Link href="/" className="hover:text-blue-600">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-gray-700 line-clamp-1">{product.name}</span>
        </nav>

        {/* Main card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">

            {/* Images */}
            <div className="lg:col-span-1 p-6 border-b md:border-b-0 md:border-r border-gray-100">
              <ProductImages images={product.images} badge={product.badge} badgeColor={product.badgeColor} />
            </div>

            {/* Info */}
            <div className="lg:col-span-1 p-6 border-b lg:border-b-0 lg:border-r border-gray-100">
              {/* Title */}
              {product.badge && (
                <span className={`inline-block ${product.badgeColor} text-[10px] font-extrabold tracking-wide px-2.5 py-1 rounded-full shadow-sm mb-2`}>
                  {product.badge}
                </span>
              )}
              <h1 className="text-xl font-semibold text-gray-900 leading-snug mb-1">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews.toLocaleString()} avaliações)</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded">
                    -{disc}% OFF
                  </span>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-1">
                  {formatPrice(product.price)}
                </p>
                <p className="text-sm text-gray-500">
                  em{" "}
                  <span className="font-semibold text-gray-700">
                    {product.installments}x {installmentPrice}
                  </span>{" "}
                  sem juros no cartão
                </p>
                <p className="text-sm text-blue-600 font-medium mt-1">
                  ou {formatPrice(product.price * 0.95)} no Pix (5% OFF)
                </p>
              </div>

              {/* Shipping */}
              <div className="space-y-2 mb-4">
                {product.freeShipping ? (
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Zap size={16} className="flex-shrink-0" />
                    <span className="font-medium">Frete grátis</span>
                    <span className="text-gray-500 font-normal">— chega amanhã</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Truck size={16} className="flex-shrink-0 text-gray-400" />
                    <span>Calcule o frete no checkout</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <RotateCcw size={14} className="flex-shrink-0" />
                  <span>Devolução grátis em até 30 dias</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <ShieldCheck size={14} className="flex-shrink-0" />
                  <span>Compra garantida — receba ou devolvemos o dinheiro</span>
                </div>
              </div>

              {/* Seller */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500 mb-1">Vendido por</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                    {product.seller[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">
                      {product.seller}
                    </p>
                    <div className="flex items-center gap-1">
                      <Star size={10} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-gray-500">{product.sellerReputation} · Reputação excelente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="lg:col-span-1 p-6">
              <ProductActions product={product} />
            </div>
          </div>
        </div>

        {/* Description + Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Description */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Descrição do produto</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Specs */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Especificações técnicas</h2>
              <div className="divide-y divide-gray-100">
                {product.specs.map((spec, i) => (
                  <div key={i} className={`flex py-3 text-sm ${i % 2 === 0 ? "bg-gray-50 -mx-6 px-6" : ""}`}>
                    <span className="w-1/2 text-gray-500 font-medium">{spec.label}</span>
                    <span className="w-1/2 text-gray-800">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reviews summary */}
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Avaliações</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="text-center">
                <p className="text-5xl font-bold text-gray-900">{product.rating}</p>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-1">{product.reviews.toLocaleString()} avaliações</p>
              </div>
              <div className="flex-1 space-y-1">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct = star === 5 ? 72 : star === 4 ? 18 : star === 3 ? 6 : star === 2 ? 2 : 2;
                  return (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="text-gray-500 w-3">{star}</span>
                      <Star size={10} className="fill-yellow-400 text-yellow-400" />
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-yellow-400 h-full rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-gray-400 w-6 text-right">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sample reviews */}
            <div className="space-y-4 border-t border-gray-100 pt-4">
              {[
                { user: "João S.", comment: "Produto excelente, chegou rápido e bem embalado. Recomendo!", stars: 5 },
                { user: "Maria L.", comment: "Muito bom, superou minhas expectativas. Qualidade ótima.", stars: 5 },
                { user: "Carlos M.", comment: "Bom produto, mas a entrega demorou um pouco mais.", stars: 4 },
              ].map((r, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-xs font-bold">
                      {r.user[0]}
                    </div>
                    <span className="text-xs font-medium text-gray-700">{r.user}</span>
                    <div className="flex ml-auto">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={10} className={j < r.stars ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
