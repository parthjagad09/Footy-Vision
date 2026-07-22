import React, { useEffect, useState } from "react";
import {
  fetchTransfers,
  fetchTransferStats,
  fetchClubNetSpend,
  fetchTransferRumours,
  simulateTransfer
} from "../api";
import {
  ArrowLeftRight,
  Search,
  Filter,
  Flame,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Briefcase,
  Layers,
  Sparkles,
  Newspaper,
  Calculator,
  ChevronLeft,
  ChevronRight,
  Zap,
  Info,
  Clock,
  ShieldAlert,
  X,
  ExternalLink,
  Award,
  BarChart2,
  UserCheck
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  Cell
} from "recharts";

const Transfers = () => {
  const [activeTab, setActiveTab] = useState("deals"); // 'deals' | 'top10' | 'netspend' | 'rumours' | 'simulator'
  
  // Data States
  const [transfers, setTransfers] = useState([]);
  const [stats, setStats] = useState(null);
  const [netSpend, setNetSpend] = useState([]);
  const [rumours, setRumours] = useState([]);
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  
  // Filter States
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [dealType, setDealType] = useState("ALL"); // 'ALL' | 'Completed' | 'Upcoming'
  const [league, setLeague] = useState("ALL");
  const [feeTier, setFeeTier] = useState("ALL");
  const [windowPeriod, setWindowPeriod] = useState("ALL");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Simulator Form State
  const [simTarget, setSimTarget] = useState({
    player: "Florian Wirtz",
    fromTeam: "Bayer Leverkusen",
    toTeam: "Real Madrid",
    proposedFee: 130,
    proposedWage: 280
  });
  const [simResult, setSimResult] = useState(null);
  const [simLoading, setSimLoading] = useState(false);

  // Watchlist State (saved transfers)
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("transfer_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleWatchlist = (transferId) => {
    const next = watchlist.includes(transferId)
      ? watchlist.filter(id => id !== transferId)
      : [...watchlist, transferId];
    setWatchlist(next);
    localStorage.setItem("transfer_watchlist", JSON.stringify(next));
  };

  useEffect(() => {
    fetchTransferStats().then(res => {
      if (res.data.success) setStats(res.data.data);
    }).catch(console.error);

    fetchClubNetSpend().then(res => {
      if (res.data.success) setNetSpend(res.data.data);
    }).catch(console.error);

    fetchTransferRumours().then(res => {
      if (res.data.success) setRumours(res.data.data);
    }).catch(console.error);
  }, []);

  useEffect(() => {
    const loadTransfers = async () => {
      setLoading(true);
      try {
        const params = {
          search,
          status,
          dealType,
          league,
          feeTier: feeTier === "ALL" ? "" : feeTier,
          window: windowPeriod,
          page,
          limit: 12
        };
        const res = await fetchTransfers(params);
        if (res.data.success) {
          setTransfers(res.data.data);
          setTotalPages(res.data.totalPages);
          setTotalCount(res.data.totalCount);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadTransfers();
  }, [search, status, dealType, league, feeTier, windowPeriod, page]);

  const handleSimulate = async (e) => {
    if (e) e.preventDefault();
    setSimLoading(true);
    try {
      const res = await simulateTransfer(simTarget);
      if (res.data.success) {
        setSimResult(res.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSimLoading(false);
    }
  };

  const getStatusBadge = (st = "") => {
    if (st.includes("DONE")) {
      return "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/40";
    }
    if (st.includes("HERE WE GO")) {
      return "bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/40 animate-pulse";
    }
    if (st.includes("ADVANCED")) {
      return "bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/40";
    }
    return "bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/40";
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Top Header & Market Metrics Ticker */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-100 dark:bg-gradient-to-r dark:from-slate-900 dark:via-slate-900/90 dark:to-emerald-950/40 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <ArrowLeftRight className="w-6 h-6" />
            </span>
            <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              2026-2027 Football Transfer Hub
            </h1>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
              Summer 2026 Live
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-2xl">
            Official confirmed signings, deadline day mega-deals, rumor intelligence, club net spend balance, and tactical fit analytics for the 2026/27 season.
          </p>
        </div>

        {/* Quick Ticker Metrics */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0 z-10 text-xs">
            <div className="p-3 rounded-2xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 shadow-sm">
              <div className="text-slate-500 dark:text-slate-400 font-medium">Market Spend</div>
              <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                €{(stats.totalSpendMillions / 1000).toFixed(2)}B
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 shadow-sm">
              <div className="text-slate-500 dark:text-slate-400 font-medium">Completed Deals</div>
              <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                {stats.doneDealsCount} / {stats.totalDeals}
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 shadow-sm">
              <div className="text-slate-500 dark:text-slate-400 font-medium">Record Fee</div>
              <div className="text-lg font-black text-amber-600 dark:text-amber-400 mt-0.5">
                €{stats.highestFeeDeal?.fee}M
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 shadow-sm">
              <div className="text-slate-500 dark:text-slate-400 font-medium">Window Closes In</div>
              <div className="text-lg font-black text-cyan-600 dark:text-cyan-400 mt-0.5">
                {stats.daysRemainingInWindow} Days
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800/80 pb-3">
        {[
          { id: "deals", label: "Transfer Market Grid", icon: ArrowLeftRight },
          { id: "top10", label: "Top 10 Mega Transfers", icon: Award },
          { id: "netspend", label: "Club Net Spend Matrix", icon: BarChart2 },
          { id: "rumours", label: "Deadline Rumour Mill", icon: Newspaper },
          { id: "simulator", label: "Transfer Fit & Budget Simulator", icon: Calculator }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-xs transition-all ${
                isActive
                  ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20"
                  : "bg-slate-100 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/60 border border-slate-200 dark:border-slate-800/60"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: TRANSFER MARKET GRID */}
      {activeTab === "deals" && (
        <div className="space-y-6 animate-fade-in">
          {/* Transfer Category Pills (Has Happened vs Going to Happen) */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 dark:bg-slate-900/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
            <button
              onClick={() => { setDealType("ALL"); setPage(1); }}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                dealType === "ALL"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All Transfers & Rumours ({totalCount})
            </button>
            <button
              onClick={() => { setDealType("Completed"); setPage(1); }}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                dealType === "Completed"
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>✅ Has Happened (Completed Deals)</span>
            </button>
            <button
              onClick={() => { setDealType("Upcoming"); setPage(1); }}
              className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                dealType === "Upcoming"
                  ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>🚨 Going to Happen (Rumours & Hot Talks)</span>
            </button>
          </div>

          {/* Filters Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 p-4 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800/80">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search player or club..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setPage(1); }}
              className="bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="ALL">All Deal Statuses</option>
              <option value="DONE DEAL ✅">DONE DEAL ✅</option>
              <option value="HERE WE GO 🚨">HERE WE GO 🚨</option>
              <option value="ADVANCED TALKS 💬">ADVANCED TALKS 💬</option>
            </select>

            {/* League Filter */}
            <select
              value={league}
              onChange={(e) => { setLeague(e.target.value); setPage(1); }}
              className="bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="ALL">All Leagues</option>
              <option value="Premier League">Premier League</option>
              <option value="La Liga">La Liga</option>
              <option value="Bundesliga">Bundesliga</option>
              <option value="Serie A">Serie A</option>
              <option value="Ligue 1">Ligue 1</option>
              <option value="Saudi Pro League">Saudi Pro League</option>
            </select>

            {/* Fee Tier */}
            <select
              value={feeTier}
              onChange={(e) => { setFeeTier(e.target.value); setPage(1); }}
              className="bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="ALL">All Fee Ranges</option>
              <option value="FREE">Free Transfer (€0)</option>
              <option value="0-30">€1M - €30M</option>
              <option value="30-70">€30M - €70M</option>
              <option value="70+">€70M+ Mega Signings</option>
            </select>

            {/* Window Period */}
            <select
              value={windowPeriod}
              onChange={(e) => { setWindowPeriod(e.target.value); setPage(1); }}
              className="bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
            >
              <option value="ALL">All Windows</option>
              <option value="Summer 2026">Summer 2026</option>
              <option value="Winter 2027">Winter 2027</option>
            </select>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : transfers.length === 0 ? (
            <div className="text-center py-16 text-slate-600 dark:text-slate-400 glass-panel rounded-3xl">
              No transfers found matching your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {transfers.map((item) => {
                const isWatchlisted = watchlist.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="group glass-panel rounded-3xl p-5 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all hover:shadow-xl flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="space-y-4">
                      {/* Top Header Row */}
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getStatusBadge(item.status)}`}>
                          {item.status}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleWatchlist(item.id)}
                            className={`p-1.5 rounded-xl border text-xs transition-all ${
                              isWatchlisted
                                ? "bg-amber-500/20 text-amber-500 dark:text-amber-400 border-amber-500/40"
                                : "bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white"
                            }`}
                            title="Add to Watchlist"
                          >
                            ★
                          </button>
                          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                            {item.window}
                          </span>
                        </div>
                      </div>

                      {/* Player Profile Brief */}
                      <div>
                        <h3 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                          {item.player}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          {item.position} • {item.age} yrs • {item.nationality}
                        </p>
                      </div>

                      {/* From & To Club Route Banner */}
                      <div className="flex items-center justify-between gap-2 bg-slate-100 dark:bg-slate-950/70 p-3 rounded-2xl border border-slate-200 dark:border-slate-800/80">
                        <div className="flex items-center gap-2 text-xs text-slate-900 dark:text-slate-200 font-semibold truncate">
                          <img src={item.fromLogo} alt={item.fromTeam} className="w-5 h-5 object-contain" />
                          <span className="truncate">{item.fromTeam}</span>
                        </div>

                        <ArrowLeftRight className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />

                        <div className="flex items-center gap-2 text-xs text-slate-900 dark:text-slate-200 font-semibold truncate justify-end">
                          <span className="truncate">{item.toTeam}</span>
                          <img src={item.toLogo} alt={item.toTeam} className="w-5 h-5 object-contain" />
                        </div>
                      </div>

                      {/* Financials & Fit Grid */}
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Transfer Fee</span>
                          <span className="font-black text-emerald-600 dark:text-emerald-400">
                            {item.fee === 0 ? "FREE" : `€${item.fee}M`}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Weekly Wage</span>
                          <span className="font-bold text-slate-900 dark:text-slate-200">
                            €{item.weeklyWage}k/wk
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-800">
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Tactical Fit</span>
                          <span className="font-black text-cyan-600 dark:text-cyan-400">
                            {item.tacticalFit}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Button */}
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between">
                      <span className="text-[11px] text-slate-600 dark:text-slate-400">
                        Market Value: <strong className="text-slate-900 dark:text-slate-200">€{item.marketValue}M</strong>
                      </span>
                      <button
                        onClick={() => setSelectedTransfer(item)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs transition-all border border-emerald-500/30"
                      >
                        Inspect Analytics &rarr;
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 text-xs">
              <span className="text-slate-600 dark:text-slate-400">
                Page <strong className="text-slate-900 dark:text-white">{page}</strong> of <strong className="text-slate-900 dark:text-white">{totalPages}</strong> ({totalCount} transfers)
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TOP 10 MEGA TRANSFERS */}
      {activeTab === "top10" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500 dark:text-amber-400" />
              Top 10 Most Expensive 2026-2027 Football Transfers
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Ranked by official initial guaranteed fee in Millions (€ Euros).
            </p>

            <div className="space-y-3">
              {[...transfers]
                .sort((a, b) => b.fee - a.fee)
                .slice(0, 10)
                .map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center font-black text-sm shrink-0">
                        #{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-sm font-black text-slate-900 dark:text-white">{item.player}</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {item.position} • {item.fromTeam} &rarr; <strong className="text-emerald-600 dark:text-emerald-400">{item.toTeam}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Weekly Wage</span>
                        <span className="font-bold text-slate-900 dark:text-slate-200">€{item.weeklyWage}k/wk</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Guaranteed Fee</span>
                        <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">€{item.fee}M</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CLUB NET SPEND MATRIX */}
      {activeTab === "netspend" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                2026/2027 Club Net Spend Leaderboard
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Comparative analysis of transfer expenditure vs sales revenue across top European clubs (€ Millions).
              </p>
            </div>

            {/* Recharts Bar Chart */}
            <div className="h-80 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={netSpend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                  <XAxis dataKey="club" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1", borderRadius: "12px", fontSize: "12px", color: "#0f172a" }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="spent" name="Spent (€M)" fill="#10b981" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="received" name="Received (€M)" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Table View */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-700 dark:text-slate-300">
                <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 uppercase font-mono text-[10px] tracking-wider">
                  <tr>
                    <th className="p-3 rounded-l-xl">Club</th>
                    <th className="p-3">League</th>
                    <th className="p-3 text-right">Expenditure</th>
                    <th className="p-3 text-right">Sales Revenue</th>
                    <th className="p-3 text-right rounded-r-xl">Net Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
                  {netSpend.map((c) => (
                    <tr key={c.club} className="hover:bg-slate-100 dark:hover:bg-slate-900/60 transition-colors">
                      <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <img src={c.logo} alt={c.club} className="w-5 h-5 object-contain" />
                        {c.club}
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-400">{c.league}</td>
                      <td className="p-3 text-right font-mono font-bold text-rose-500 dark:text-rose-400">€{c.spent}M</td>
                      <td className="p-3 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400">€{c.received}M</td>
                      <td className={`p-3 text-right font-mono font-black ${c.netSpend <= 0 ? 'text-amber-500 dark:text-amber-400' : 'text-cyan-600 dark:text-cyan-400'}`}>
                        {c.netSpend > 0 ? `+€${c.netSpend}M` : `-€${Math.abs(c.netSpend)}M`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: DEADLINE RUMOUR MILL */}
      {activeTab === "rumours" && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-purple-500 dark:text-purple-400" />
              Transfer Insider Rumour Wire & Reliability Feed
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Verified tier ratings for ongoing summer 2026 negotiations & target shortlists.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rumours.map((r) => (
                <div
                  key={r.id}
                  className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-400 text-[10px] font-bold border border-purple-500/30">
                      {r.tier}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{r.date}</span>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">{r.player}</h3>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                      {r.currentClub} &rarr; {r.interestedClub} ({r.feeEstimate})
                    </p>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800/80">
                    "{r.summary}"
                  </p>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-600 dark:text-slate-400">Source: <strong className="text-slate-900 dark:text-slate-200">{r.source}</strong></span>
                    <div className="flex items-center gap-1 text-cyan-600 dark:text-cyan-400 font-mono font-bold">
                      <span>Credibility:</span>
                      <span>{r.credibility}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: TRANSFER FIT & BUDGET SIMULATOR */}
      {activeTab === "simulator" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Simulator Form */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 lg:col-span-1">
            <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
              Transfer Impact Calculator
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Input a target player and club to simulate squad tactical upgrade score and financial commitment.
            </p>

            <form onSubmit={handleSimulate} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-600 dark:text-slate-400 block mb-1">Player Name</label>
                <input
                  type="text"
                  value={simTarget.player}
                  onChange={(e) => setSimTarget({ ...simTarget, player: e.target.value })}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block mb-1">Selling Team</label>
                <input
                  type="text"
                  value={simTarget.fromTeam}
                  onChange={(e) => setSimTarget({ ...simTarget, fromTeam: e.target.value })}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-slate-600 dark:text-slate-400 block mb-1">Buying Team</label>
                <input
                  type="text"
                  value={simTarget.toTeam}
                  onChange={(e) => setSimTarget({ ...simTarget, toTeam: e.target.value })}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 dark:text-slate-400 block mb-1">Proposed Fee (€M)</label>
                  <input
                    type="number"
                    value={simTarget.proposedFee}
                    onChange={(e) => setSimTarget({ ...simTarget, proposedFee: e.target.value })}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-slate-600 dark:text-slate-400 block mb-1">Wage (€k/week)</label>
                  <input
                    type="number"
                    value={simTarget.proposedWage}
                    onChange={(e) => setSimTarget({ ...simTarget, proposedWage: e.target.value })}
                    className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={simLoading}
                className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 mt-2 cursor-pointer"
              >
                {simLoading ? "Calculating Model..." : "Run Tactical & Budget Simulation"}
              </button>
            </form>
          </div>

          {/* Simulation Output Display */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 lg:col-span-2">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
              Opta Tactical Compatibility & FFP Output
            </h3>

            {simResult ? (
              <div className="space-y-5 animate-fade-in">
                {/* Rating Banner */}
                <div className="p-4 rounded-2xl bg-emerald-500/10 dark:bg-gradient-to-r dark:from-emerald-950/60 dark:to-slate-900 border border-emerald-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-600 dark:text-slate-400 block">Tactical Compatibility Rating</span>
                    <h4 className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                      {simResult.tacticalFitScore}%
                    </h4>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-bold text-xs border border-emerald-500/30">
                    {simResult.ratingTag}
                  </span>
                </div>

                {/* Squad Impact Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">xG Addition</span>
                    <span className="font-black text-emerald-600 dark:text-emerald-400">{simResult.squadImpact.expectedGoalsAdd}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">xA Addition</span>
                    <span className="font-black text-cyan-600 dark:text-cyan-400">{simResult.squadImpact.expectedAssistsAdd}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Defensive Stability</span>
                    <span className="font-black text-amber-600 dark:text-amber-400">{simResult.squadImpact.defensiveSolidity}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Pressing Success</span>
                    <span className="font-black text-purple-600 dark:text-purple-400">{simResult.squadImpact.pressSuccessRate}</span>
                  </div>
                </div>

                {/* Financial Package Overview */}
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">4-Year Total Commitment Breakdown</h4>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Guaranteed Transfer Fee:</span>
                    <strong className="text-slate-900 dark:text-white">€{simResult.proposedFee}M</strong>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Weekly Wage Package:</span>
                    <strong className="text-slate-900 dark:text-white">€{simResult.proposedWage}k/week</strong>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <span>Total Package Outlay (Fee + Wages):</span>
                    <strong className="text-emerald-600 dark:text-emerald-400 font-mono text-sm">€{simResult.totalInvestmentMillions}M</strong>
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-2">
                    FFP Status: <span className="text-emerald-600 dark:text-emerald-400 font-bold">{simResult.financialImpact.fairPlayCompliance}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-slate-500 dark:text-slate-400">
                Click "Run Tactical & Budget Simulation" to process transfer compatibility.
              </div>
            )}
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {selectedTransfer && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 space-y-5 relative shadow-2xl animate-fade-in max-h-[90vh] overflow-y-auto text-slate-900 dark:text-white">
            <button
              onClick={() => setSelectedTransfer(null)}
              className="absolute right-4 top-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(selectedTransfer.status)}`}>
                {selectedTransfer.status}
              </span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">{selectedTransfer.player}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {selectedTransfer.position} • {selectedTransfer.nationality}
              </p>
            </div>

            {/* Route */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200">
                <img src={selectedTransfer.fromLogo} alt={selectedTransfer.fromTeam} className="w-5 h-5 object-contain" />
                <span>{selectedTransfer.fromTeam}</span>
              </div>
              <ArrowLeftRight className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-200">
                <span>{selectedTransfer.toTeam}</span>
                <img src={selectedTransfer.toLogo} alt={selectedTransfer.toTeam} className="w-5 h-5 object-contain" />
              </div>
            </div>

            {/* Backstory */}
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h4 className="font-bold text-slate-900 dark:text-white mb-1">Deal Intelligence & Backstory</h4>
              <p>{selectedTransfer.details}</p>
            </div>

            {/* Performance Stats */}
            {selectedTransfer.keyStats && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400">2025/26 Season Performance Stats</h4>
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Goals</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{selectedTransfer.keyStats.goals}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Assists</span>
                    <span className="font-bold text-cyan-600 dark:text-cyan-400">{selectedTransfer.keyStats.assists}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Key Passes/90</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">{selectedTransfer.keyStats.keyPassesPer90}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Dribble %</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">{selectedTransfer.keyStats.dribbleSuccess}</span>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setSelectedTransfer(null)}
              className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
            >
              Close Intelligence View
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transfers;
