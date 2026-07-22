import React, { useState } from "react";
import { Activity, ShieldAlert, Target, Zap } from "lucide-react";

const defaultFallbackLineup = [
  { name: "Goalkeeper", number: 1, pos: { x: 8, y: 50 }, rating: 7.5 },
  { name: "RB", number: 2, pos: { x: 26, y: 82 }, rating: 7.2 },
  { name: "CB", number: 4, pos: { x: 22, y: 62 }, rating: 7.6 },
  { name: "CB", number: 5, pos: { x: 22, y: 38 }, rating: 7.8 },
  { name: "LB", number: 3, pos: { x: 26, y: 18 }, rating: 7.1 },
  { name: "DM", number: 6, pos: { x: 44, y: 60 }, rating: 8.0 },
  { name: "CM", number: 8, pos: { x: 44, y: 40 }, rating: 7.9 },
  { name: "RW", number: 7, pos: { x: 68, y: 82 }, rating: 8.2 },
  { name: "AM", number: 10, pos: { x: 68, y: 50 }, rating: 8.6 },
  { name: "LW", number: 11, pos: { x: 68, y: 18 }, rating: 8.4 },
  { name: "ST", number: 9, pos: { x: 88, y: 50 }, rating: 8.5 }
];

const TacticalPitch = ({ lineup = [], shots = [], mode = "lineup" }) => {
  const activeLineup = lineup && lineup.length > 0 ? lineup : defaultFallbackLineup;
  const [hoveredPlayer, setHoveredPlayer] = useState(null);
  const [hoveredShot, setHoveredShot] = useState(null);

  return (
    <div className="relative w-full aspect-[16/10] min-h-[360px] max-h-[520px] rounded-2xl pitch-gradient border border-emerald-500/20 overflow-hidden shadow-2xl p-4 flex flex-col justify-between">
      {/* Background Pitch Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-35 pointer-events-none" viewBox="0 0 100 60" preserveAspectRatio="none">
        {/* Pitch Boundary */}
        <rect x="2" y="2" width="96" height="56" fill="none" stroke="#34d399" strokeWidth="0.6" />
        {/* Halfway Line */}
        <line x1="50" y1="2" x2="50" y2="58" stroke="#34d399" strokeWidth="0.6" />
        {/* Center Circle */}
        <circle cx="50" cy="30" r="8" fill="none" stroke="#34d399" strokeWidth="0.6" />
        <circle cx="50" cy="30" r="0.8" fill="#34d399" />
        {/* Left Penalty Area */}
        <rect x="2" y="14" width="14" height="32" fill="none" stroke="#34d399" strokeWidth="0.6" />
        <rect x="2" y="22" width="5" height="16" fill="none" stroke="#34d399" strokeWidth="0.6" />
        <circle cx="12" cy="30" r="0.6" fill="#34d399" />
        {/* Right Penalty Area */}
        <rect x="84" y="14" width="14" height="32" fill="none" stroke="#34d399" strokeWidth="0.6" />
        <rect x="93" y="22" width="5" height="16" fill="none" stroke="#34d399" strokeWidth="0.6" />
        <circle cx="88" cy="30" r="0.6" fill="#34d399" />
      </svg>

      {/* Overlay Badge Header */}
      <div className="relative z-10 flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/50 text-xs text-slate-300">
        <div className="flex items-center gap-2 font-semibold">
          <Activity className="w-4 h-4 text-emerald-400" />
          <span>{mode === "lineup" ? "Tactical Formation Map" : "xG Shot Coordinates"}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span> Home
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Away
          </span>
        </div>
      </div>

      {/* Interactive Content Layer */}
      <div className="relative z-10 w-full h-full my-auto inset-0">
        {mode === "lineup" && activeLineup.map((player, idx) => (
          <div
            key={idx}
            style={{ left: `${player.pos.x}%`, top: `${player.pos.y}%` }}
            onMouseEnter={() => setHoveredPlayer(player)}
            onMouseLeave={() => setHoveredPlayer(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-300 hover:scale-125"
          >
            <div className="relative flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-slate-900/90 border-2 border-emerald-400 flex items-center justify-center text-xs font-bold text-emerald-300 shadow-lg shadow-emerald-950/60 group-hover:border-white">
                {player.number}
              </div>
              <span className="mt-1 px-2 py-0.5 rounded bg-slate-950/90 border border-slate-800 text-[10px] font-medium text-slate-200 whitespace-nowrap shadow">
                {player.name}
              </span>

              {/* Tooltip on Hover */}
              {hoveredPlayer?.name === player.name && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-32 p-2 rounded-lg bg-slate-900 border border-emerald-500/40 text-[11px] shadow-xl z-20 animate-fade-in pointer-events-none">
                  <div className="font-bold text-emerald-400">{player.name}</div>
                  <div className="text-slate-400 flex justify-between mt-1">
                    <span>Rating:</span>
                    <span className="font-semibold text-white">{player.rating || 7.5}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {mode === "shotmap" && shots.map((shot) => (
          <div
            key={shot.id}
            style={{ left: `${shot.x}%`, top: `${shot.y}%` }}
            onMouseEnter={() => setHoveredShot(shot)}
            onMouseLeave={() => setHoveredShot(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all hover:scale-150"
          >
            <div
              className={`rounded-full flex items-center justify-center border transition-all ${
                shot.result === "GOAL"
                  ? "bg-emerald-500/80 border-emerald-200 shadow-lg shadow-emerald-500/50 animate-pulse"
                  : shot.result === "SAVED"
                  ? "bg-cyan-500/70 border-cyan-200"
                  : "bg-rose-500/60 border-rose-200"
              }`}
              style={{
                width: `${Math.max(16, shot.xG * 36)}px`,
                height: `${Math.max(16, shot.xG * 36)}px`
              }}
            >
              <Target className="w-3 h-3 text-white" />
            </div>

            {/* Shot Tooltip */}
            {hoveredShot?.id === shot.id && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-36 p-2 rounded-lg bg-slate-900/95 border border-cyan-500/50 text-[11px] shadow-2xl z-30 pointer-events-none">
                <div className="font-semibold text-cyan-300">{shot.player}</div>
                <div className="text-slate-300 font-mono mt-0.5">xG: {shot.xG}</div>
                <div className="text-[10px] text-slate-400 flex justify-between mt-1">
                  <span>Result:</span>
                  <span className={shot.result === "GOAL" ? "text-emerald-400 font-bold" : "text-slate-200"}>
                    {shot.result}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Info Legend */}
      <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/60">
        <span>Pressing High-Line Intensity</span>
        <span className="font-mono text-emerald-400">Opta Telemetry Synchronized</span>
      </div>
    </div>
  );
};

export default TacticalPitch;
