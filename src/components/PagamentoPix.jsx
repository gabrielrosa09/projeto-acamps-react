import { useState } from "react";
import { useTimer } from "../hooks/useTimer";

const MOCK_PIX_CODE =
  "00020126580014br.gov.bcb.pix0136demo-chave-pix-acamps-2026@mock.com5204000053039865802BR5925Acamp's 2026 Inscricao6009SAO PAULO62070503***6304ABCD";
const MOCK_QR_URL =
  "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
  encodeURIComponent(MOCK_PIX_CODE);

const lotesInfo = {
  "1": { nome: "1º Lote", valor: 297 },
  "2": { nome: "2º Lote", valor: 347 },
  "3": { nome: "3º Lote", valor: 397 },
};

export default function PagamentoPix({ dadosFormulario, paymentId, onConfirmar }) {
  const [copiado, setCopiado] = useState(false);
  const { display, expirado, parar } = useTimer(30 * 60, true);

  const loteInfo = lotesInfo[dadosFormulario.lote];

  function copiarPix() {
    navigator.clipboard.writeText(MOCK_PIX_CODE).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 3000);
    });
  }

  function handleConfirmar() {
    parar();
    onConfirmar();
  }

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-extrabold mb-2 text-center">Pague com PIX</h1>
      <p className="text-gray-400 text-center mb-8">Escaneie o QR Code ou copie o código PIX</p>

      {/* TIMER */}
      <div className="bg-gray-900 border border-white/10 rounded-2xl p-4 mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Tempo para pagar</span>
          <span className={`font-bold ${expirado ? "text-red-400" : "text-[#f8dd6c]"}`}>
            {expirado ? "Expirado" : display}
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
          <div className={`h-full bg-[#f8dd6c] rounded-full ${!expirado ? "timer-bar" : "w-0"}`} />
        </div>
      </div>

      {/* QR CODE + DADOS */}
      <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-8 text-center">

        {/* QR CODE */}
        <div className="relative inline-block mb-6">
          <div className="bg-white p-4 rounded-2xl inline-block">
            <img src={MOCK_QR_URL} alt="QR Code PIX" className="w-48 h-48 object-contain" />
          </div>
        </div>

        {/* RESUMO */}
        <div className="bg-gray-800 rounded-2xl p-5 mb-6 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Nome</span>
            <span className="font-semibold text-sm">{dadosFormulario.nome}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Lote</span>
            <span className="font-semibold text-sm">{loteInfo.nome}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Valor</span>
            <span className="font-bold text-[#4bc5b6]">
              R$ {loteInfo.valor.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">ID do pagamento</span>
            <span className="font-mono text-xs text-gray-300">#{paymentId}</span>
          </div>
        </div>

        {/* COPIA E COLA */}
        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-3">Ou copie o código PIX:</p>
          <div className="flex gap-2">
            <input type="text" readOnly value={MOCK_PIX_CODE}
              className="flex-1 p-3 bg-gray-800 border border-gray-700 rounded-xl text-xs text-gray-300 font-mono" />
            <button onClick={copiarPix}
              className="bg-[#4bc5b6] text-black px-4 rounded-xl font-bold text-sm hover:bg-[#3ab0a1] transition whitespace-nowrap">
              Copiar
            </button>
          </div>
          {copiado && (
            <p className="text-green-400 text-xs mt-2">✔ Código copiado!</p>
          )}
        </div>

        {/* AGUARDANDO */}
        <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
          <div className="spinner" />
          <span>Aguardando confirmação do pagamento...</span>
        </div>

        {/* BOTÃO MOCK DEV */}
        <button onClick={handleConfirmar}
          className="mt-6 w-full border border-dashed border-gray-600 text-gray-500 hover:text-white hover:border-gray-400 py-3 rounded-xl text-sm transition">
          [DEV] Simular pagamento confirmado
        </button>

        <p className="text-xs text-gray-600 mt-4">
          O pagamento é confirmado automaticamente em até 1 minuto após o PIX.<br />
          Não feche esta página.
        </p>
      </div>
    </div>
  );
}
