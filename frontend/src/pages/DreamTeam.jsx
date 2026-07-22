import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Crown,
  Sparkles,
  Shield,
  RotateCcw,
  Shirt,
  Trophy,
  Target,
  Zap,
  UserPlus,
  Search,
  Check,
  X,
  ChevronDown,
  Star,
  Activity,
  Filter
} from "lucide-react";
import { fetchPlayers } from "../api";

/* ═══════════════════════════════════════════════════════════════════════
   FORMATIONS DATABASE WITH PERFECT VERTICAL & HORIZONTAL BREATHING ROOM
   ═══════════════════════════════════════════════════════════════════════ */
const FORMATIONS = {
  "4-3-3": {
    label: "4-3-3",
    positions: [
      { id: "GK", label: "GK", x: 50, y: 88, type: "Goalkeeper" },
      { id: "LB", label: "LB", x: 15, y: 70, type: "Defender" },
      { id: "CB1", label: "CB", x: 37, y: 72, type: "Defender" },
      { id: "CB2", label: "CB", x: 63, y: 72, type: "Defender" },
      { id: "RB", label: "RB", x: 85, y: 70, type: "Defender" },
      { id: "CM1", label: "LCM", x: 23, y: 46, type: "Midfielder" },
      { id: "CM2", label: "CM", x: 50, y: 52, type: "Midfielder" },
      { id: "CM3", label: "RCM", x: 77, y: 46, type: "Midfielder" },
      { id: "LW", label: "LW", x: 18, y: 22, type: "Forward" },
      { id: "ST", label: "ST", x: 50, y: 16, type: "Forward" },
      { id: "RW", label: "RW", x: 82, y: 22, type: "Forward" },
    ],
  },
  "4-4-2": {
    label: "4-4-2",
    positions: [
      { id: "GK", label: "GK", x: 50, y: 88, type: "Goalkeeper" },
      { id: "LB", label: "LB", x: 15, y: 70, type: "Defender" },
      { id: "CB1", label: "CB", x: 37, y: 72, type: "Defender" },
      { id: "CB2", label: "CB", x: 63, y: 72, type: "Defender" },
      { id: "RB", label: "RB", x: 85, y: 70, type: "Defender" },
      { id: "LM", label: "LM", x: 16, y: 46, type: "Midfielder" },
      { id: "CM1", label: "CM", x: 38, y: 50, type: "Midfielder" },
      { id: "CM2", label: "CM", x: 62, y: 50, type: "Midfielder" },
      { id: "RM", label: "RM", x: 84, y: 46, type: "Midfielder" },
      { id: "ST1", label: "ST", x: 36, y: 18, type: "Forward" },
      { id: "ST2", label: "ST", x: 64, y: 18, type: "Forward" },
    ],
  },
  "3-5-2": {
    label: "3-5-2",
    positions: [
      { id: "GK", label: "GK", x: 50, y: 88, type: "Goalkeeper" },
      { id: "CB1", label: "CB", x: 26, y: 73, type: "Defender" },
      { id: "CB2", label: "CB", x: 50, y: 75, type: "Defender" },
      { id: "CB3", label: "CB", x: 74, y: 73, type: "Defender" },
      { id: "LWB", label: "LWB", x: 12, y: 48, type: "Defender" },
      { id: "CM1", label: "LCM", x: 33, y: 52, type: "Midfielder" },
      { id: "CM2", label: "CAM", x: 50, y: 42, type: "Midfielder" },
      { id: "CM3", label: "RCM", x: 67, y: 52, type: "Midfielder" },
      { id: "RWB", label: "RWB", x: 88, y: 48, type: "Defender" },
      { id: "ST1", label: "ST", x: 36, y: 18, type: "Forward" },
      { id: "ST2", label: "ST", x: 64, y: 18, type: "Forward" },
    ],
  },
  "4-2-3-1": {
    label: "4-2-3-1",
    positions: [
      { id: "GK", label: "GK", x: 50, y: 88, type: "Goalkeeper" },
      { id: "LB", label: "LB", x: 15, y: 70, type: "Defender" },
      { id: "CB1", label: "CB", x: 37, y: 72, type: "Defender" },
      { id: "CB2", label: "CB", x: 63, y: 72, type: "Defender" },
      { id: "RB", label: "RB", x: 85, y: 70, type: "Defender" },
      { id: "CDM1", label: "LDM", x: 36, y: 56, type: "Midfielder" },
      { id: "CDM2", label: "RDM", x: 64, y: 56, type: "Midfielder" },
      { id: "LAM", label: "LAM", x: 20, y: 36, type: "Midfielder" },
      { id: "CAM", label: "CAM", x: 50, y: 33, type: "Midfielder" },
      { id: "RAM", label: "RAM", x: 80, y: 36, type: "Midfielder" },
      { id: "ST", label: "ST", x: 50, y: 16, type: "Forward" },
    ],
  },
  "3-4-3": {
    label: "3-4-3",
    positions: [
      { id: "GK", label: "GK", x: 50, y: 88, type: "Goalkeeper" },
      { id: "CB1", label: "CB", x: 26, y: 73, type: "Defender" },
      { id: "CB2", label: "CB", x: 50, y: 75, type: "Defender" },
      { id: "CB3", label: "CB", x: 74, y: 73, type: "Defender" },
      { id: "LM", label: "LM", x: 16, y: 48, type: "Midfielder" },
      { id: "CM1", label: "CM", x: 38, y: 52, type: "Midfielder" },
      { id: "CM2", label: "CM", x: 62, y: 52, type: "Midfielder" },
      { id: "RM", label: "RM", x: 84, y: 48, type: "Midfielder" },
      { id: "LW", label: "LW", x: 20, y: 22, type: "Forward" },
      { id: "ST", label: "ST", x: 50, y: 16, type: "Forward" },
      { id: "RW", label: "RW", x: 80, y: 22, type: "Forward" },
    ],
  },
};

