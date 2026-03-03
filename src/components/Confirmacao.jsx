const lotesInfo = {
  "1": { nome: "1º Lote", valor: 297 },
  "2": { nome: "2º Lote", valor: 347 },
  "3": { nome: "3º Lote", valor: 397 },
};

export default function Confirmacao({ dadosFormulario, paymentId }) {
  const loteInfo = lotesInfo[dadosFormulario.lote];

  return (
    <div className="fade-in text-center">

      <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
        <div className="pulse-ring w-24 h-24 rounded-full bg-[#4bc5b6]/20 absolute" />
        <div className="text-5xl relative z-10">✅</div>
      </div>

      <h1 className="text-3xl font-extrabold mb-3">Inscrição confirmada!</h1>
      <p className="text-gray-400 mb-10">
        Seu pagamento foi aprovado. Guarde o número do protocolo abaixo.
      </p>

      <div className="bg-gray-900/60 border border-white/10 rounded-3xl p-8 text-left space-y-4 mb-8">
        <div className="flex justify-between">
          <span className="text-gray-400">Protocolo</span>
          <span className="font-mono font-bold text-[#4bc5b6]">ACP-{paymentId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Nome</span>
          <span className="font-semibold">{dadosFormulario.nome}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Lote</span>
          <span className="font-semibold">{loteInfo.nome}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-400">Valor pago</span>
          <span className="font-bold text-green-400">
            R$ {loteInfo.valor.toFixed(2).replace(".", ",")}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-8">
        Em breve você receberá mais informações sobre o acampamento por e-mail e WhatsApp.
      </p>

      <a href="/"
        className="inline-block bg-gradient-to-r from-[#2596be] to-[#4bc5b6] px-10 py-4 rounded-full font-bold hover:scale-105 transition">
        Voltar à página inicial
      </a>
    </div>
  );
}
