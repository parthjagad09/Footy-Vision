import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AuthModal from "./components/AuthModal";
import Dashboard from "./pages/Dashboard";
import Matches from "./pages/Matches";
import Teams from "./pages/Teams";
import Players from "./pages/Players";
import Standings from "./pages/Standings";
import AIAssistant from "./pages/AIAssistant";
import DreamTeam from "./pages/DreamTeam";
import Transfers from "./pages/Transfers";
import FootballIQ from "./pages/FootballIQ";
import { fetchProfile } from "./api";

function App() {
  const [authOpen, setAuthOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("footy_theme") || "dark";
    } catch {
      return "dark";
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("footy_user_profile");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
    localStorage.setItem("footy_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    const token = localStorage.getItem("footy_token");
    if (token && !user) {
      fetchProfile()
        .then((res) => setUser(res.data))
        .catch(() => localStorage.removeItem("footy_token"));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("footy_token");
    localStorage.removeItem("footy_user_profile");
    setUser(null);
  };

  return (
    <Router>
      <div className={`${theme} min-h-screen ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} flex flex-col font-sans transition-colors duration-300 overflow-x-hidden`}>
        <Navbar
          onOpenAuth={() => setAuthOpen(true)}
          user={user}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="flex flex-1 w-full max-w-[1600px] mx-auto px-1 sm:px-4">
          <Sidebar />

          <main className="flex-1 p-2 sm:p-4 lg:p-8 overflow-y-auto min-w-0">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/matches" element={<Matches />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/players" element={<Players />} />
              <Route path="/standings" element={<Standings />} />
              <Route path="/transfers" element={<Transfers />} />
              <Route path="/quiz" element={<FootballIQ />} />
              <Route path="/football-iq" element={<FootballIQ />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/dream-xi" element={<DreamTeam />} />
            </Routes>
          </main>
        </div>

        <AuthModal
          isOpen={authOpen}
          onClose={() => setAuthOpen(false)}
          onAuthSuccess={(u) => {
            setUser(u);
            if (u) {
              localStorage.setItem("footy_user_profile", JSON.stringify(u));
            }
          }}
        />
      </div>
    </Router>
  );
}

export default App;
