"use client";

import { useState, useEffect } from "react";
import WeatherCard from "@/components/WeatherCard";
import GraficoHistorico from "@/components/GraficoHistorico";

export default function Home() {
  const [busca, setBusca] = useState("");
  const [estacoes, setEstacoes] = useState([]);
  const [dadosCidade, setDadosCidade] = useState(null);
  const [historico, setHistorico] = useState([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    async function carregarEstacoes() {
      const [resT, resM] = await Promise.all([
        fetch("/api/clima?tipo=T"),
        fetch("/api/clima?tipo=M"),
      ]);

      const automaticas = await resT.json();
      const manuais = await resM.json();

      const todas = [...automaticas, ...manuais];
      const unicas = todas.filter(
        (e, index, self) =>
          index === self.findIndex((x) => x.DC_NOME === e.DC_NOME),
      );

      setEstacoes(unicas);
    }
    carregarEstacoes();
  }, []);

  const sugestoes = estacoes
    .filter(
      (e) =>
        e.DC_NOME.toLowerCase().includes(busca.toLowerCase()) &&
        busca.length > 1,
    )
    .slice(0, 8);

  async function selecionarCidade(estacao) {
    setBusca("");
    setCarregando(true);

    const lat = estacao.VL_LATITUDE;
    const lon = estacao.VL_LONGITUDE;

    const res = await fetch(`/api/clima?lat=${lat}&lon=${lon}`);
    const data = await res.json();

    if (!data || data.length === 0) {
      setCarregando(false);
      return;
    }

    const ultimo = data[data.length - 1];

    setDadosCidade({
      cidade: estacao.DC_NOME,
      temperatura: parseFloat(ultimo.TEM_INS),
      umidade: parseFloat(ultimo.UMD_INS),
      vento: parseFloat(ultimo.VEN_VEL),
    });

    const formatado = data.slice(0, 24).map((item) => ({
      hora: item.HR_MEDICAO,
      temperatura: parseFloat(item.TEM_INS),
    }));

    setHistorico(formatado);
    setCarregando(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            🌤️ Dashboard Climático
          </h1>
          <p className="text-slate-400">
            Dados meteorológicos em tempo real do Brasil
          </p>
        </div>

        <div className="relative max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="🔍 Buscar cidade..."
            value={busca}
            onChange={(e) => {
              setBusca(e.target.value);
              setDadosCidade(null);
            }}
            className="p-4 rounded-2xl border border-slate-600 bg-slate-700 text-white placeholder-slate-400 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {sugestoes.length > 0 && (
            <ul className="absolute top-16 left-0 w-full bg-slate-700 border border-slate-600 rounded-2xl shadow-2xl z-10 overflow-hidden">
              {sugestoes.map((e) => (
                <li
                  key={e.CD_ESTACAO}
                  onClick={() => selecionarCidade(e)}
                  className="p-4 hover:bg-slate-600 cursor-pointer text-white border-b border-slate-600 last:border-none transition-colors"
                >
                  <span className="font-medium">{e.DC_NOME}</span>
                  <span className="text-slate-400 text-sm ml-2">
                    — {e.SG_ESTADO}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {carregando && (
          <div className="text-center text-slate-400 text-lg animate-pulse">
            Carregando dados...
          </div>
        )}

        {dadosCidade && !carregando && (
          <>
            <div className="flex justify-center mb-6">
              <WeatherCard {...dadosCidade} />
            </div>
            {historico.length > 0 && <GraficoHistorico dados={historico} />}
          </>
        )}

        {!dadosCidade && !carregando && (
          <div className="text-center text-slate-500 mt-20">
            <p className="text-6xl mb-4">🌍</p>
            <p className="text-lg">Pesquise uma cidade para ver o clima</p>
          </div>
        )}
      </div>
    </main>
  );
}
