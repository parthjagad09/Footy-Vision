import React, { useEffect, useState } from "react";
import { fetchStandings } from "../api";
import { Trophy, Calendar, Activity } from "lucide-react";

const Standings = () => {
  const [league, setLeague] = useState("premier-league");
  const [season, setSeason] = useState("2025-2026");
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStandings = async () => {
      setLoading(true);
      try {
        const res = await fetchStandings(league, season);
        if (res.data.success) {
          setStandings(res.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadStandings();
  }, [league, season]);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header & League / Season Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500 dark:text-amber-400" /> European League Standings & Form Matrix
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold border border-amber-500/30">
              Season {season.replace("-", "/")}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Official league tables, points telemetry, and recent form strings across the 2025-2026 and 2024-2025 seasons.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Season Year Selector */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/90 px-3 py-1.5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <Calendar className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <label className="text-xs font-mono text-slate-600 dark:text-slate-400 font-bold">Season:</label>
            <select
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="2025-2026" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">2025-2026</option>
              <option value="2024-2025" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">2024-2025</option>
            </select>
          </div>

          {/* League Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
            {[
              { id: "premier-league", name: "Premier League" },
              { id: "la-liga", name: "La Liga" },
              { id: "serie-a", name: "Serie A" },
              { id: "bundesliga", name: "Bundesliga" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setLeague(tab.id)}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                  league === tab.id
                    ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Standings Table Card */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4 overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center p-12 text-emerald-500 dark:text-emerald-400 font-mono text-xs animate-pulse">
            <Activity className="w-5 h-5 animate-spin mr-2" /> Syncing {season.replace("-", "/")} Standings...
          </div>
        ) : (
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-mono text-[11px] uppercase">
                <th className="pb-3 px-2">#</th>
                <th className="pb-3 px-2">Club</th>
                <th className="pb-3 px-2 text-center">MP</th>
                <th className="pb-3 px-2 text-center">W</th>
                <th className="pb-3 px-2 text-center">D</th>
                <th className="pb-3 px-2 text-center">L</th>
                <th className="pb-3 px-2 text-center">GF</th>
                <th className="pb-3 px-2 text-center">GA</th>
                <th className="pb-3 px-2 text-center">GD</th>
                <th className="pb-3 px-2 text-center font-bold text-emerald-600 dark:text-emerald-400">PTS</th>
                <th className="pb-3 px-2 text-right">Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {standings.map((row) => (
                <tr key={row.rank} className="hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-2 font-mono font-bold text-slate-600 dark:text-slate-400">{row.rank}</td>
                  <td className="py-3 px-2 font-semibold text-slate-900 dark:text-white">
                    <div className="flex items-center gap-2.5">
                      <img src={row.logo} alt="" className="w-6 h-6 object-contain" />
                      <span>{row.team}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 text-center font-mono text-slate-700 dark:text-slate-300">{row.played}</td>
                  <td className="py-3 px-2 text-center font-mono text-emerald-600 dark:text-emerald-400">{row.win}</td>
                  <td className="py-3 px-2 text-center font-mono text-slate-600 dark:text-slate-400">{row.draw}</td>
                  <td className="py-3 px-2 text-center font-mono text-rose-600 dark:text-rose-400">{row.lose}</td>
                  <td className="py-3 px-2 text-center font-mono text-slate-700 dark:text-slate-300">{row.gf}</td>
                  <td className="py-3 px-2 text-center font-mono text-slate-600 dark:text-slate-400">{row.ga}</td>
                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-900 dark:text-slate-200">
                    {row.gd > 0 ? `+${row.gd}` : row.gd}
                  </td>
                  <td className="py-3 px-2 text-center font-mono font-black text-sm text-emerald-600 dark:text-emerald-400">{row.points}</td>
                  <td className="py-3 px-2 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {row.form.replace(/-/g, "").split("").map((res, i) => (
                        <span
                          key={i}
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-950 ${
                            res === "W" ? "bg-emerald-400" : res === "D" ? "bg-amber-400" : "bg-rose-400"
                          }`}
                        >
                          {res}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Standings;