const TYPE_COLORS = {
  Goalkeeper: { bg: "from-amber-500 to-amber-600", border: "border-amber-400", text: "text-amber-400", glow: "shadow-amber-500/40" },
  Defender: { bg: "from-cyan-500 to-blue-600", border: "border-cyan-400", text: "text-cyan-400", glow: "shadow-cyan-500/40" },
  Midfielder: { bg: "from-emerald-500 to-teal-600", border: "border-emerald-400", text: "text-emerald-400", glow: "shadow-emerald-500/40" },
  Forward: { bg: "from-rose-500 to-red-600", border: "border-rose-400", text: "text-rose-400", glow: "shadow-rose-500/40" },
};

/* ─── Pitch SVG Graphics ─── */
const PitchLines = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 680 1050" preserveAspectRatio="none">
    <defs>
      <linearGradient id="pitchGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#064e3b" />
        <stop offset="30%" stopColor="#053d30" />
        <stop offset="50%" stopColor="#042f25" />
        <stop offset="70%" stopColor="#053d30" />
        <stop offset="100%" stopColor="#064e3b" />
      </linearGradient>
    </defs>
    <rect width="680" height="1050" fill="url(#pitchGrad)" />
    {/* Pitch boundary */}
    <rect x="30" y="30" width="620" height="990" fill="none" stroke="#34d399" strokeWidth="2.5" strokeOpacity="0.35" />
    {/* Halfway line */}
    <line x1="30" y1="525" x2="650" y2="525" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    {/* Center circle */}
    <circle cx="340" cy="525" r="80" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    <circle cx="340" cy="525" r="4" fill="#34d399" fillOpacity="0.4" />
    {/* Top penalty area */}
    <rect x="168" y="30" width="344" height="165" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    <rect x="238" y="30" width="204" height="60" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    <circle cx="340" cy="150" r="4" fill="#34d399" fillOpacity="0.3" />
    {/* Bottom penalty area */}
    <rect x="168" y="855" width="344" height="165" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    <rect x="238" y="960" width="204" height="60" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.3" />
    <circle cx="340" cy="900" r="4" fill="#34d399" fillOpacity="0.3" />
    {/* Corner arcs */}
    <path d="M30,50 Q50,30 70,30" fill="none" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.25" />
    <path d="M610,30 Q630,30 650,50" fill="none" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.25" />
    <path d="M30,1000 Q50,1020 70,1020" fill="none" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.25" />
    <path d="M610,1020 Q630,1020 650,1000" fill="none" stroke="#34d399" strokeWidth="1.5" strokeOpacity="0.25" />
    {/* Pitch stripes */}
    {[...Array(12)].map((_, i) => (
      <rect key={i} x="30" y={30 + i * 82.5} width="620" height="82.5" fill={i % 2 === 0 ? "rgba(16,185,129,0.03)" : "rgba(0,0,0,0.04)"} />
    ))}
  </svg>
);

