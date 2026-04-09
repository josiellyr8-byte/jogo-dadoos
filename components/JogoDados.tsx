'use client';

import { useState } from 'react';
import Dado from './Dado';

interface Rodada {
  p1: number;
  p2: number;
  res: string;
}

export default function JogoDados() {
  const [rodada, setRodada] = useState(1);
  const [dadosP1, setDadosP1] = useState([1, 1]);
  const [dadosP2, setDadosP2] = useState([1, 1]);
  const [turnoP1, setTurnoP1] = useState(true);
  const [historico, setHistorico] = useState<Rodada[]>([]);
  const [finalizado, setFinalizado] = useState(false);

  const rolar = () => Math.floor(Math.random() * 6) + 1;

  const jogarP1 = () => {
    setDadosP1([rolar(), rolar()]);
    setTurnoP1(false);
  };

  const jogarP2 = () => {
    const dP2 = [rolar(), rolar()];
    setDadosP2(dP2);

    const somaP1 = dadosP1[0] + dadosP1[1];
    const somaP2 = dP2[0] + dP2[1];
    let resultado = "Empatou";
    if (somaP1 > somaP2) resultado = "Ganhou";
    else if (somaP2 > somaP1) resultado = "Perdeu";

    const novoHistorico = [...historico, { p1: somaP1, p2: somaP2, res: resultado }];
    setHistorico(novoHistorico);

    if (rodada < 5) {
      setRodada(rodada + 1);
      setTurnoP1(true);
    } else {
      setFinalizado(true);
    }
  };

  const calcularVencedorFinal = () => {
    const vitoriasP1 = historico.filter(r => r.res === "Ganhou").length;
    const vitoriasP2 = historico.filter(r => r.res === "Perdeu").length;
    if (vitoriasP1 > vitoriasP2) return "Jogador 1 Venceu o Jogo!";
    if (vitoriasP2 > vitoriasP1) return "Jogador 2 Venceu o Jogo!";
    return "O Jogo terminou em Empate!";
  };

  const reiniciar = () => {
    setRodada(1);
    setHistorico([]);
    setFinalizado(false);
    setTurnoP1(true);
    setDadosP1([1, 1]);
    setDadosP2([1, 1]);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-gray-50 rounded-xl shadow-lg border w-full max-w-2xl">
      <h2 className="text-2xl font-bold uppercase">Rodada {rodada} / 5</h2>

      <div className="flex justify-around w-full gap-4">
        {/* Jogador 1 */}
        <div className={`p-4 rounded-lg flex flex-col items-center gap-4 ${turnoP1 && !finalizado ? 'bg-blue-100 ring-2 ring-blue-500' : 'bg-white'}`}>
          <h3 className="font-bold">Jogador 1</h3>
          <div className="flex gap-2">
            <Dado valor={dadosP1[0]} />
            <Dado valor={dadosP1[1]} />
          </div>
          <button 
            disabled={!turnoP1 || finalizado}
            onClick={jogarP1}
            className="bg-blue-600 text-white px-6 py-2 rounded disabled:bg-gray-400 font-bold w-full"
          >
            Jogar P1
          </button>
        </div>

        {/* Jogador 2 */}
        <div className={`p-4 rounded-lg flex flex-col items-center gap-4 ${!turnoP1 && !finalizado ? 'bg-red-100 ring-2 ring-red-500' : 'bg-white'}`}>
          <h3 className="font-bold">Jogador 2</h3>
          <div className="flex gap-2">
            <Dado valor={dadosP2[0]} />
            <Dado valor={dadosP2[1]} />
          </div>
          <button 
            disabled={turnoP1 || finalizado}
            onClick={jogarP2}
            className="bg-red-600 text-white px-6 py-2 rounded disabled:bg-gray-400 font-bold w-full"
          >
            Jogar P2
          </button>
        </div>
      </div>

      {historico.length > 0 && !finalizado && (
        <p className="text-xl font-semibold">Resultado da última rodada: {historico[historico.length - 1].res}</p>
      )}

      {finalizado && (
        <div className="mt-4 p-6 bg-yellow-200 rounded-lg text-center animate-pulse">
          <h3 className="text-2xl font-black mb-4">{calcularVencedorFinal()}</h3>
          <button onClick={reiniciar} className="bg-black text-white px-10 py-3 rounded-full font-bold">
            Jogar Novamente
          </button>
        </div>
      )}
    </div>
  );
}