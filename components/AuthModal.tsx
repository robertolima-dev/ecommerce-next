"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";

type Tab = "login" | "cadastro";

type Props = {
  onClose: () => void;
  checkoutParams: string;
};

export default function AuthModal({ onClose, checkoutParams }: Props) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (tab === "cadastro" && !form.name.trim()) errs.name = "Informe seu nome";
    if (!form.email.includes("@")) errs.email = "E-mail inválido";
    if (form.password.length < 4) errs.password = "Mínimo 4 caracteres";
    if (tab === "cadastro" && form.password !== form.confirm) errs.confirm = "Senhas não conferem";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      router.push(`/checkout?${checkoutParams}`);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5 text-white">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white">
            <X size={20} />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-extrabold tracking-tight">mercado<span className="text-yellow-300">shop</span></span>
          </div>
          <p className="text-sm text-blue-100">
            {tab === "login" ? "Entre para finalizar sua compra" : "Crie sua conta e compre agora"}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          {(["login", "cadastro"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setErrors({}); }}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                tab === t
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {t === "login" ? "Entrar" : "Criar conta"}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {tab === "cadastro" && (
            <Field
              label="Nome completo"
              type="text"
              value={form.name}
              onChange={(v) => set("name", v)}
              placeholder="Seu nome"
              error={errors.name}
            />
          )}

          <Field
            label="E-mail"
            type="email"
            value={form.email}
            onChange={(v) => set("email", v)}
            placeholder="seu@email.com"
            error={errors.email}
          />

          <div className="relative">
            <Field
              label="Senha"
              type={showPass ? "text" : "password"}
              value={form.password}
              onChange={(v) => set("password", v)}
              placeholder={tab === "login" ? "Sua senha" : "Crie uma senha"}
              error={errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
            >
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {tab === "cadastro" && (
            <Field
              label="Confirmar senha"
              type="password"
              value={form.confirm}
              onChange={(v) => set("confirm", v)}
              placeholder="Repita a senha"
              error={errors.confirm}
            />
          )}

          {tab === "login" && (
            <div className="text-right">
              <button type="button" className="text-xs text-blue-600 hover:underline">
                Esqueci minha senha
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> Verificando...</>
            ) : (
              tab === "login" ? "Entrar e continuar" : "Criar conta e continuar"
            )}
          </button>

          <div className="flex items-center gap-2 text-xs text-gray-400 justify-center pt-1">
            <ShieldCheck size={13} />
            <span>Seus dados estão protegidos com criptografia SSL</span>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label, type, value, onChange, placeholder, error,
}: {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  error?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors ${
          error ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-400"
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
