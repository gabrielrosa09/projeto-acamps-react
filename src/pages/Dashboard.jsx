import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CONTEUDO = {
  admin: (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-xl font-bold">Total Inscritos</h2>
        <p className="text-3xl mt-4">152</p>
      </div>
      <div className="bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-xl font-bold">Valor Arrecadado</h2>
        <p className="text-3xl mt-4">R$ 48.350</p>
      </div>
      <div className="bg-gray-900 p-6 rounded-2xl">
        <h2 className="text-xl font-bold">Lote Atual</h2>
        <p className="text-3xl mt-4">2º Lote</p>
      </div>
    </div>
  ),
  financeiro: (
    <div className="bg-gray-900 p-6 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Pagamentos</h2>
      <p>✔ 130 pagos</p>
      <p>⏳ 22 pendentes</p>
    </div>
  ),
  recepcao: (
    <div className="bg-gray-900 p-6 rounded-2xl">
      <h2 className="text-xl font-bold mb-4">Lista de Presença</h2>
      <p>Visualização liberada para check-in.</p>
    </div>
  ),
};

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) navigate("/admin");
  }, []);

  function logout() {
    localStorage.removeItem("user");
    navigate("/admin");
  }

  if (!user) return null;

  return (
    <div className="bg-gray-950 text-white min-h-screen">
      <div className="p-8">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold">Dashboard Acamp&apos;s</h1>
          <button onClick={logout}
            className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition">
            Sair
          </button>
        </div>

        {CONTEUDO[user.role] ?? (
          <p className="text-gray-400">Perfil sem conteúdo definido.</p>
        )}
      </div>
    </div>
  );
}
