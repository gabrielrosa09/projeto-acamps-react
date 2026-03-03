import { useState } from "react";
import { mascaraCPF, mascaraTelefone } from "../hooks/useMascara";

const inputClass =
  "p-4 rounded-xl bg-gray-800 border border-gray-700 transition-all w-full text-white placeholder-gray-500";
const textareaClass =
  "w-full p-4 rounded-xl bg-gray-800 border border-gray-700 transition-all resize-none text-white placeholder-gray-500";

const lotesInfo = {
  "1": { label: "1º Lote", preco: "R$ 297", valor: "R$ 297,00" },
  "2": { label: "2º Lote", preco: "R$ 347", valor: "R$ 347,00" },
  "3": { label: "3º Lote", preco: "R$ 397", valor: "R$ 397,00" },
};

export default function FormularioInscricao({ onSubmit }) {
  const [form, setForm] = useState({
    nome: "", email: "", cpf: "", telefone: "",
    dataNasc: "", bairro: "", alergia: "",
    restricaoAlimentar: "", medicacao: "", emergencia: "",
    lote: "1",
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { id, value } = e.target;
    if (id === "cpf") return setForm((f) => ({ ...f, cpf: mascaraCPF(value) }));
    if (id === "telefone") return setForm((f) => ({ ...f, telefone: mascaraTelefone(value) }));
    setForm((f) => ({ ...f, [id]: value }));
  }

  function handleLote(lote) {
    setForm((f) => ({ ...f, lote }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSubmit(form);
    }, 1200);
  }

  const loteAtual = lotesInfo[form.lote];

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-extrabold mb-2 text-center">Inscrição</h1>
      <p className="text-gray-400 text-center mb-10">
        Preencha seus dados para garantir sua vaga no Acamp&apos;s 2026
      </p>

      <form onSubmit={handleSubmit} className="space-y-8 bg-gray-900/60 border border-white/10 p-8 rounded-3xl backdrop-blur-xl">

        {/* DADOS PESSOAIS */}
        <div>
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <span className="bg-[#4bc5b6] text-black w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">1</span>
            Dados Pessoais
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input id="nome" type="text" placeholder="Nome completo *" value={form.nome}
              onChange={handleChange} className={inputClass} required />

            <input id="email" type="email" placeholder="E-mail *" value={form.email}
              onChange={handleChange} className={inputClass} required />

            <input id="cpf" type="text" placeholder="CPF *" value={form.cpf} maxLength={14}
              onChange={handleChange} className={inputClass} required />

            <input id="telefone" type="tel" placeholder="WhatsApp (com DDD) *" value={form.telefone} maxLength={15}
              onChange={handleChange} className={inputClass} required />

            <input id="dataNasc" type="date" value={form.dataNasc}
              onChange={handleChange} className={inputClass + " text-gray-300"} required />

            <input id="bairro" type="text" placeholder="Bairro / Cidade" value={form.bairro}
              onChange={handleChange} className={inputClass} />
          </div>
        </div>

        {/* SAÚDE */}
        <div>
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <span className="bg-pink-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">2</span>
            Saúde
          </h2>
          <div className="space-y-4">
            <textarea id="alergia" placeholder="Alguma alergia? (deixe em branco se não tiver)"
              value={form.alergia} onChange={handleChange} className={textareaClass} rows={2} />
            <textarea id="restricaoAlimentar" placeholder="Restrição alimentar?"
              value={form.restricaoAlimentar} onChange={handleChange} className={textareaClass} rows={2} />
            <textarea id="medicacao" placeholder="Doença crônica ou uso de medicação?"
              value={form.medicacao} onChange={handleChange} className={textareaClass} rows={2} />
          </div>
        </div>

        {/* EMERGÊNCIA */}
        <div>
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <span className="bg-yellow-400 text-black w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">3</span>
            Contato de Emergência
          </h2>
          <textarea id="emergencia" placeholder="Nome completo, telefone e grau de parentesco *"
            value={form.emergencia} onChange={handleChange} className={textareaClass} rows={3} required />
        </div>

        {/* LOTE */}
        <div>
          <h2 className="text-lg font-semibold mb-5 flex items-center gap-2">
            <span className="bg-[#2596be] text-white w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">4</span>
            Lote
          </h2>

          <div className="grid grid-cols-3 gap-4">
            {/* Lote 1 */}
            <button type="button" onClick={() => handleLote("1")}
              className={`p-5 rounded-2xl text-center transition-all hover:scale-105 border-2 ${
                form.lote === "1"
                  ? "border-[#4bc5b6] bg-[#4bc5b6]/10"
                  : "border-gray-700 bg-gray-800/50"
              }`}>
              <p className="text-xs text-gray-400 mb-1">1º Lote</p>
              <p className="text-2xl font-extrabold text-[#4bc5b6]">R$ 297</p>
            </button>

            {/* Lote 2 */}
            <button type="button" onClick={() => handleLote("2")}
              className={`relative p-5 rounded-2xl text-center transition-all hover:scale-105 border-2 ${
                form.lote === "2"
                  ? "border-[#f8dd6c] bg-[#f8dd6c]/10"
                  : "border-gray-700 bg-gray-800/50"
              }`}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f8dd6c] text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                POPULAR
              </div>
              <p className="text-xs text-gray-400 mb-1">2º Lote</p>
              <p className="text-2xl font-extrabold">R$ 347</p>
            </button>

            {/* Lote 3 */}
            <button type="button" onClick={() => handleLote("3")}
              className={`p-5 rounded-2xl text-center transition-all hover:scale-105 border-2 ${
                form.lote === "3"
                  ? "border-[#f8dd6c] bg-[#f8dd6c]/10"
                  : "border-gray-700 bg-gray-800/50"
              }`}>
              <p className="text-xs text-gray-400 mb-1">3º Lote</p>
              <p className="text-2xl font-extrabold text-[#f8dd6c]">R$ 397</p>
            </button>
          </div>

          <div className="mt-4 p-4 bg-gray-800 rounded-xl flex justify-between items-center">
            <span className="text-gray-400 text-sm">Valor a pagar:</span>
            <span className="text-xl font-bold text-[#4bc5b6]">{loteAtual.valor}</span>
          </div>
        </div>

        {/* TERMOS */}
        <div className="space-y-3">
          <label className="flex gap-3 items-start cursor-pointer">
            <input type="checkbox" required className="mt-1 accent-[#4bc5b6]" />
            <span className="text-gray-300 text-sm">
              Li e concordo com os termos e regulamento do Acamp&apos;s 2026.
            </span>
          </label>
          <label className="flex gap-3 items-start cursor-pointer">
            <input type="checkbox" required className="mt-1 accent-[#4bc5b6]" />
            <span className="text-gray-300 text-sm">
              Declaro que todas as informações acima são verdadeiras.
            </span>
          </label>
        </div>

        {/* BOTÃO */}
        <button type="submit" disabled={loading}
          className="w-full bg-gradient-to-r from-[#2596be] to-[#4bc5b6] py-5 rounded-full font-bold text-lg hover:scale-105 transition flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed">
          {loading ? (
            <><div className="spinner" /> Gerando PIX...</>
          ) : (
            "Ir para pagamento →"
          )}
        </button>

      </form>
    </div>
  );
}
