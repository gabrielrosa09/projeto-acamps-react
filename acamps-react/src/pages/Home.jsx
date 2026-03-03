import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useCountdown } from "../hooks/useCountdown";

const EVENT_DATE = "July 20, 2026 08:00:00";

export default function Home() {
  const timeLeft = useCountdown(EVENT_DATE);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  function handleMouseMove(e) {
    setMousePos({ x: e.clientX, y: e.clientY });
  }

  return (
    <div className="bg-gray-950 text-white">

      {/* ── HERO ── */}
      <section className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden">

        <div className="absolute inset-0">
          <img src="/images/background-acamps.jpg" alt=""
            className="w-full h-full object-cover scale-110 animate-pulse" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90" />
        </div>

        <div className="absolute w-[600px] h-[600px] bg-[#2596be]/30 rounded-full blur-3xl top-[-200px] left-[-200px] animate-pulse" />
        <div className="absolute w-[600px] h-[600px] bg-[#4bc5b6]/30 rounded-full blur-3xl bottom-[-200px] right-[-200px] animate-pulse" />

        <div className="relative z-10 max-w-5xl" data-aos="fade-up">
          <p className="uppercase tracking-widest text-[#4bc5b6] mb-4 text-sm">
            O maior acampamento jovem do ano
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#4bc5b6] via-[#2596be] to-[#f8dd6c] bg-clip-text text-transparent">
              Acamp&apos;s 2026
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-10 text-gray-300">
            5 dias que podem transformar o rumo da sua vida.
          </p>

          {/* CONTADOR */}
          {timeLeft ? (
            <div className="flex justify-center gap-6 mb-12 text-center">
              {[
                { valor: timeLeft.days,    label: "Dias" },
                { valor: timeLeft.hours,   label: "Horas" },
                { valor: timeLeft.minutes, label: "Min" },
                { valor: timeLeft.seconds, label: "Seg" },
              ].map(({ valor, label }) => (
                <div key={label}>
                  <p className="text-4xl font-extrabold text-[#f8dd6c]">{valor}</p>
                  <span className="text-gray-400 text-sm">{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-2xl font-bold text-[#f8dd6c] mb-12">O ACAMP&apos;S COMEÇOU 🔥</p>
          )}

          <Link to="/inscricao"
            className="bg-gradient-to-r from-[#2596be] to-[#4bc5b6] px-12 py-5 rounded-full text-lg font-bold hover:scale-105 transition shadow-lg inline-block">
            GARANTIR MINHA VAGA
          </Link>

          <p className="mt-6 text-gray-500 text-sm">Prepare-se. Deus vai fazer algo novo.</p>
        </div>
      </section>

      {/* ── SOBRE ── */}
      <section className="relative py-32 overflow-hidden text-white">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0f172a] via-[#12263f] to-[#0a0f1f]" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#2596be] opacity-20 blur-[120px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#4bc5b6] opacity-20 blur-[140px] rounded-full" />

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <h2 data-aos="fade-up"
            className="text-5xl md:text-6xl font-bold mb-10 leading-tight">
            <span className="bg-gradient-to-r from-[#4bc5b6] via-[#2596be] to-[#f8dd6c] bg-clip-text text-transparent">
              Muito mais que um acampamento.
            </span>
          </h2>

          <p data-aos="fade-up" data-aos-delay="200"
            className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            O Acamp&apos;s é uma experiência intensa de alegria, aventura e encontro com Deus.
            Jovens de diversas cidades se reúnem para viver dias inesquecíveis
            de esportes, shows e espiritualidade.
          </p>

          <div data-aos="fade-up" data-aos-delay="400"
            className="mt-20 grid md:grid-cols-3 gap-8">
            {[
              { emoji: "🔥", title: "Alegria",   color: "#4bc5b6", desc: "Uma atmosfera viva, vibrante e cheia de propósito." },
              { emoji: "⚡", title: "Aventura",  color: "#2596be", desc: "Esportes, desafios e momentos que marcam a história." },
              { emoji: "✨", title: "Encontro",  color: "#f8dd6c", desc: "Um tempo real de experiência com Deus." },
            ].map(({ emoji, title, color, desc }) => (
              <div key={title}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:scale-105 transition duration-500">
                <h3 className="text-2xl font-semibold mb-4" style={{ color }}>{emoji} {title}</h3>
                <p className="text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VÍDEO ── */}
      <section
        className="relative py-28 overflow-hidden text-white"
        onMouseMove={handleMouseMove}
      >
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#0a0f1f] animate-gradient" />

        {/* Efeito luz dinâmica */}
        <div className="pointer-events-none absolute inset-0 -z-10 transition-none" style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(75,197,182,0.15), transparent 80%)`
        }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h2 data-aos="fade-up"
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-[#4bc5b6] to-[#f8dd6c] bg-clip-text text-transparent">
            Reviva o que Deus fez
          </h2>

          <p data-aos="fade-up" data-aos-delay="100"
            className="text-gray-300 mb-14 text-lg max-w-2xl mx-auto">
            Veja como foi a última edição do Acamp&apos;s e prepare-se para viver algo ainda maior em 2026.
          </p>

          <div data-aos="zoom-in" className="relative group max-w-5xl mx-auto aspect-video">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2596be] via-[#4bc5b6] to-[#f8dd6c] rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition duration-700" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <video controls className="w-full h-full object-cover">
                <source src="/video/video-acamps.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIÊNCIA ── */}
      <section className="relative py-32 overflow-hidden text-white">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0f172a] via-[#132a45] to-[#0a0f1f] animate-gradient" />
        <div className="absolute top-10 left-0 w-96 h-96 bg-[#2596be] opacity-20 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#4bc5b6] opacity-20 blur-[160px] rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <h2 data-aos="fade-up"
            className="text-5xl md:text-6xl font-bold text-center mb-20">
            <span className="bg-gradient-to-r from-[#4bc5b6] via-[#2596be] to-[#f8dd6c] bg-clip-text text-transparent">
              A Experiência
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { emoji: "🔥", title: "Aventuras",         color: "#4bc5b6", glow: "rgba(37,150,190,0.3)",   delay: "0",   desc: "Gincanas, competições e desafios que despertam coragem, espírito de equipe e memórias inesquecíveis." },
              { emoji: "🎶", title: "Shows",              color: "#2596be", glow: "rgba(75,197,182,0.3)",   delay: "200", desc: "Noites temáticas, música vibrante e momentos de celebração que unem todos em uma mesma atmosfera." },
              { emoji: "🙏", title: "Encontro com Deus", color: "#f8dd6c", glow: "rgba(248,221,108,0.3)", delay: "400", desc: "Missa, adoração e momentos profundos de transformação que marcam para sempre o coração." },
            ].map(({ emoji, title, color, glow, delay, desc }) => (
              <div key={title} data-aos="fade-up" data-aos-delay={delay}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl transition duration-500 hover:-translate-y-4"
                style={{ "--glow": glow }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = `0 0 60px ${glow}`}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <div className="text-5xl mb-6">{emoji}</div>
                <h3 className="text-2xl font-bold mb-4" style={{ color }}>{title}</h3>
                <p className="text-gray-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOTES ── */}
      <section className="relative py-32 overflow-hidden text-white">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0f172a] via-[#12263f] to-[#0a0f1f]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#2596be] opacity-20 blur-[160px] rounded-full" />

        <div className="relative z-10 px-6 max-w-7xl mx-auto text-center">
          <h2 data-aos="fade-up" className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#4bc5b6] via-[#2596be] to-[#f8dd6c] bg-clip-text text-transparent">
              Garanta sua vaga
            </span>
          </h2>
          <p data-aos="fade-up" data-aos-delay="150" className="text-gray-300 mb-20 text-lg">
            As vagas são limitadas. Escolha seu lote e prepare-se para viver algo inesquecível.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {/* 1º Lote */}
            <div data-aos="fade-up"
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl transition duration-500 hover:-translate-y-4 hover:shadow-[0_0_60px_rgba(37,150,190,0.3)]">
              <h3 className="text-xl font-bold mb-4 text-[#4bc5b6]">1º Lote</h3>
              <p className="text-5xl font-extrabold mb-6">R$ 297</p>
              <Link to="/inscricao"
                className="bg-[#2596be] hover:bg-[#1f7fa3] transition px-8 py-3 rounded-full font-semibold inline-block shadow-lg">
                Inscrever-se
              </Link>
            </div>

            {/* 2º Lote (destaque) */}
            <div data-aos="fade-up" data-aos-delay="200"
              className="relative scale-105 bg-gradient-to-br from-[#2596be] to-[#4bc5b6] p-10 rounded-3xl shadow-2xl transition duration-500 hover:scale-110">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#f8dd6c] text-black text-sm font-bold px-4 py-1 rounded-full shadow-lg">
                MAIS PROCURADO
              </div>
              <h3 className="text-xl font-bold mb-4">2º Lote</h3>
              <p className="text-5xl font-extrabold mb-6">R$ 347</p>
              <Link to="/inscricao"
                className="bg-black text-white hover:bg-gray-900 transition px-8 py-3 rounded-full font-semibold inline-block shadow-xl">
                Inscrever-se
              </Link>
            </div>

            {/* 3º Lote */}
            <div data-aos="fade-up" data-aos-delay="400"
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl transition duration-500 hover:-translate-y-4 hover:shadow-[0_0_60px_rgba(248,221,108,0.3)]">
              <h3 className="text-xl font-bold mb-4 text-[#f8dd6c]">3º Lote</h3>
              <p className="text-5xl font-extrabold mb-6">R$ 397</p>
              <Link to="/inscricao"
                className="bg-[#f8dd6c] text-black hover:opacity-90 transition px-8 py-3 rounded-full font-semibold inline-block shadow-lg">
                Inscrever-se
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="relative py-32 text-center px-6 overflow-hidden text-white">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#0f172a] via-[#12263f] to-[#0a0f1f]" />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-[#2596be]/20 blur-[150px] rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 data-aos="fade-up" className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-[#4bc5b6] via-[#2596be] to-[#f8dd6c] bg-clip-text text-transparent">
              As vagas são limitadas.
            </span>
          </h2>
          <p data-aos="fade-up" data-aos-delay="150" className="text-gray-300 mb-12 text-lg">
            Não deixe para depois. Essa pode ser a experiência que vai marcar sua história.
          </p>
          <Link to="/inscricao"
            className="relative inline-flex items-center justify-center px-14 py-6 text-xl font-bold text-white rounded-full bg-gradient-to-r from-[#2596be] to-[#4bc5b6] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(37,150,190,0.6)]">
            FAZER MINHA INSCRIÇÃO AGORA
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-black border-t border-white/10 py-10 text-center text-gray-400">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-lg font-semibold text-white mb-2">Acamp&apos;s 2026</p>
          <p className="text-sm mb-6">Um encontro que transforma histórias.</p>
          <div className="flex justify-center gap-6 text-sm text-gray-500 mb-6">
            <a href="#" className="hover:text-[#4bc5b6] transition">Instagram</a>
            <a href="#" className="hover:text-[#4bc5b6] transition">Contato</a>
            <a href="#" className="hover:text-[#4bc5b6] transition">Política de Privacidade</a>
          </div>
          <p className="text-xs text-gray-600">© 2026 Acamp&apos;s - Todos os direitos reservados.</p>
        </div>
      </footer>

    </div>
  );
}
