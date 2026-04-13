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
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard Climático</h1>

      <div className="relative max-w-sm mb-8">
        <input
          type="text"
          placeholder="Buscar cidade..."
          value={busca}
          onChange={(e) => {
            setBusca(e.target.value);
            setDadosCidade(null);
          }}
          className="p-3 rounded-xl border border-gray-300 w-full"
        />

        {sugestoes.length > 0 && (
          <ul className="absolute top-14 left-0 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-10">
            {sugestoes.map((e) => (
              <li
                key={e.CD_ESTACAO}
                onClick={() => selecionarCidade(e)}
                className="p-3 hover:bg-gray-100 cursor-pointer rounded-xl"
              >
                {e.DC_NOME} — {e.SG_ESTADO}
              </li>
            ))}
          </ul>
        )}
      </div>

      {carregando && <p>Carregando...</p>}

      {dadosCidade && !carregando && (
        <>
          <div className="flex flex-wrap gap-6 mb-8">
            <WeatherCard {...dadosCidade} />
          </div>
          {historico.length > 0 && <GraficoHistorico dados={historico} />}
        </>
      )}
    </main>
  );
}
