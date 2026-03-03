import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import StepIndicator from "../components/StepIndicator";
import FormularioInscricao from "../components/FormularioInscricao";
import PagamentoPix from "../components/PagamentoPix";
import Confirmacao from "../components/Confirmacao";

function gerarPaymentId() {
  return "MOCK-" + Math.random().toString(36).slice(2, 10).toUpperCase();
}

export default function Inscricao() {
  const [step, setStep] = useState(1);
  const [dadosFormulario, setDadosFormulario] = useState(null);
  const paymentIdRef = useRef(gerarPaymentId());

  function handleFormSubmit(dados) {
    setDadosFormulario(dados);
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleConfirmar() {
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="bg-gray-950 text-white min-h-screen">

      {/* HEADER */}
      <div className="bg-gray-950 border-b border-white/10 py-5 px-6 flex items-center gap-4 sticky top-0 z-50 backdrop-blur-xl">
        <Link to="/" className="text-gray-400 hover:text-white transition text-sm">← Voltar</Link>
        <span className="text-gray-600">|</span>
        <span className="font-bold text-[#4bc5b6]">Acamp&apos;s 2026</span>
        <span className="ml-auto text-xs text-gray-500">Site seguro 🔒</span>
      </div>

      {/* STEPS INDICATOR */}
      <div className="max-w-3xl mx-auto px-6 pt-10">
        <StepIndicator currentStep={step} />
      </div>

      {/* CONTEÚDO */}
      <div className="max-w-3xl mx-auto px-6 pb-20">
        {step === 1 && (
          <FormularioInscricao onSubmit={handleFormSubmit} />
        )}
        {step === 2 && dadosFormulario && (
          <PagamentoPix
            dadosFormulario={dadosFormulario}
            paymentId={paymentIdRef.current}
            onConfirmar={handleConfirmar}
          />
        )}
        {step === 3 && dadosFormulario && (
          <Confirmacao
            dadosFormulario={dadosFormulario}
            paymentId={paymentIdRef.current}
          />
        )}
      </div>

    </div>
  );
}
