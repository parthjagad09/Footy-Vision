import React, { useState } from "react";
import { Search, Bell, User, Flame, Bot, Shield, Award, Sun, Moon, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ onOpenAuth, user, onLogout, theme, onToggleTheme }) => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-200 dark:border-slate-800/80 px-2 sm:px-4 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between">
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-all">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 fill-emerald-400/20" />
          </div>
        </div>
        <div>
          <span className="text-sm sm:text-lg font-black tracking-wider text-slate-900 dark:text-white flex items-center gap-1">
            FOOT<span className="text-emerald-500 dark:text-emerald-400">VISION</span>
          </span>
          <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400 hidden xs:block -mt-1">
            Analytics Suite
          </span>
        </div>
      </Link>

      {/* Global Search */}
      <div className="hidden md:flex items-center relative w-72 lg:w-96">
        <Search className="absolute left-3.5 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search teams, players, matches..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
        />
      </div>

      {/* User Controls, Theme Toggle & AI Badge */}
      <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
        {/* Dark / Light Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          title={theme === "dark" ? "Switch to Light Mode ☀️" : "Switch to Dark Mode 🌙"}
          className="p-1.5 sm:p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800 transition-all hover:scale-105 flex items-center justify-center cursor-pointer"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>

        <Link
          to="/ai-assistant"
          className="flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:border-emerald-400 transition-all"
        >
          <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 dark:text-emerald-400 animate-bounce" />
          <span className="hidden sm:inline">Footy AI</span>
        </Link>

        {user ? (
          <div className="flex items-center gap-1.5 sm:gap-2.5 border-l border-slate-200 dark:border-slate-800 pl-1.5 sm:pl-2.5">
            <div className="flex items-center gap-1.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-emerald-600 dark:text-emerald-400 text-xs shrink-0">
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <span className="text-xs font-medium text-slate-900 dark:text-slate-200 hidden md:inline">{user.name}</span>
            </div>
            <button
              onClick={onLogout}
              title="Logout"
              className="text-xs text-slate-600 dark:text-slate-400 hover:text-rose-500 transition-colors flex items-center gap-1 cursor-pointer p-1 rounded-lg hover:bg-rose-500/10"
            >
              <LogOut className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hover:text-rose-500 shrink-0" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-1 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 cursor-pointer"
          >
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
