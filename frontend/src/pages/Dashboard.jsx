import React, { useEffect, useState } from "react";
import { fetchMatches, fetchPlayers, fetchStandings, fetchTrends } from "../api";
import TacticalPitch from "../components/TacticalPitch";
import { Activity, Zap, Trophy, TrendingUp, Flame, ChevronRight, Sparkles, Crown, Swords, Shield, Bot, ArrowUpRight, BarChart2 } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [matches, setMatches] = useState([]);
  const [featuredMatch, setFeaturedMatch] = useState(null);
  const [players, setPlayers] = useState([]);
  const [selectedLeague, setSelectedLeague] = useState("premier-league");
  const [standings, setStandings] = useState([]);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);

  // Champions across Europe (2025-2026 Season)
  const europeLeaders = [
    { league: "Premier League", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", team: "Arsenal", logo: "https://media.api-sports.io/football/teams/42.png", points: 85, record: "26W 7D 5L", gd: "+44", form: "WWWDW" },
    { league: "La Liga", flag: "🇪🇸", team: "Barcelona", logo: "https://media.api-sports.io/football/teams/529.png", points: 94, record: "31W 1D 6L", gd: "+59", form: "WWLWW" },
    { league: "Serie A", flag: "🇮🇹", team: "Inter Milan", logo: "https://media.api-sports.io/football/teams/505.png", points: 87, record: "27W 6D 5L", gd: "+54", form: "WDWWW" },
    { league: "Bundesliga", flag: "🇩🇪", team: "Bayern Munich", logo: "https://media.api-sports.io/football/teams/157.png", points: 89, record: "28W 5D 1L", gd: "+86", form: "WWWWW" },
  ];

  // Golden Boot contenders
  const topScorers = [
    { name: "Harry Kane", club: "Bayern Munich", goals: 36, xG: "28.4", logo: "https://media.api-sports.io/football/teams/157.png" },
    { name: "Erling Haaland", club: "Manchester City", goals: 27, xG: "25.8", logo: "https://media.api-sports.io/football/teams/50.png" },
    { name: "Kylian Mbappe", club: "Real Madrid", goals: 25, xG: "26.1", logo: "https://media.api-sports.io/football/teams/541.png" },
    { name: "Lautaro Martínez", club: "Inter Milan", goals: 17, xG: "22.9", logo: "https://media.api-sports.io/football/teams/505.png" },
  ];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [mRes, pRes, sRes, tRes] = await Promise.all([
          fetchMatches({ page: 1, limit: 10 }),
          fetchPlayers({ limit: 10 }),
          fetchStandings(selectedLeague, "2025-2026"),
          fetchTrends()
        ]);

        if (mRes.data.success) {
          setMatches(mRes.data.data);
          setFeaturedMatch(mRes.data.data[0]);
        }
        if (pRes.data.success) setPlayers(pRes.data.data);
        if (sRes.data.success) setStandings(sRes.data.data.slice(0, 5));
        if (tRes.data.success) setTrends(tRes.data.data);
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedLeague]);

  if (loading && matches.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-emerald-500 dark:text-emerald-400 font-mono text-sm animate-pulse">
        <Activity className="w-6 h-6 animate-spin mr-2" /> Initializing European Football Telemetry Suite...
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* ═══ HERO BANNER ═══ */}
      <section className="relative overflow-hidden p-6 md:p-8 rounded-3xl bg-slate-100 dark:bg-gradient-to-br dark:from-emerald-950/90 dark:via-slate-900 dark:to-cyan-950/90 border border-slate-200 dark:border-emerald-500/30 shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5" /> 2025–2026 Official European Football Command Center
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              European Football Intelligence & Live Matchday Hub
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Real-time match telemetry across Premier League, La Liga, Serie A, and Bundesliga. Advanced xG analysis, PPDA pressing metrics, and Dream XI builder.
            </p>
          </div>

          {/* Action Quick Launch Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/dream-xi"
              className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-105 flex items-center gap-1.5"
            >
              <Crown className="w-4 h-4" /> Build Dream XI
            </Link>
            <Link
              to="/matches"
              className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 flex items-center gap-1.5"
            >
              <Swords className="w-4 h-4" /> Match Center
            </Link>
            <Link
              to="/teams"
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold text-xs border border-cyan-500/40 transition-all hover:scale-105 flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4" /> Team IQ Analytics
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 4 EUROPEAN LEAGUE LEADERS SPOTLIGHT ═══ */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider flex items-center gap-2">
            <Crown className="w-4 h-4 text-amber-500 dark:text-amber-400" /> 2025–2026 European Champions Showcase
          </h2>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Official End of Season Leaders</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {europeLeaders.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/40 transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <span className="text-sm">{item.flag}</span> {item.league}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                  1st Place
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img src={item.logo} alt="" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="font-black text-sm text-slate-900 dark:text-white">{item.team}</h3>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{item.record}</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-400">GD: <strong className="text-slate-900 dark:text-slate-100">{item.gd}</strong></span>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">{item.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ METRICS CARDS GRID ═══ */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-mono">Goals / Match (Europe)</div>
            <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">3.18 <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">goals</span></div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">+6.2% vs last season</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-mono">Avg Pass Accuracy</div>
            <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">85.4%</div>
            <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold">High Control</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-mono">European Golden Boot</div>
            <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">36 <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">goals</span></div>
            <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold">Harry Kane (Bayern)</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800 flex items-center gap-3.5">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-wider font-mono">Highest Season Points</div>
            <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">94 pts</div>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold">Barcelona (La Liga)</span>
          </div>
        </div>
      </section>

      {/* ═══ MAIN GRID: FEATURED MATCH TELEMETRY & LEAGUE STANDINGS ═══ */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Match Card */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase font-mono tracking-wider flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              Featured Match Telemetry & Pitch Map
            </h2>
            <Link to="/matches" className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline flex items-center gap-1">
              View All 1,446 Matches <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {(() => {
            const matchToDisplay = featuredMatch || {
              homeTeam: { name: "Manchester United", logo: "https://media.api-sports.io/football/teams/33.png", score: 2, xG: 1.84 },
              awayTeam: { name: "Arsenal", logo: "https://media.api-sports.io/football/teams/42.png", score: 1, xG: 1.11 },
              status: "FT", minute: "90'", stadium: "Old Trafford", referee: "Simon Hooper",
              tacticalFormations: {
                home: {
                  lineup: [
                    { name: "Onana", number: 24, pos: { x: 8, y: 50 }, rating: 7.4 },
                    { name: "Dalot", number: 20, pos: { x: 26, y: 82 }, rating: 7.1 },
                    { name: "Varane", number: 19, pos: { x: 22, y: 62 }, rating: 7.6 },
                    { name: "Martinez", number: 6, pos: { x: 22, y: 38 }, rating: 7.8 },
                    { name: "Shaw", number: 23, pos: { x: 26, y: 18 }, rating: 7.0 },
                    { name: "Casemiro", number: 18, pos: { x: 44, y: 60 }, rating: 8.1 },
                    { name: "Mainoo", number: 37, pos: { x: 44, y: 40 }, rating: 7.9 },
                    { name: "Amad", number: 16, pos: { x: 68, y: 82 }, rating: 8.0 },
                    { name: "Fernandes", number: 8, pos: { x: 68, y: 50 }, rating: 8.7 },
                    { name: "Garnacho", number: 17, pos: { x: 68, y: 18 }, rating: 8.3 },
                    { name: "Højlund", number: 11, pos: { x: 88, y: 50 }, rating: 8.5 }
                  ]
                }
              }
            };

            return (
              <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4 gap-3">
                  <div className="flex items-center gap-3">
                    <img src={matchToDisplay.homeTeam.logo} alt="" className="w-7 h-7 object-contain" />
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{matchToDisplay.homeTeam.name}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-bold">
                      xG: {matchToDisplay.homeTeam.xG}
                    </span>
                  </div>

                  <div className="font-black text-xl text-slate-900 dark:text-white px-4 py-1 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    {matchToDisplay.homeTeam.score} : {matchToDisplay.awayTeam.score}
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-bold">
                      xG: {matchToDisplay.awayTeam.xG}
                    </span>
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{matchToDisplay.awayTeam.name}</span>
                    <img src={matchToDisplay.awayTeam.logo} alt="" className="w-7 h-7 object-contain" />
                  </div>
                </div>

                {/* Pitch Map Component */}
                <TacticalPitch lineup={matchToDisplay.tacticalFormations?.home?.lineup} mode="lineup" />
              </div>
            );
          })()}
        </div>

        {/* Right Sidebar: League Table Top 5 & Golden Boot */}
        <div className="space-y-5">
          {/* League Selector Table */}
          <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xs font-mono text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Standings Top 5
              </h3>
              <select
                value={selectedLeague}
                onChange={(e) => setSelectedLeague(e.target.value)}
                className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none"
              >
                <option value="premier-league">Premier League</option>
                <option value="la-liga">La Liga</option>
                <option value="serie-a">Serie A</option>
                <option value="bundesliga">Bundesliga</option>
              </select>
            </div>

            <div className="space-y-1.5">
              {standings.map((row) => (
                <div key={row.rank} className="flex items-center justify-between p-2 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 font-mono text-slate-500 dark:text-slate-400 font-bold text-[10px]">{row.rank}</span>
                    <img src={row.logo} alt="" className="w-5 h-5 object-contain" />
                    <span className="font-semibold text-slate-900 dark:text-slate-200 truncate max-w-[100px]">{row.team}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">{row.played}p</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{row.points}pts</span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/standings"
              className="block text-center pt-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              View Full Standings →
            </Link>
          </div>

          {/* Golden Boot Leaders */}
          <div className="p-5 rounded-3xl glass-panel border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-xs font-mono text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Flame className="w-4 h-4 text-purple-500 dark:text-purple-400" /> European Top Scorers
            </h3>
            <div className="space-y-2">
              {topScorers.map((s, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2.5">
                    <img src={s.logo} alt="" className="w-5 h-5 object-contain" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-[11px]">{s.name}</div>
                      <div className="text-[9px] text-slate-500 dark:text-slate-400">{s.club}</div>
                    </div>
                  </div>
                  <div className="font-mono text-right">
                    <div className="font-black text-amber-600 dark:text-amber-400 text-sm">{s.goals} <span className="text-[9px] font-normal text-slate-500 dark:text-slate-400">goals</span></div>
                    <div className="text-[9px] text-slate-500 dark:text-slate-400">xG {s.xG}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
