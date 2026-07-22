import React, { useEffect, useState, useMemo } from "react";
import { fetchTeams, compareTeams } from "../api";
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Legend, Tooltip
} from "recharts";
import {
  Shield, Swords, Zap, Award, Sparkles, BrainCircuit, Activity, Target,
  Compass, Crown, TrendingUp, Users, AlertTriangle, ShieldCheck, Flame, ArrowRight, Sliders, Layers, PieChart as PieIcon, BarChart3
} from "lucide-react";

/* ─── Mini Pitch Component for Tactical Formation & Heatmap ─── */
const MiniTacticalPitch = ({ team, color = "emerald", pressIntensity = 50, showHeatmap = false }) => {
  const isEmerald = color === "emerald";
  const badgeColor = isEmerald ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/40" : "bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/40";
  const nodeBg = isEmerald ? "bg-emerald-500 border-emerald-300 text-slate-950" : "bg-cyan-500 border-cyan-300 text-slate-950";

  // Shift player Y position based on press slider
  const pitchNodes = useMemo(() => {
    if (!team?.pitchMap) return [];
    const shift = (pressIntensity - 50) * 0.15;
    return team.pitchMap.map(node => ({
      ...node,
      y: Math.max(10, Math.min(92, node.pos.y - (node.name === "GK" ? 0 : shift)))
    }));
  }, [team, pressIntensity]);

  const hm = team?.tactics?.heatmap || { ownBox: 20, defThird: 30, midThird: 50, finalThird: 75, zone14: 85, oppBox: 70 };

  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 shadow-xl p-3 flex flex-col justify-between">
      {/* Pitch Lines SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-25" viewBox="0 0 100 100" preserveAspectRatio="none">
        <rect x="2" y="2" width="96" height="96" fill="none" stroke="#34d399" strokeWidth="0.8" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="#34d399" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="14" fill="none" stroke="#34d399" strokeWidth="0.8" />
        {/* Zone 14 */}
        <rect x="35" y="22" width="30" height="20" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="2,2" />
        {/* Penalty Box */}
        <rect x="25" y="2" width="50" height="20" fill="none" stroke="#34d399" strokeWidth="0.8" />
      </svg>

      {/* Heatmap Overlay Grids */}
      {showHeatmap && (
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 pointer-events-none p-2 opacity-50">
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.defThird / 200})` }}>Def Left</div>
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.ownBox / 200})` }}>Box ({hm.ownBox}%)</div>
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.defThird / 200})` }}>Def Right</div>

          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.midThird / 180})` }}>Mid Flank</div>
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.midThird / 150})` }}>Midfield ({hm.midThird}%)</div>
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.midThird / 180})` }}>Mid Flank</div>

          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.finalThird / 140})` }}>Final Left</div>
          <div className="rounded flex items-center justify-center font-bold text-[9px] font-mono text-amber-300 border border-amber-500/40" style={{ backgroundColor: `rgba(245,158,11, ${hm.zone14 / 160})` }}>Zone 14 ({hm.zone14}%)</div>
          <div className="rounded flex items-center justify-center text-[8px] font-mono text-emerald-300" style={{ backgroundColor: `rgba(${isEmerald ? '16,185,129' : '6,182,212'}, ${hm.finalThird / 140})` }}>Final Right</div>
        </div>
      )}

      {/* Header Badge */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={team?.logo} alt="" className="w-5 h-5 object-contain" />
          <span className="text-xs font-bold text-white">{team?.name}</span>
        </div>
        <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold border ${badgeColor}`}>
          {team?.tactics?.systemForm || "4-3-3"}
        </span>
      </div>

      {/* Player Nodes */}
      {!showHeatmap && (
        <div className="relative z-10 w-full h-full my-auto inset-0">
          {pitchNodes.map((p, idx) => (
            <div
              key={idx}
              style={{ left: `${p.pos.x}%`, top: `${p.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            >
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center font-black text-[9px] shadow-lg ${nodeBg}`}>
                  {p.name.slice(0, 3)}
                </div>
                <span className="text-[8px] font-mono text-slate-300 font-semibold bg-slate-950/80 px-1 rounded -mt-0.5">
                  {p.role.split(" ")[0]}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-slate-400 border-t border-slate-800/80 pt-1.5">
        <span className="text-amber-400">Zone 14: {team?.tactics?.zone14Dominance || 80}%</span>
        <span>PPDA: {team?.tactics?.ppda || 9.0}</span>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */
const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [team1Id, setTeam1Id] = useState(1);
  const [team2Id, setTeam2Id] = useState(21);
  const [tacticTweak1, setTacticTweak1] = useState("default");
  const [tacticTweak2, setTacticTweak2] = useState("default");
  const [pressSlider1, setPressSlider1] = useState(50);
  const [pressSlider2, setPressSlider2] = useState(50);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("h2h");
  const [singleTeamId, setSingleTeamId] = useState(1);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        const res = await fetchTeams();
        if (res.data.success && res.data.data.length > 0) {
          setTeams(res.data.data);
          const t1 = res.data.data.find(t => t.name === "Arsenal") || res.data.data[0];
          const t2 = res.data.data.find(t => t.name === "Real Madrid") || res.data.data[1];
          if (t1) setTeam1Id(t1.id);
          if (t2) setTeam2Id(t2.id);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadTeams();
  }, []);

  useEffect(() => {
    const loadComparison = async () => {
      if (!team1Id || !team2Id) return;
      try {
        const res = await compareTeams(team1Id, team2Id, tacticTweak1, tacticTweak2, pressSlider1, pressSlider2);
        if (res.data.success) {
          setComparison(res.data.comparison);
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadComparison();
  }, [team1Id, team2Id, tacticTweak1, tacticTweak2, pressSlider1, pressSlider2]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-emerald-500 dark:text-emerald-400 font-mono text-sm animate-pulse">
        <BrainCircuit className="w-6 h-6 animate-spin mr-2" /> Loading Opta/StatsBomb Tactical Intelligence Engine...
      </div>
    );
  }

  const t1 = comparison?.team1;
  const t2 = comparison?.team2;
  const singleTeam = teams.find(t => t.id === singleTeamId) || teams[0];
  const leagues = ["Premier League", "La Liga", "Serie A", "Bundesliga"];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* ═══ Header & View Switcher ═══ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-emerald-500 dark:text-emerald-400" /> H2H Pro Tactical Matchup & Telemetry
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Opta & StatsBomb-grade Expected Threat (xT), match outcome probability pie chart, spatial heatmaps & duel radar.
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/90 p-1 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setViewMode("h2h")}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              viewMode === "h2h"
                ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Swords className="w-3.5 h-3.5" /> H2H Tactical Matchup
          </button>
          <button
            onClick={() => setViewMode("single")}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              viewMode === "single"
                ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> Club Identity Profile
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
         MODE 1: H2H TACTICAL MATCHUP CENTER (PIE CHARTS, HEATMAPS & BARS)
         ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === "h2h" && (
        <div className="space-y-6">
          {/* Team Selectors & Controls */}
          <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Team 1 Selector & Sliders */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <img src={t1?.logo} alt="" className="w-9 h-9 object-contain" />
                <div className="space-y-1 w-full sm:w-auto">
                  <select
                    value={team1Id}
                    onChange={(e) => setTeam1Id(Number(e.target.value))}
                    className="w-full sm:w-56 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-emerald-500/50 text-xs font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none"
                  >
                    {leagues.map((league) => (
                      <optgroup key={league} label={league}>
                        {teams.filter(t => t.league === league).map((t) => (
                          <option key={t.id} value={t.id}>{t.name} ({t.league})</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-600 dark:text-slate-400 pt-1">
                    <Sliders className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                    <span>Pressing Line:</span>
                    <input
                      type="range" min="20" max="80" value={pressSlider1}
                      onChange={(e) => setPressSlider1(Number(e.target.value))}
                      className="w-24 accent-emerald-500 cursor-pointer"
                    />
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">{pressSlider1}%</span>
                  </div>
                </div>
              </div>

              {/* Heatmap Mode Toggle & VS Divider */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-black text-xs text-slate-600 dark:text-slate-400">
                  VS
                </div>
                <button
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  className={`px-3 py-1 rounded-xl text-[10px] font-bold font-mono transition-all border cursor-pointer ${
                    showHeatmap
                      ? "bg-amber-500 text-slate-950 border-amber-400 shadow-md"
                      : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {showHeatmap ? "🔥 Heatmap Active" : "⚽ Formation View"}
                </button>
              </div>

              {/* Team 2 Selector & Sliders */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto justify-end">
                <div className="space-y-1 w-full sm:w-auto text-right">
                  <select
                    value={team2Id}
                    onChange={(e) => setTeam2Id(Number(e.target.value))}
                    className="w-full sm:w-56 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-cyan-500/50 text-xs font-bold text-cyan-600 dark:text-cyan-400 focus:outline-none"
                  >
                    {leagues.map((league) => (
                      <optgroup key={league} label={league}>
                        {teams.filter(t => t.league === league).map((t) => (
                          <option key={t.id} value={t.id}>{t.name} ({t.league})</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>

                  <div className="flex items-center justify-end gap-2 text-[10px] font-mono text-slate-600 dark:text-slate-400 pt-1">
                    <span className="text-cyan-600 dark:text-cyan-400 font-bold">{pressSlider2}%</span>
                    <input
                      type="range" min="20" max="80" value={pressSlider2}
                      onChange={(e) => setPressSlider2(Number(e.target.value))}
                      className="w-24 accent-cyan-500 cursor-pointer"
                    />
                    <span>:Pressing Line</span>
                    <Sliders className="w-3 h-3 text-cyan-500 dark:text-cyan-400" />
                  </div>
                </div>
                <img src={t2?.logo} alt="" className="w-9 h-9 object-contain" />
              </div>
            </div>
          </div>

          {t1 && t2 && (
            <>
              {/* ═══ Match Outcome Pie Chart & Win Probability Split ═══ */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pie Chart Card */}
                <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-between text-center space-y-3">
                  <h3 className="font-bold text-xs font-mono text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <PieIcon className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Match Outcome Probability
                  </h3>

                  <div className="h-52 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={comparison.pieData}
                          cx="50%" cy="50%"
                          innerRadius={50} outerRadius={75}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {comparison.pieData?.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", fontSize: "12px", color: "#ffffff" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Pie Legend */}
                  <div className="grid grid-cols-3 gap-2 w-full text-[11px] font-mono pt-1 border-t border-slate-200 dark:border-slate-800">
                    <div className="text-emerald-600 dark:text-emerald-400 font-bold">{t1.shortName}: {comparison.winProbabilities?.team1Pct}%</div>
                    <div className="text-amber-600 dark:text-amber-400 font-bold">Draw: {comparison.winProbabilities?.drawPct}%</div>
                    <div className="text-cyan-600 dark:text-cyan-400 font-bold">{t2.shortName}: {comparison.winProbabilities?.team2Pct}%</div>
                  </div>
                </div>

                {/* AI Verdict Banner & Key Tactics */}
                <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-3">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{t1.tactics?.manager} ({t1.tactics?.system})</span>
                    <span className="font-mono text-[10px] bg-slate-900 px-3 py-1 rounded-full border border-slate-800 text-amber-400 font-bold">
                      PRO MATCHUP INTELLIGENCE
                    </span>
                    <span className="font-bold text-cyan-600 dark:text-cyan-400">{t2.tactics?.manager} ({t2.tactics?.system})</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-700 dark:text-emerald-400 block mb-0.5">Tactical Verdict:</strong>
                      {comparison.verdict}
                    </div>
                  </div>

                  {/* Key Battles */}
                  <div className="space-y-1.5">
                    <div className="text-[10px] uppercase font-mono text-slate-600 dark:text-slate-400 font-bold flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Crucial On-Pitch Player Duels:
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {comparison.keyBattles?.map((battle, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-[11px] font-bold text-slate-900 dark:text-slate-200">
                          {battle}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dual Pitch / Spatial Heatmap Visualizers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="flex items-center gap-1.5"><Layers className="w-4 h-4" /> {t1.name} {showHeatmap ? "Spatial Heatmap" : "Tactical Pitch"}</span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">PPDA {t1.tactics?.ppda}</span>
                  </div>
                  <MiniTacticalPitch team={t1} color="emerald" pressIntensity={pressSlider1} showHeatmap={showHeatmap} />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-cyan-600 dark:text-cyan-400">
                    <span className="flex items-center gap-1.5"><Layers className="w-4 h-4" /> {t2.name} {showHeatmap ? "Spatial Heatmap" : "Tactical Pitch"}</span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">PPDA {t2.tactics?.ppda}</span>
                  </div>
                  <MiniTacticalPitch team={t2} color="cyan" pressIntensity={pressSlider2} showHeatmap={showHeatmap} />
                </div>
              </div>

              {/* ═══ Multi-Metric Comparison Bar Chart ═══ */}
              <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-cyan-600 dark:text-cyan-400" /> Multi-Metric H2H Comparative Telemetry
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={comparison.barComparisonMetrics}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="metric" stroke="#64748b" fontSize={11} />
                      <YAxis stroke="#64748b" fontSize={11} />
                      <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", fontSize: "12px", color: "#ffffff" }} />
                      <Legend wrapperStyle={{ fontSize: "12px", color: "#64748b" }} />
                      <Bar dataKey={t1.name} fill="#10b981" radius={[4, 4, 0, 0]} />
                      <Bar dataKey={t2.name} fill="#06b6d4" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Grid: 7-Axis Radar + Opta Telemetry Table */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 7-Axis Radar */}
                <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> 7-Axis Tactical Hexagon Radar
                  </h3>
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={comparison.combinedRadar}>
                        <PolarGrid stroke="#334155" />
                        <PolarAngleAxis dataKey="attribute" stroke="#64748b" fontSize={10} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={9} />
                        <Radar name={t1.name} dataKey={t1.name} stroke="#10b981" fill="#10b981" fillOpacity={0.45} />
                        <Radar name={t2.name} dataKey={t2.name} stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.45} />
                        <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", fontSize: "12px", color: "#ffffff" }} />
                        <Legend wrapperStyle={{ fontSize: "12px", color: "#64748b" }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Opta Telemetry Table */}
                <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Pro Opta / StatsBomb Metric Sheet
                  </h3>
                  <div className="space-y-2">
                    {[
                      { label: "Tactical Football IQ", v1: t1.tactics?.footballIQ, v2: t2.tactics?.footballIQ },
                      { label: "PPDA (Passes / Def Action)", v1: t1.tactics?.ppda, v2: t2.tactics?.ppda },
                      { label: "Final Third Field Tilt %", v1: `${t1.tactics?.fieldTilt}%`, v2: `${t2.tactics?.fieldTilt}%` },
                      { label: "Expected Threat (xT) Passes", v1: t1.tactics?.xTPasses, v2: t2.tactics?.xTPasses },
                      { label: "Expected Threat (xT) Carries", v1: t1.tactics?.xTCarries, v2: t2.tactics?.xTCarries },
                      { label: "Progressive Passes / 90", v1: t1.tactics?.progPasses, v2: t2.tactics?.progPasses },
                      { label: "Progressive Carries / 90", v1: t1.tactics?.progCarries, v2: t2.tactics?.progCarries },
                      { label: "Zone 14 Dominance %", v1: `${t1.tactics?.zone14Dominance}%`, v2: `${t2.tactics?.zone14Dominance}%` },
                      { label: "Clean Sheets", v1: t1.metrics?.cleanSheets, v2: t2.metrics?.cleanSheets },
                    ].map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                        <span className="font-mono font-black text-emerald-600 dark:text-emerald-400 w-16 text-left">{m.v1}</span>
                        <span className="text-slate-700 dark:text-slate-300 font-medium text-center flex-1 px-2">{m.label}</span>
                        <span className="font-mono font-black text-cyan-600 dark:text-cyan-400 w-16 text-right">{m.v2}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
         MODE 2: SINGLE CLUB IDENTITY PROFILE
         ═══════════════════════════════════════════════════════════════════════ */}
      {viewMode === "single" && (
        <div className="space-y-6">
          <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-4">
            <label className="text-xs font-mono text-slate-600 dark:text-slate-400 uppercase font-bold shrink-0">Select Club Profile:</label>
            <select
              value={singleTeamId}
              onChange={(e) => setSingleTeamId(Number(e.target.value))}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-emerald-500/50 text-xs font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none flex-1 max-w-md"
            >
              {leagues.map((league) => (
                <optgroup key={league} label={league}>
                  {teams.filter(t => t.league === league).map((t) => (
                    <option key={t.id} value={t.id}>{t.name} ({t.league})</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {singleTeam && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-3 p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <img src={singleTeam.logo} alt="" className="w-20 h-20 object-contain drop-shadow-lg" />
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                      Rank #{singleTeam.rank} · {singleTeam.league}
                    </span>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-1">{singleTeam.name}</h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">
                      Manager: <strong className="text-slate-900 dark:text-white">{singleTeam.tactics?.manager}</strong> · System: <strong className="text-emerald-600 dark:text-emerald-400">{singleTeam.tactics?.system}</strong>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Tactical IQ</div>
                    <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{singleTeam.tactics?.footballIQ}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-[10px] uppercase font-mono text-slate-400">PPDA Press</div>
                    <div className="text-xl font-black text-amber-600 dark:text-amber-400 mt-0.5">{singleTeam.tactics?.ppda}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-[10px] uppercase font-mono text-slate-400">Field Tilt</div>
                    <div className="text-xl font-black text-cyan-600 dark:text-cyan-400 mt-0.5">{singleTeam.tactics?.fieldTilt}%</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
                    <div className="text-[10px] uppercase font-mono text-slate-400">Points</div>
                    <div className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{singleTeam.points}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Tactical Attributes Radar
                </h3>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={singleTeam.radar}>
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="attribute" stroke="#64748b" fontSize={10} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={9} />
                      <Radar name={singleTeam.name} dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.5} />
                      <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "12px", fontSize: "12px", color: "#ffffff" }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-600 dark:text-cyan-400" /> Tactical Formation & Passing Network
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <MiniTacticalPitch team={singleTeam} color="emerald" pressIntensity={50} showHeatmap={showHeatmap} />

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
                      <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Primary Pass Channels (Avg / 90)</div>
                      {singleTeam.tactics?.passingNetwork?.map((link, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{link.from}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{link.to}</span>
                          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{link.value} passes</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      <div>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold block mb-1">Key Tactical Strength:</span>
                        <p className="text-slate-700 dark:text-slate-300">{singleTeam.tactics?.strength}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                        <span className="text-rose-600 dark:text-rose-400 font-bold block mb-1">Tactical Vulnerability:</span>
                        <p className="text-slate-700 dark:text-slate-300">{singleTeam.tactics?.weakness}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Teams;
