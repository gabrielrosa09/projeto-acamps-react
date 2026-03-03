import { useState } from "react";
import { useNavigate } from "react-router-dom";

const USERS = [
  { email: "admin@acamps.com",      password: "123", role: "admin" },
  { email: "financeiro@acamps.com", password: "123", role: "financeiro" },
  { email: "recepcao@acamps.com",   password: "123", role: "recepcao" },
];

export default function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    const user = USERS.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      setErro("Credenciais inválidas");
    }
  }

  return (
    <div className="bg-gray-950 flex items-center justify-center h-screen text-white">
      <div className="bg-gray-900 p-10 rounded-3xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center">Área Administrativa</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 mb-4 rounded bg-gray-800 text-white"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3 mb-6 rounded bg-gray-800 text-white"
            required
          />
          <button type="submit"
            className="w-full bg-purple-600 p-3 rounded font-bold hover:bg-purple-700 transition">
            Entrar
          </button>
        </form>

        {erro && <p className="text-red-500 mt-4 text-center">{erro}</p>}
      </div>
    </div>
  );
}
