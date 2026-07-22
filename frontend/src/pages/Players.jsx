import React, { useEffect, useState } from "react";
import { fetchPlayers, fetchTeams } from "../api";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Users, Search, Target, Flame, Activity, Star, ChevronLeft, ChevronRight, Shield, UserCheck } from "lucide-react";

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState("ALL");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Check dark/light mode for Recharts radar chart stroke colors
  const isLight = document.documentElement.classList.contains("light");

  useEffect(() => {
    fetchTeams().then((res) => {
      if (res.data.success) setTeams(res.data.data);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    const loadPlayers = async () => {
      setLoading(true);
      try {
        const params = {
          search,
          page,
          limit: 25,
          league: league === "ALL" ? "" : league,
          team: selectedTeam,
          position: selectedPosition
        };
        const res = await fetchPlayers(params);
        if (res.data.success) {
          setPlayers(res.data.data);
          setTotalPages(res.data.totalPages);
          setTotalCount(res.data.totalCount);
          if (!selectedPlayer && res.data.data.length > 0) {
            setSelectedPlayer(res.data.data[0]);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadPlayers();
  }, [search, league, selectedTeam, selectedPosition, page]);

  const filteredTeams = league === "ALL" ? teams : teams.filter(t => t.league === league);

  const getPositionBadgeColor = (pos = "") => {
    if (pos.includes("Goalkeeper")) return "from-amber-500/20 to-amber-700/30 text-amber-500 dark:text-amber-400 border-amber-500/40";
    if (pos.includes("Defender")) return "from-cyan-500/20 to-blue-700/30 text-cyan-600 dark:text-cyan-400 border-cyan-500/40";
    if (pos.includes("Midfielder")) return "from-emerald-500/20 to-teal-700/30 text-emerald-600 dark:text-emerald-400 border-emerald-500/40";
    return "from-rose-500/20 to-pink-700/30 text-rose-600 dark:text-rose-400 border-rose-500/40";
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-6 h-6 text-emerald-500 dark:text-emerald-400" /> Current 2025/2026 Season Scouting Roster
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
              {totalCount.toLocaleString()} Active Players (25/Squad)
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Full 25-player first team squads across Premier League, La Liga, Serie A, and Bundesliga.</p>
        </div>

        {/* League Selector */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
          {["ALL", "Premier League", "La Liga", "Serie A", "Bundesliga"].map((lg) => (
            <button
              key={lg}
              onClick={() => { setLeague(lg); setSelectedTeam(""); setPage(1); }}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                league === lg
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {lg === "ALL" ? "All Europe" : lg}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-Filters Row (Team, Position, Search) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800/80">
        <div>
          <label className="block text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400 mb-1">Filter by Club Squad</label>
          <select
            value={selectedTeam}
            onChange={(e) => { setSelectedTeam(e.target.value); setPage(1); }}
            className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 focus:outline-none"
          >
            <option value="">All Clubs (25-Player Squads)</option>
            {filteredTeams.map((t) => (
              <option key={t.id} value={t.name}>{t.name} ({t.league})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400 mb-1">Filter by Tactical Position</label>
          <select
            value={selectedPosition}
            onChange={(e) => { setSelectedPosition(e.target.value); setPage(1); }}
            className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-cyan-600 dark:text-cyan-400 focus:outline-none"
          >
            <option value="">All Positions</option>
            <option value="Goalkeeper">Goalkeepers (GK)</option>
            <option value="Defender">Defenders (CB/LB/RB)</option>
            <option value="Midfielder">Midfielders (CDM/CM/CAM)</option>
            <option value="Forward">Forwards (ST/RW/LW)</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400 mb-1">Player Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search player name..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Player List Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs uppercase font-mono text-slate-600 dark:text-slate-400 font-semibold tracking-wider">
              Squad List ({totalCount} found)
            </h2>
            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:text-slate-900 dark:hover:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{page}/{totalPages}</span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:text-slate-900 dark:hover:text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center p-12 text-emerald-500 dark:text-emerald-400 font-mono text-xs animate-pulse">
              <Activity className="w-5 h-5 animate-spin mr-2" /> Loading 2025/2026 Roster...
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[640px] overflow-y-auto pr-1">
              {players.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedPlayer(p)}
                  className={`p-3.5 rounded-2xl glass-panel glass-panel-hover border cursor-pointer transition-all ${
                    selectedPlayer?.id === p.id
                      ? "border-emerald-500 bg-emerald-500/10 dark:bg-slate-900/90 shadow-xl shadow-emerald-500/10"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Standardized Squad Badge Avatar */}
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getPositionBadgeColor(p.position)} border flex items-center justify-center font-black text-xs shrink-0 shadow-sm`}>
                      {p.number}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-slate-900 dark:text-white truncate">{p.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">{p.team} • {p.position}</div>
                    </div>
                    <div className="text-right font-mono shrink-0">
                      <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">#{p.number}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">{p.seasonStats.goals} G • {p.seasonStats.xG} xG</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Player Detail & Attribute Radar */}
        {selectedPlayer && (
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                {/* Standardized Hero Squad Badge */}
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${getPositionBadgeColor(selectedPlayer.position)} border-2 flex flex-col items-center justify-center font-black shrink-0 shadow-xl`}>
                  <span className="text-2xl">{selectedPlayer.number}</span>
                  <span className="text-[9px] uppercase tracking-wider font-mono opacity-80">{selectedPlayer.position.split(" ")[0]}</span>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-mono font-bold mb-1 border border-emerald-500/30">
                    <UserCheck className="w-3 h-3 text-emerald-500 dark:text-emerald-400" /> {selectedPlayer.league} • 2025/2026 Official Squad
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">{selectedPlayer.name}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">{selectedPlayer.team} • #{selectedPlayer.number} • {selectedPlayer.position} • Age {selectedPlayer.age}</p>
                </div>
              </div>

              {/* Quick Stat Badges */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Matches</div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{selectedPlayer.seasonStats.matches}</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Goals</div>
                  <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{selectedPlayer.seasonStats.goals}</div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                  <div className="text-[10px] uppercase font-mono text-slate-400">Assists</div>
                  <div className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">{selectedPlayer.seasonStats.assists}</div>
                </div>
              </div>
            </div>

            {/* Radar Chart Card */}
            <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> Scouting Attribute Hexagon
              </h3>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={selectedPlayer.attributes}>
                    <PolarGrid stroke={isLight ? "#cbd5e1" : "#334155"} />
                    <PolarAngleAxis dataKey="attribute" stroke={isLight ? "#0f172a" : "#94a3b8"} fontSize={11} tick={{ fill: isLight ? "#0f172a" : "#cbd5e1" }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke={isLight ? "#64748b" : "#475569"} fontSize={9} />
                    <Radar name={selectedPlayer.name} dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.45} />
                    <Tooltip contentStyle={{ backgroundColor: isLight ? "#ffffff" : "#0f172a", borderColor: isLight ? "#cbd5e1" : "#334155", color: isLight ? "#0f172a" : "#ffffff", borderRadius: "12px", fontSize: "12px" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Players;
