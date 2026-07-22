import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Swords, Users, Shield, Trophy, Bot, BarChart3, Crown, ArrowLeftRight, BrainCircuit } from "lucide-react";

const Sidebar = () => {
  const navItems = [
    { name: "Overview", path: "/", icon: LayoutDashboard },
    { name: "Match Center", path: "/matches", icon: Swords },
    { name: "Team Analytics", path: "/teams", icon: Shield },
    { name: "Player Radars", path: "/players", icon: Users },
    { name: "League Tables", path: "/standings", icon: Trophy },
    { name: "Transfer Hub", path: "/transfers", icon: ArrowLeftRight },
    { name: "Football IQ", path: "/football-iq", icon: BrainCircuit },
    { name: "Dream XI", path: "/dream-xi", icon: Crown },
    { name: "Footy AI", path: "/ai-assistant", icon: Bot }
  ];

  return (
    <aside className="w-12 sm:w-16 md:w-60 shrink-0 min-h-[calc(100vh-65px)] glass-panel border-r border-slate-200 dark:border-slate-800/80 p-1.5 sm:p-3 flex flex-col justify-between">
      <div className="space-y-1">
        <div className="hidden md:block px-3 py-2 text-[10px] uppercase font-mono tracking-widest text-slate-500 font-semibold">
          Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-center md:justify-start gap-3 px-2 md:px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${isActive
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-lg shadow-emerald-500/10"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/80"
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden md:inline">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Season Telemetry Card */}
      <div className="hidden md:block p-3 rounded-2xl bg-slate-100 dark:bg-gradient-to-br dark:from-slate-900 dark:to-emerald-950/40 border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold mb-1">
          <BarChart3 className="w-4 h-4" />
          <span>Opta Telemetry 2026</span>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-400">Real-time xG, pass clusters & tactical heatmaps.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