/* ─── Player Position Slot on Pitch ─── */
const PositionSlot = ({ pos, player, isActive, onSelect, onRemove }) => {
  const colors = TYPE_COLORS[pos.type] || TYPE_COLORS.Midfielder;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer group"
      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
      onClick={() => onSelect(pos)}
    >
      {player ? (
        /* ── Filled Slot ── */
        <div className="flex flex-col items-center animate-scale-in max-w-[70px] sm:max-w-[90px]">
          <div className={`relative w-8 h-8 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br ${colors.bg} border-2 ${colors.border} flex items-center justify-center shadow-md ${colors.glow} transition-all group-hover:scale-110`}>
            <span className="text-white font-black text-[10px] sm:text-xs md:text-sm drop-shadow">{player.number}</span>
            {/* Remove button */}
            <button
              onClick={(e) => { e.stopPropagation(); onRemove(pos.id); }}
              className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-500 border border-slate-900 flex items-center justify-center transition-all hover:scale-125 shadow-md"
            >
              <X className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
            </button>
          </div>
          <div className="mt-0.5 px-1 py-0.5 rounded bg-slate-950/90 border border-slate-700/60 backdrop-blur-md max-w-full text-center">
            <span className="text-[8px] sm:text-[10px] font-bold text-white truncate block max-w-[58px] sm:max-w-[80px] leading-none">
              {player.name.split(" ").pop()}
            </span>
          </div>
          <span className={`text-[7px] sm:text-[9px] font-mono font-bold ${colors.text} mt-0.5 leading-none`}>
            {player.seasonStats?.goals || 0}G · {player.seasonStats?.assists || 0}A
          </span>
        </div>
      ) : (
        /* ── Empty Slot ── */
        <div className="flex flex-col items-center">
          <div className={`w-7 h-7 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full border-2 border-dashed ${colors.border} bg-slate-950/70 backdrop-blur-md flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-slate-900 ${isActive ? "border-solid scale-110 bg-slate-900 animate-pulse ring-2 ring-emerald-400/50" : ""}`}>
            <UserPlus className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${colors.text} opacity-70 group-hover:opacity-100`} />
          </div>
          <span className={`mt-0.5 text-[8px] sm:text-[9px] font-bold ${colors.text} font-mono tracking-tight`}>{pos.label}</span>
        </div>
      )}
    </div>
  );
};

/* ─── Player Search Card ─── */
const PlayerSearchCard = ({ player, onPick, isSelected }) => {
  const posColors = {
    Goalkeeper: "text-amber-600 dark:text-amber-400 bg-amber-500/15 border-amber-500/30",
    Defender: "text-cyan-600 dark:text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
    Midfielder: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
    Forward: "text-rose-600 dark:text-rose-400 bg-rose-500/15 border-rose-500/30",
  };
  const posKey = player.position?.includes("Goalkeeper") ? "Goalkeeper"
    : player.position?.includes("Defender") ? "Defender"
      : player.position?.includes("Midfielder") ? "Midfielder" : "Forward";
  const badgeClass = posColors[posKey] || posColors.Forward;

  return (
    <button
      onClick={() => onPick(player)}
      disabled={isSelected}
      className={`w-full text-left p-2.5 sm:p-3 rounded-xl border transition-all ${
        isSelected
          ? "border-emerald-500/50 bg-emerald-500/10 opacity-50 cursor-not-allowed"
          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-500/40 hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer"
      }`}
    >
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center font-black text-xs ${posKey === "Goalkeeper" ? "text-amber-600 dark:text-amber-400" : posKey === "Defender" ? "text-cyan-600 dark:text-cyan-400" : posKey === "Midfielder" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
          {player.number}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{player.name}</div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{player.team}</div>
        </div>
        <div className="flex flex-col items-end gap-0.5 shrink-0">
          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold border ${badgeClass}`}>
            {posKey.substring(0, 3).toUpperCase()}
          </span>
          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
            {player.seasonStats?.goals || 0}G/{player.seasonStats?.assists || 0}A
          </span>
        </div>
      </div>
    </button>
  );
};

