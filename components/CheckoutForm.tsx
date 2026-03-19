"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, QrCode, FileText, ChevronDown, Loader2, CheckCircle2 } from "lucide-react";

type PayMethod = "credit" | "pix" | "boleto";

export default function CheckoutForm() {
  const router = useRouter();
  const [step, setStep] = useState<"address" | "payment" | "done">("address");
  const [loading, setLoading] = useState(false);
  const [payMethod, setPayMethod] = useState<PayMethod>("credit");

  const [address, setAddress] = useState({
    cep: "", street: "", number: "", complement: "", neighborhood: "", city: "", state: "",
  });
  const [card, setCard] = useState({
    number: "", name: "", expiry: "", cvv: "", installments: "1",
  });

  const setAddr = (k: string, v: string) => setAddress((a) => ({ ...a, [k]: v }));
  const setCardField = (k: string, v: string) => setCard((c) => ({ ...c, [k]: v }));

  const formatCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v: string) =>
    v.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");

  const handleAddressNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("done");
    }, 2000);
  };

  if (step === "done") {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-10 flex flex-col items-center text-center gap-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 size={48} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Pedido confirmado!</h2>
        <p className="text-gray-500 text-sm max-w-sm">
          Seu pedido foi recebido com sucesso. Você receberá um e-mail com os detalhes e o código de rastreamento.
        </p>
        <div className="bg-gray-50 rounded-xl px-6 py-4 w-full">
          <p className="text-xs text-gray-400 mb-1">Número do pedido</p>
          <p className="text-lg font-bold text-blue-600">#MS-{Math.floor(10000 + Math.random() * 90000)}</p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Continuar comprando
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {/* Address */}
      <div className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all ${step === "payment" ? "opacity-60" : ""}`}>
        <div
          className="flex items-center justify-between px-6 py-4 border-b border-gray-100 cursor-pointer"
          onClick={() => step === "payment" && setStep("address")}
        >
          <div className="flex items-center gap-3">
            <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${step === "payment" ? "bg-green-500 text-white" : "bg-blue-600 text-white"}`}>
              {step === "payment" ? "✓" : "1"}
            </span>
            <h2 className="font-semibold text-gray-800">Endereço de entrega</h2>
          </div>
          {step === "payment" && (
            <span className="text-xs text-blue-600 hover:underline">Editar</span>
          )}
        </div>

        {step === "address" && (
          <form onSubmit={handleAddressNext} className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="CEP" placeholder="00000-000" value={address.cep}
                onChange={(v) => setAddr("cep", v.replace(/\D/g, "").slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2"))}
                className="col-span-1" required />
              <div />
            </div>
            <FormField label="Rua / Avenida" placeholder="Nome da rua" value={address.street}
              onChange={(v) => setAddr("street", v)} required />
            <div className="grid grid-cols-3 gap-4">
              <FormField label="Número" placeholder="123" value={address.number}
                onChange={(v) => setAddr("number", v)} required />
              <FormField label="Complemento" placeholder="Apto, Bloco..." value={address.complement}
                onChange={(v) => setAddr("complement", v)} className="col-span-2" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Bairro" placeholder="Bairro" value={address.neighborhood}
                onChange={(v) => setAddr("neighborhood", v)} required />
              <FormField label="Cidade" placeholder="Cidade" value={address.city}
                onChange={(v) => setAddr("city", v)} required />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Estado *</label>
                <div className="relative">
                  <select
                    value={address.state}
                    onChange={(e) => setAddr("state", e.target.value)}
                    required
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm appearance-none outline-none focus:border-blue-400 bg-white"
                  >
                    <option value="">UF</option>
                    {["AC","AL","AM","AP","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"].map(uf => (
                      <option key={uf} value={uf}>{uf}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors">
              Continuar para pagamento
            </button>
          </form>
        )}
      </div>

      {/* Payment */}
      {step === "payment" && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
            <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">2</span>
            <h2 className="font-semibold text-gray-800">Forma de pagamento</h2>
          </div>

          <div className="p-6 space-y-5">
            {/* Method tabs */}
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: "credit", label: "Cartão", icon: CreditCard },
                { id: "pix", label: "Pix", icon: QrCode },
                { id: "boleto", label: "Boleto", icon: FileText },
              ] as { id: PayMethod; label: string; icon: React.ElementType }[]).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setPayMethod(id)}
                  className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    payMethod === id
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  }`}
                >
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFinish} className="space-y-4">
              {payMethod === "credit" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Número do cartão</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={card.number}
                        onChange={(e) => setCardField("number", formatCard(e.target.value))}
                        placeholder="0000 0000 0000 0000"
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 pr-12"
                        required
                      />
                      <CreditCard size={16} className="absolute right-3 top-3 text-gray-400" />
                    </div>
                  </div>
                  <FormField label="Nome no cartão" placeholder="NOME SOBRENOME" value={card.name}
                    onChange={(v) => setCardField("name", v.toUpperCase())} required />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Validade" placeholder="MM/AA" value={card.expiry}
                      onChange={(v) => setCardField("expiry", formatExpiry(v))} required />
                    <FormField label="CVV" placeholder="000" value={card.cvv}
                      onChange={(v) => setCardField("cvv", v.replace(/\D/g, "").slice(0, 4))} required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Parcelas</label>
                    <div className="relative">
                      <select
                        value={card.installments}
                        onChange={(e) => setCardField("installments", e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm appearance-none outline-none focus:border-blue-400 bg-white"
                      >
                        {[1,2,3,4,5,6,8,10,12].map((n) => (
                          <option key={n} value={n}>
                            {n}x — sem juros
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </>
              )}

              {payMethod === "pix" && (
                <div className="flex flex-col items-center gap-4 py-4">
                  <div className="w-40 h-40 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <QrCode size={64} className="text-gray-400 mx-auto" />
                      <p className="text-[10px] text-gray-400 mt-1">QR Code</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Pague com Pix</p>
                    <p className="text-xs text-gray-500">Aprovação instantânea · 5% de desconto</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 w-full text-center">
                    <p className="text-[10px] text-gray-400 mb-1">Chave Pix</p>
                    <p className="text-xs font-mono font-medium text-gray-700 break-all">
                      00020126580014br.gov.bcb.pix0136mock-key-12345
                    </p>
                  </div>
                </div>
              )}

              {payMethod === "boleto" && (
                <div className="flex flex-col items-center gap-4 py-4 text-center">
                  <FileText size={48} className="text-gray-400" />
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Boleto bancário</p>
                    <p className="text-xs text-gray-500">Vencimento em 3 dias úteis · Sem acréscimos</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 w-full">
                    <p className="text-[10px] text-gray-400 mb-1">Linha digitável (mock)</p>
                    <p className="text-xs font-mono text-gray-600">34191.09008 12345.678901 23456.789012 3 00010000000000</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70 text-base"
              >
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> Processando pagamento...</>
                ) : (
                  <><CheckCircle2 size={18} /> Finalizar compra</>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
                <span>🔒</span> Seus dados estão protegidos com criptografia SSL 256-bit
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function FormField({
  label, placeholder, value, onChange, required, className = "",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-gray-600 mb-1">
        {label} {required && <span className="text-gray-400 font-normal">*</span>}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-blue-400 transition-colors"
      />
    </div>
  );
}
