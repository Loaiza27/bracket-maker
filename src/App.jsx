import { useState } from 'react';
import { generarTorneo } from './utils/bracketLogic';

export default function App() {
  const [input, setInput] = useState('');
  const [jugadores, setJugadores] = useState([
    'Team Liquid', 'FaZe Clan', 'G2 Esports', 'NaVi',
    'Cloud9', 'Fnatic', 'T1', 'Sentinels'
  ]);
  const [rondas, setRondas] = useState([]);
  const [campeon, setCampeon] = useState(null);

  const agregarJugador = (e) => {
    e.preventDefault();
    if (!input.trim() || jugadores.length >= 16) return;
    setJugadores([...jugadores, input.trim()]);
    setInput('');
  };

  const iniciar = () => {
    if (![4, 8, 16].includes(jugadores.length)) {
      alert('Necesitas exactamente 4, 8 o 16 participantes.');
      return;
    }
    setRondas(generarTorneo(jugadores));
    setCampeon(null);
  };

  const seleccionarGanador = (rIdx, pIdx, ganador) => {
    if (!ganador) return;
    const nuevasRondas = rondas.map((r) => r.map((p) => ({ ...p })));
    nuevasRondas[rIdx][pIdx].ganador = ganador;

    // Si hay siguiente ronda, avanzar al ganador
    if (rIdx + 1 < nuevasRondas.length) {
      const sigPartidoIdx = Math.floor(pIdx / 2);
      if (pIdx % 2 === 0) {
        nuevasRondas[rIdx + 1][sigPartidoIdx].jugador1 = ganador;
      } else {
        nuevasRondas[rIdx + 1][sigPartidoIdx].jugador2 = ganador;
      }
      // Limpiar ganador futuro si se cambia una decisión previa
      nuevasRondas[rIdx + 1][sigPartidoIdx].ganador = null;
      setCampeon(null);
    } else {
      setCampeon(ganador);
    }

    setRondas(nuevasRondas);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      <header className="max-w-5xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-emerald-400 tracking-tight">
          🏆 BracketMaker
        </h1>
        <div className="flex gap-2">
          <button
            onClick={iniciar}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Generar Llaves ({jugadores.length})
          </button>
          <button
            onClick={() => { setJugadores([]); setRondas([]); setCampeon(null); }}
            className="bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-lg text-sm transition cursor-pointer"
          >
            Limpiar
          </button>
        </div>
      </header>

      {/* Panel de registro */}
      <section className="max-w-5xl mx-auto mb-8">
        <form onSubmit={agregarJugador} className="flex gap-2 mb-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nombre del equipo o jugador..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-400"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg font-medium transition cursor-pointer"
          >
            Agregar
          </button>
        </form>

        <div className="flex flex-wrap gap-2">
          {jugadores.map((j, idx) => (
            <span
              key={idx}
              onClick={() => setJugadores(jugadores.filter((_, i) => i !== idx))}
              title="Clic para eliminar"
              className="bg-slate-900 border border-slate-800 hover:border-rose-500/60 px-3 py-1 rounded-full text-sm cursor-pointer transition"
            >
              {j} ✕
            </span>
          ))}
        </div>
      </section>

      {/* Banner de Campeón */}
      {campeon && (
        <div className="max-w-xl mx-auto mb-8 bg-gradient-to-r from-amber-500/20 via-yellow-400/20 to-amber-500/20 border border-amber-400/50 rounded-xl p-4 text-center animate-pulse">
          <p className="text-xs uppercase tracking-widest text-amber-300">Campeón del Torneo</p>
          <p className="text-2xl font-extrabold text-amber-400 mt-1">👑 {campeon}</p>
        </div>
      )}

      {/* Tablero de Brackets */}
      {rondas.length > 0 && (
        <main className="max-w-6xl mx-auto overflow-x-auto pb-6">
          <div className="flex gap-10 min-w-max justify-center items-center">
            {rondas.map((ronda, rIdx) => (
              <div key={rIdx} className="flex flex-col justify-around gap-6">
                <h2 className="text-center text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  {rIdx === rondas.length - 1 ? 'Gran Final' : `Ronda ${rIdx + 1}`}
                </h2>
                {ronda.map((partido, pIdx) => (
                  <div
                    key={partido.id}
                    className="w-56 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg"
                  >
                    {[partido.jugador1, partido.jugador2].map((jugador, slot) => {
                      const esGanador = jugador && partido.ganador === jugador;
                      return (
                        <button
                          key={slot}
                          disabled={!jugador}
                          onClick={() => seleccionarGanador(rIdx, pIdx, jugador)}
                          className={`w-full text-left px-4 py-3 text-sm flex justify-between items-center transition ${
                            slot === 0 ? 'border-b border-slate-800' : ''
                          } ${
                            esGanador
                              ? 'bg-emerald-500/20 text-emerald-300 font-bold'
                              : jugador
                              ? 'hover:bg-slate-800 cursor-pointer'
                              : 'text-slate-600 italic cursor-not-allowed'
                          }`}
                        >
                          <span className="truncate">{jugador || 'Por definir...'}</span>
                          {esGanador && <span>✔</span>}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}