/* ═══════════════════════════════════════════════════════════════════════
   MAIN DREAM TEAM COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */
const DreamTeam = () => {
  const [allPlayers, setAllPlayers] = useState([]);
  const [formation, setFormation] = useState("4-3-3");
  const [squad, setSquad] = useState({});
  const [activeSlot, setActiveSlot] = useState(null);
  const [search, setSearch] = useState("");
  const [filterLeague, setFilterLeague] = useState("ALL");
  const [filterPos, setFilterPos] = useState("ALL");
  const [showFormationDropdown, setShowFormationDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [teamName, setTeamName] = useState("My Dream XI");
  const [editingName, setEditingName] = useState(false);

  /* Load all 2000 players */
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchPlayers({ limit: 2000, page: 1 });
        if (res.data.success) setAllPlayers(res.data.data);
      } catch (err) {
        console.error("Failed to load players:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  /* Load from localStorage */
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dream_xi_squad");
      const savedFormation = localStorage.getItem("dream_xi_formation");
      const savedName = localStorage.getItem("dream_xi_name");
      if (saved) setSquad(JSON.parse(saved));
      if (savedFormation && FORMATIONS[savedFormation]) setFormation(savedFormation);
      if (savedName) setTeamName(savedName);
    } catch {}
  }, []);

  /* Auto-save to localStorage */
  useEffect(() => {
    localStorage.setItem("dream_xi_squad", JSON.stringify(squad));
    localStorage.setItem("dream_xi_formation", formation);
    localStorage.setItem("dream_xi_name", teamName);
  }, [squad, formation, teamName]);

  const currentFormation = FORMATIONS[formation];
  const filledCount = Object.keys(squad).length;
  const selectedPlayerIds = useMemo(() => new Set(Object.values(squad).map(p => p.id)), [squad]);

  /* Map position type for filtering */
  const mapPlayerToType = useCallback((player) => {
    if (player.position?.includes("Goalkeeper")) return "Goalkeeper";
    if (player.position?.includes("Defender")) return "Defender";
    if (player.position?.includes("Midfielder")) return "Midfielder";
    return "Forward";
  }, []);

  /* Filtered players for search panel */
  const filteredPlayers = useMemo(() => {
    let result = allPlayers;
    if (filterLeague !== "ALL") {
      result = result.filter(p => p.league === filterLeague);
    }
    if (filterPos !== "ALL") {
      result = result.filter(p => mapPlayerToType(p) === filterPos);
    }
    if (activeSlot && filterPos === "ALL") {
      const slotType = activeSlot.type;
      result = [...result].sort((a, b) => {
        const aMatch = mapPlayerToType(a) === slotType ? 0 : 1;
        const bMatch = mapPlayerToType(b) === slotType ? 0 : 1;
        return aMatch - bMatch;
      });
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.team.toLowerCase().includes(q)
      );
    }
    return result.slice(0, 80);
  }, [allPlayers, filterLeague, filterPos, search, activeSlot, mapPlayerToType]);

  /* Handlers */
  const handleSlotSelect = (pos) => {
    if (squad[pos.id]) return;
    setActiveSlot(pos);
  };

  const handlePickPlayer = (player) => {
    if (!activeSlot) {
      const playerType = mapPlayerToType(player);
      const emptySlot = currentFormation.positions.find(
        p => p.type === playerType && !squad[p.id]
      ) || currentFormation.positions.find(p => !squad[p.id]);
      if (emptySlot) {
        setSquad(prev => ({ ...prev, [emptySlot.id]: player }));
      }
    } else {
      setSquad(prev => ({ ...prev, [activeSlot.id]: player }));
      setActiveSlot(null);
    }
  };

  const handleRemovePlayer = (posId) => {
    setSquad(prev => {
      const next = { ...prev };
      delete next[posId];
      return next;
    });
  };

  const handleReset = () => {
    setSquad({});
    setActiveSlot(null);
  };

  const handleFormationChange = (f) => {
    setFormation(f);
    setSquad({});
    setActiveSlot(null);
    setShowFormationDropdown(false);
  };

  /* Dynamic Team Rating calculation (60 - 100) */
  const teamRating = useMemo(() => {
    const players = Object.values(squad);
    if (players.length === 0) return 0;

    const playerRatings = players.map(p => {
      const g = p.seasonStats?.goals || 0;
      const a = p.seasonStats?.assists || 0;
      let statPoints = (g * 0.8) + (a * 0.6);
      let ovr = 72 + Math.floor(statPoints);
      if (p.league === "Premier League" || p.league === "La Liga") ovr += 2;
      return Math.min(97, ovr);
    });

    const avgPlayerOvr = playerRatings.reduce((sum, r) => sum + r, 0) / players.length;

    const leagueCounts = {};
    players.forEach(p => {
      leagueCounts[p.league] = (leagueCounts[p.league] || 0) + 1;
    });
    const maxSameLeague = Math.max(...Object.values(leagueCounts));
    const chemistryBonus = Math.min(5, Math.floor(maxSameLeague * 0.6));

    const fillRatio = players.length / 11;
    const baseTeamScore = avgPlayerOvr + chemistryBonus;

    const scaledScore = 60 + ((baseTeamScore - 60) * (fillRatio * 0.65 + 0.35));
    return Math.round(Math.min(100, Math.max(60, scaledScore)));
  }, [squad]);

  return (
    <div className="space-y-4 sm:space-y-5 animate-fade-in pb-12">
      {/* ═══ Header ═══ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
            <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            {editingName ? (
              <input
                autoFocus
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                onBlur={() => setEditingName(false)}
                onKeyDown={(e) => e.key === "Enter" && setEditingName(false)}
                className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white bg-transparent border-b-2 border-emerald-500 outline-none pb-0.5"
                maxLength={30}
              />
            ) : (
              <h1
                className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white cursor-pointer hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors flex items-center gap-2"
                onClick={() => setEditingName(true)}
              >
                {teamName}
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 dark:text-amber-400" />
              </h1>
            )}
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Build your ultimate XI from 2,000+ players across Europe's top 4 leagues
            </p>
          </div>
        </div>

        {/* Action Buttons: PC Dropdown & Mobile Reset */}
        <div className="flex items-center gap-2">
          {/* PC Formation Dropdown Button */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowFormationDropdown(!showFormationDropdown)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white hover:border-emerald-500/50 transition-all shadow-sm cursor-pointer"
            >
              <Shield className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              {formation}
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${showFormationDropdown ? "rotate-180" : ""}`} />
            </button>
            {showFormationDropdown && (
              <div className="absolute top-full mt-1 right-0 w-44 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                {Object.keys(FORMATIONS).map(f => (
                  <button
                    key={f}
                    onClick={() => handleFormationChange(f)}
                    className={`w-full text-left px-4 py-2.5 text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                      f === formation
                        ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-l-2 border-emerald-500"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border-l-2 border-transparent"
                    }`}
                  >
                    <span>{f}</span>
                    {f === formation && <Star className="w-3.5 h-3.5 fill-emerald-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/40 transition-all shadow-sm cursor-pointer ml-auto sm:ml-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Mobile-Only Horizontal Formation Selector Pills */}
      <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
        <span className="text-[11px] font-mono text-slate-500 shrink-0 font-bold flex items-center gap-1">
          <Shield className="w-3.5 h-3.5 text-emerald-500" /> Formation:
        </span>
        {Object.keys(FORMATIONS).map(f => (
          <button
            key={f}
            onClick={() => handleFormationChange(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border cursor-pointer shrink-0 ${
              f === formation
                ? "bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-md shadow-emerald-500/20"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* ═══ Stats Bar ═══ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <Shirt className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Squad</div>
            <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white">{filledCount}<span className="text-slate-400 dark:text-slate-500">/11</span></div>
          </div>
        </div>
        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 dark:text-amber-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Team Rating</div>
            <div className={`text-base sm:text-lg font-black ${teamRating >= 85 ? "text-emerald-600 dark:text-emerald-400" : teamRating >= 70 ? "text-amber-600 dark:text-amber-400" : "text-slate-700 dark:text-slate-300"}`}>
              {filledCount > 0 ? teamRating : "—"}
            </div>
          </div>
        </div>
        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <Target className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Total Goals</div>
            <div className="text-base sm:text-lg font-black text-cyan-600 dark:text-cyan-400">
              {Object.values(squad).reduce((s, p) => s + (p.seasonStats?.goals || 0), 0)}
            </div>
          </div>
        </div>
        <div className="p-3 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 sm:gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600 dark:text-rose-400" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400">Total Assists</div>
            <div className="text-base sm:text-lg font-black text-rose-600 dark:text-rose-400">
              {Object.values(squad).reduce((s, p) => s + (p.seasonStats?.assists || 0), 0)}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Main Grid: Pitch + Player Panel ═══ */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* ── Pitch Area (3 cols) ── */}
        <div className="lg:col-span-3">
          <div className="relative w-full aspect-[68/105] rounded-3xl overflow-hidden border-2 border-emerald-500/20 shadow-2xl shadow-emerald-950/30">
            <PitchLines />

            {/* Top Pitch Overlay: Formation Badge & Active Slot Hint */}
            <div className="absolute top-2.5 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
              <div className="px-3 py-1 rounded-full bg-slate-950/80 border border-slate-700/50 backdrop-blur-md">
                <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-300 tracking-widest">{formation} FORMATION</span>
              </div>

              {activeSlot && (
                <div className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 backdrop-blur-md animate-pulse">
                  <span className="text-[9px] sm:text-[10px] font-bold text-emerald-300">
                    ⚽ Picking: {activeSlot.label}
                  </span>
                </div>
              )}
            </div>

            {/* Completed XI Celebration Banner (Top Centered to avoid player overlap) */}
            {filledCount === 11 && (
              <div className="absolute top-10 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
                <div className="px-4 py-1.5 rounded-full bg-slate-950/90 border border-amber-400/60 backdrop-blur-xl animate-bounce shadow-xl">
                  <span className="text-xs font-black text-amber-300 flex items-center gap-1.5">
                    <Crown className="w-4 h-4 fill-amber-400" /> Dream XI Complete! Rating: {teamRating}
                  </span>
                </div>
              </div>
            )}

            {/* Position Slots */}
            {currentFormation.positions.map(pos => (
              <PositionSlot
                key={pos.id}
                pos={pos}
                player={squad[pos.id]}
                isActive={activeSlot?.id === pos.id}
                onSelect={handleSlotSelect}
                onRemove={handleRemovePlayer}
              />
            ))}
          </div>
        </div>

        {/* ── Player Selection Panel (2 cols) ── */}
        <div className="lg:col-span-2 space-y-3">
          <div className="rounded-2xl glass-panel border border-slate-200 dark:border-slate-800/80 overflow-hidden">
            {/* Panel Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800/60 bg-slate-100/60 dark:bg-slate-900/50">
              <h2 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Player Pool
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 font-normal ml-auto">
                  {allPlayers.length.toLocaleString()} players
                </span>
              </h2>
            </div>

            {/* Search */}
            <div className="px-3 pt-3">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search Messi, Mbappé, Kane..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500/60 transition-all"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="px-3 pt-2 flex gap-2">
              <select
                value={filterLeague}
                onChange={(e) => setFilterLeague(e.target.value)}
                className="flex-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 focus:outline-none"
              >
                <option value="ALL">All Leagues</option>
                <option value="Premier League">Premier League</option>
                <option value="La Liga">La Liga</option>
                <option value="Serie A">Serie A</option>
                <option value="Bundesliga">Bundesliga</option>
              </select>
              <select
                value={filterPos}
                onChange={(e) => setFilterPos(e.target.value)}
                className="flex-1 px-2 py-1.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 focus:outline-none"
              >
                <option value="ALL">All Positions</option>
                <option value="Goalkeeper">Goalkeepers</option>
                <option value="Defender">Defenders</option>
                <option value="Midfielder">Midfielders</option>
                <option value="Forward">Forwards</option>
              </select>
            </div>

            {/* Active slot hint */}
            {activeSlot && (
              <div className="mx-3 mt-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                  Picking for: <strong>{activeSlot.label}</strong> ({activeSlot.type})
                </span>
                <button
                  onClick={() => setActiveSlot(null)}
                  className="ml-auto text-slate-400 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Player List */}
            <div className="p-3 space-y-2 max-h-[560px] overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center p-12 text-emerald-600 dark:text-emerald-400 font-mono text-xs animate-pulse">
                  <Activity className="w-5 h-5 animate-spin mr-2" /> Loading 2,000 players...
                </div>
              ) : filteredPlayers.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No players found. Try different filters.
                </div>
              ) : (
                filteredPlayers.map(p => (
                  <PlayerSearchCard
                    key={p.id}
                    player={p}
                    onPick={handlePickPlayer}
                    isSelected={selectedPlayerIds.has(p.id)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ═══ Selected Squad Roster Bar ═══ */}
      {filledCount > 0 && (
        <div className="rounded-2xl glass-panel border border-slate-200 dark:border-slate-800/80 p-4">
          <h3 className="text-xs uppercase font-mono text-slate-600 dark:text-slate-400 font-semibold tracking-wider mb-3 flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            Your Squad Roster ({filledCount}/11)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2">
            {currentFormation.positions.map(pos => {
              const player = squad[pos.id];
              const colors = TYPE_COLORS[pos.type];
              return (
                <div
                  key={pos.id}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    player
                      ? `bg-white dark:bg-gradient-to-b dark:from-slate-900/90 dark:to-slate-950 ${colors.border} shadow-sm`
                      : "border-slate-200 dark:border-slate-800 border-dashed bg-slate-100/50 dark:bg-slate-950/50"
                  }`}
                >
                  <div className={`text-[9px] font-mono font-bold uppercase tracking-widest mb-1 ${player ? colors.text : "text-slate-500"}`}>
                    {pos.label}
                  </div>
                  {player ? (
                    <>
                      <div className="text-[11px] font-bold text-slate-900 dark:text-white truncate">{player.name.split(" ").pop()}</div>
                      <div className="text-[9px] text-slate-500 dark:text-slate-400 truncate">{player.team}</div>
                    </>
                  ) : (
                    <div className="text-[11px] text-slate-400 dark:text-slate-600 italic">Empty</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DreamTeam;
