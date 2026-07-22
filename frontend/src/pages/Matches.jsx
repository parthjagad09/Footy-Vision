import React, { useEffect, useState, useCallback } from "react";
import { fetchMatches, fetchMatchById, fetchShotMap } from "../api";
import TacticalPitch from "../components/TacticalPitch";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Swords, Activity, Clock, Target, Calendar, ChevronLeft, ChevronRight, Filter, Trophy, Zap, Shield } from "lucide-react";

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [shots, setShots] = useState([]);
  const [pitchMode, setPitchMode] = useState("lineup");
  const [filterLeague, setFilterLeague] = useState("ALL");
  const [filterMatchday, setFilterMatchday] = useState("1");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [leagueInfo, setLeagueInfo] = useState({});

  const loadMatches = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 20,
        league: filterLeague === "ALL" ? "" : filterLeague,
        matchday: filterMatchday || undefined,
        status: "FT"
      };
      const res = await fetchMatches(params);
      if (res.data.success) {
        setMatches(res.data.data);
        setTotalPages(res.data.totalPages);
        setTotalCount(res.data.totalCount);
        if (res.data.leagueInfo) setLeagueInfo(res.data.leagueInfo);
        if (res.data.data.length > 0 && !selectedMatch) {
          setSelectedMatch(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error("Match load error:", err);
    } finally {
      setLoading(false);
    }
  }, [page, filterLeague, filterMatchday]);

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  useEffect(() => {
    fetchShotMap().then(r => { if (r.data.success) setShots(r.data.data); }).catch(() => {});
  }, []);

  const handleSelectMatch = (m) => {
    setSelectedMatch(m);
  };

  const maxMatchdays = filterLeague !== "ALL" && leagueInfo[filterLeague]
    ? leagueInfo[filterLeague].totalMatchdays
    : filterLeague === "ALL" ? 38 : 38;

  // League badges with colors
  const leagueBadges = {
    "ALL": { label: "All Leagues", color: "bg-emerald-500" },
    "Premier League": { label: "Premier League", color: "bg-purple-600" },
    "La Liga": { label: "La Liga", color: "bg-orange-500" },
    "Serie A": { label: "Serie A", color: "bg-blue-600" },
    "Bundesliga": { label: "Bundesliga", color: "bg-red-600" },
  };

  const getLeagueColor = (league) => {
    switch (league) {
      case "Premier League": return "text-purple-600 dark:text-purple-400";
      case "La Liga": return "text-orange-600 dark:text-orange-400";
      case "Serie A": return "text-blue-600 dark:text-blue-400";
      case "Bundesliga": return "text-red-600 dark:text-red-400";
      default: return "text-emerald-600 dark:text-emerald-400";
    }
  };

  if (loading && matches.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-emerald-500 dark:text-emerald-400 font-mono text-sm animate-pulse">
        <Swords className="w-6 h-6 animate-spin mr-2" /> Loading 2025-2026 Season Results...
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in pb-12">
      {/* ═══ Header ═══ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Swords className="w-6 h-6 text-emerald-500 dark:text-emerald-400" /> Match Center
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            All full-time results across Europe's top 4 leagues · 2025-2026 Season ·{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">{totalCount.toLocaleString()} matches</span>
          </p>
        </div>

        {/* League Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
          {Object.entries(leagueBadges).map(([key, { label, color }]) => (
            <button
              key={key}
              onClick={() => { setFilterLeague(key); setFilterMatchday(""); setPage(1); setSelectedMatch(null); }}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                filterLeague === key
                  ? `${color} text-white shadow-md`
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ Matchday Filter + Summary ═══ */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          <select
            value={filterMatchday}
            onChange={(e) => { setFilterMatchday(e.target.value); setPage(1); setSelectedMatch(null); }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-emerald-600 dark:text-emerald-400 focus:outline-none"
          >
            <option value="">All Matchdays</option>
            {Array.from({ length: maxMatchdays }, (_, i) => i + 1).map(md => (
              <option key={md} value={md}>Matchday {md}</option>
            ))}
          </select>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page <= 1}
            onClick={() => { setPage(p => p - 1); setSelectedMatch(null); }}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:text-slate-900 dark:hover:text-white transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            disabled={page >= totalPages}
            onClick={() => { setPage(p => p + 1); setSelectedMatch(null); }}
            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 disabled:opacity-40 hover:text-slate-900 dark:hover:text-white transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* League Stats Summary Cards */}
      {Object.keys(leagueInfo).length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {Object.entries(leagueInfo).map(([lg, info]) => (
            <div key={lg} className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white ${
                lg === "Premier League" ? "bg-purple-600/30 border border-purple-500/40" :
                lg === "La Liga" ? "bg-orange-600/30 border border-orange-500/40" :
                lg === "Serie A" ? "bg-blue-600/30 border border-blue-500/40" :
                "bg-red-600/30 border border-red-500/40"
              }`}>
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400 truncate">{lg}</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{info.totalMatches} <span className="text-slate-500 text-[10px]">matches</span></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ═══ Main Grid: Match List + Detail ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* ── Match List ── */}
        <div className="space-y-2.5 max-h-[750px] overflow-y-auto pr-1">
          <h2 className="text-xs uppercase font-mono text-slate-600 dark:text-slate-400 font-semibold tracking-wider sticky top-0 bg-slate-50 dark:bg-slate-950 py-1 z-10">
            Fixtures ({matches.length} shown)
          </h2>

          {loading ? (
            <div className="flex items-center justify-center p-12 text-emerald-500 dark:text-emerald-400 font-mono text-xs animate-pulse">
              <Activity className="w-5 h-5 animate-spin mr-2" /> Loading matches...
            </div>
          ) : matches.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">No matches found for this filter.</div>
          ) : (
            matches.map((m) => (
              <div
                key={m.id}
                onClick={() => handleSelectMatch(m)}
                className={`p-3.5 rounded-2xl glass-panel glass-panel-hover border cursor-pointer transition-all ${
                  selectedMatch?.id === m.id
                    ? "border-emerald-500 bg-emerald-500/10 dark:bg-slate-900/90 shadow-xl shadow-emerald-950/40"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                {/* League + Date */}
                <div className="flex items-center justify-between text-[10px] mb-2">
                  <span className={`font-bold ${getLeagueColor(m.league)}`}>{m.league}</span>
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    {m.matchday && <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono">MD{m.matchday}</span>}
                    <span className="font-mono">{m.status}</span>
                  </div>
                </div>

                {/* Score */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <img src={m.homeTeam.logo} alt="" className="w-5 h-5 object-contain shrink-0" onError={(e) => e.target.style.display = "none"} />
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white truncate">{m.homeTeam.name}</span>
                  </div>
                  <div className="font-black text-sm text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shrink-0 min-w-[48px] text-center">
                    {m.homeTeam.score} - {m.awayTeam.score}
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                    <span className="font-bold text-[11px] text-slate-900 dark:text-white truncate">{m.awayTeam.name}</span>
                    <img src={m.awayTeam.logo} alt="" className="w-5 h-5 object-contain shrink-0" onError={(e) => e.target.style.display = "none"} />
                  </div>
                </div>

                {/* xG + Stadium */}
                <div className="mt-2 pt-1.5 border-t border-slate-200 dark:border-slate-800/60 flex justify-between text-[9px] text-slate-500 dark:text-slate-400 font-mono">
                  <span>xG: {m.homeTeam.xG} - {m.awayTeam.xG}</span>
                  <span className="truncate ml-2">{m.stadium}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ── Selected Match Detail ── */}
        {selectedMatch ? (
          <div className="lg:col-span-2 space-y-5">
            {/* Scoreboard Card */}
            <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 text-center relative overflow-hidden">
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-400 mb-4">
                <span className={`font-bold ${getLeagueColor(selectedMatch.league)}`}>{selectedMatch.league}</span>
                <span>•</span>
                <span>{selectedMatch.stadium}</span>
                {selectedMatch.matchday && <><span>•</span><span>Matchday {selectedMatch.matchday}</span></>}
                <span>•</span>
                <span>{selectedMatch.referee}</span>
              </div>

              <div className="flex items-center justify-center gap-8 md:gap-16">
                <div className="flex flex-col items-center">
                  <img src={selectedMatch.homeTeam.logo} alt="" className="w-16 h-16 object-contain mb-2" onError={(e) => e.target.style.display = "none"} />
                  <span className="font-black text-sm text-slate-900 dark:text-white">{selectedMatch.homeTeam.name}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">xG: {selectedMatch.homeTeam.xG}</span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
                    {selectedMatch.homeTeam.score} : {selectedMatch.awayTeam.score}
                  </span>
                  <span className="mt-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold">
                    {selectedMatch.status}
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <img src={selectedMatch.awayTeam.logo} alt="" className="w-16 h-16 object-contain mb-2" onError={(e) => e.target.style.display = "none"} />
                  <span className="font-black text-sm text-slate-900 dark:text-white">{selectedMatch.awayTeam.name}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">xG: {selectedMatch.awayTeam.xG}</span>
                </div>
              </div>
            </div>

            {/* Match Events Timeline */}
            {selectedMatch.events?.length > 0 && (
              <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Match Events
                </h3>
                <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                  {selectedMatch.events.map((e, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                        e.type === "GOAL"
                          ? "bg-emerald-500/10 border-emerald-500/30"
                          : e.type === "CARD_YELLOW"
                          ? "bg-amber-500/10 border-amber-500/30"
                          : "bg-red-500/10 border-red-500/30"
                      }`}
                    >
                      <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 w-10 text-center shrink-0">{e.minute}'</span>
                      <span className="text-sm shrink-0">
                        {e.type === "GOAL" ? "⚽" : e.type === "CARD_YELLOW" ? "🟨" : "🟥"}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{e.player}</span>
                        {e.assist && <span className="text-[10px] text-slate-500 dark:text-slate-400 ml-1">(assist: {e.assist})</span>}
                        {e.detail && <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{e.detail}</div>}
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        e.team === "home" ? "bg-cyan-500/20 text-cyan-600 dark:text-cyan-400" : "bg-rose-500/20 text-rose-600 dark:text-rose-400"
                      }`}>
                        {e.team === "home" ? selectedMatch.homeTeam.name.split(" ").pop() : selectedMatch.awayTeam.name.split(" ").pop()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Match Stats Comparison */}
            {selectedMatch.stats && (
              <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Match Statistics
                </h3>
                <div className="space-y-2.5">
                  {[
                    { label: "Possession", home: selectedMatch.stats.possession.home, away: selectedMatch.stats.possession.away, suffix: "%" },
                    { label: "Total Shots", home: selectedMatch.stats.shotsTotal.home, away: selectedMatch.stats.shotsTotal.away },
                    { label: "Shots on Target", home: selectedMatch.stats.shotsOnTarget.home, away: selectedMatch.stats.shotsOnTarget.away },
                    { label: "Pass Accuracy", home: selectedMatch.stats.passAccuracy.home, away: selectedMatch.stats.passAccuracy.away, suffix: "%" },
                    { label: "Corners", home: selectedMatch.stats.corners.home, away: selectedMatch.stats.corners.away },
                    { label: "Fouls", home: selectedMatch.stats.fouls.home, away: selectedMatch.stats.fouls.away },
                    { label: "Tackles Won", home: selectedMatch.stats.tacklesWon.home, away: selectedMatch.stats.tacklesWon.away },
                  ].map((stat, idx) => {
                    const total = stat.home + stat.away || 1;
                    const homePct = (stat.home / total) * 100;
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-bold text-slate-900 dark:text-white">{stat.home}{stat.suffix || ""}</span>
                          <span className="text-slate-500 dark:text-slate-400 font-semibold">{stat.label}</span>
                          <span className="font-bold text-slate-900 dark:text-white">{stat.away}{stat.suffix || ""}</span>
                        </div>
                        <div className="flex h-1.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                          <div className="bg-cyan-500 dark:bg-cyan-400 rounded-l-full transition-all" style={{ width: `${homePct}%` }} />
                          <div className="bg-rose-500 dark:bg-rose-400 rounded-r-full transition-all" style={{ width: `${100 - homePct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Momentum Chart */}
            {selectedMatch.momentum?.length > 0 && (
              <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Match Momentum Wave
                </h3>
                <div className="h-40 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={selectedMatch.momentum}>
                      <defs>
                        <linearGradient id="momentumGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="minute" stroke="#64748b" fontSize={10} tickFormatter={(v) => `${v}'`} />
                      <YAxis stroke="#64748b" fontSize={10} domain={[-100, 100]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", fontSize: "11px", color: "#ffffff" }}
                        labelFormatter={(v) => `${v}'`}
                      />
                      <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#momentumGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="lg:col-span-2 flex items-center justify-center min-h-[400px] text-slate-500 text-xs font-mono">
            Select a match to view detailed analysis
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;
