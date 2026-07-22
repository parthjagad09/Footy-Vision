import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Trophy,
  Flame,
  Award,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  Zap,
  Star,
  ChevronRight,
  Shield,
  Users,
  Globe,
  Crown,
  Share2,
  TrendingUp,
  BarChart,
  Check,
  AlertCircle
} from "lucide-react";

// --- QUESTION DATABASE (Premier League, La Liga, Champions League, World Cup, Players, Clubs) ---
const quizQuestionsDatabase = [
  // --- PREMIER LEAGUE ---
  {
    id: 1,
    category: "Premier League",
    difficulty: "Easy",
    question: "Which club won the 2003–04 Premier League season undefeated (The Invincibles)?",
    options: ["Manchester United", "Arsenal", "Chelsea", "Liverpool"],
    correctIndex: 1,
    explanation: "Arsenal completed the entire 38-game 2003–04 season undefeated under Arsène Wenger (26 wins, 12 draws)."
  },
  {
    id: 2,
    category: "Premier League",
    difficulty: "Medium",
    question: "Who holds the record for the most assists in a single Premier League season (20 assists)?",
    options: ["Kevin De Bruyne & Thierry Henry", "Cesc Fàbregas & Mesut Özil", "Wayne Rooney & Frank Lampard", "Ryan Giggs & David Beckham"],
    correctIndex: 0,
    explanation: "Thierry Henry (2002–03) and Kevin De Bruyne (2019–20) both hold the joint record with 20 assists."
  },
  {
    id: 3,
    category: "Premier League",
    difficulty: "Hard",
    question: "Who was the first player to score 5 goals in a single Premier League match?",
    options: ["Sergio Agüero", "Andy Cole", "Alan Shearer", "Jermain Defoe"],
    correctIndex: 1,
    explanation: "Andy Cole scored 5 goals for Manchester United against Ipswich Town in March 1995."
  },

  // --- LA LIGA ---
  {
    id: 4,
    category: "La Liga",
    difficulty: "Easy",
    question: "Who is the all-time leading goalscorer in La Liga history?",
    options: ["Cristiano Ronaldo", "Lionel Messi", "Telmo Zarra", "Raúl"],
    correctIndex: 1,
    explanation: "Lionel Messi scored a record 474 goals in 520 La Liga appearances for FC Barcelona."
  },
  {
    id: 5,
    category: "La Liga",
    difficulty: "Medium",
    question: "Which club is known as 'Los Colchoneros' (The Mattress Makers)?",
    options: ["Valencia", "Sevilla", "Atlético Madrid", "Real Betis"],
    correctIndex: 2,
    explanation: "Atlético Madrid earned the nickname because their red-and-white striped shirts resembled mattress covers in Spain."
  },
  {
    id: 6,
    category: "La Liga",
    difficulty: "Hard",
    question: "In what year did Deportivo La Coruña win their famous sole La Liga title?",
    options: ["1996", "2000", "2002", "2004"],
    correctIndex: 1,
    explanation: "Super Dépor won the 1999–2000 La Liga title led by Roy Makaay and Djalminha."
  },

  // --- CHAMPIONS LEAGUE ---
  {
    id: 7,
    category: "Champions League",
    difficulty: "Easy",
    question: "Which club has won the most UEFA Champions League / European Cup titles?",
    options: ["AC Milan", "Liverpool", "Real Madrid", "Bayern Munich"],
    correctIndex: 2,
    explanation: "Real Madrid holds the record with 15 European Cup / UEFA Champions League titles."
  },
  {
    id: 8,
    category: "Champions League",
    difficulty: "Medium",
    question: "Who scored the iconic long-range volley for Real Madrid in the 2002 UCL Final vs Bayer Leverkusen?",
    options: ["Raúl", "Zinedine Zidane", "Ronaldo Nazário", "Luís Figo"],
    correctIndex: 1,
    explanation: "Zinedine Zidane scored one of the greatest goals in UCL history with a left-footed volley at Hampden Park."
  },
  {
    id: 9,
    category: "Champions League",
    difficulty: "Hard",
    question: "Who holds the record for the fastest goal in UEFA Champions League history (10.12 seconds)?",
    options: ["Roy Makaay", "Jonas", "Clarence Seedorf", "Alexandre Pato"],
    correctIndex: 0,
    explanation: "Bayern Munich's Roy Makaay scored against Real Madrid after just 10.12 seconds in March 2007."
  },

  // --- WORLD CUP ---
  {
    id: 10,
    category: "World Cup",
    difficulty: "Easy",
    question: "Which nation has won the FIFA World Cup the most times (5 titles)?",
    options: ["Germany", "Italy", "Argentina", "Brazil"],
    correctIndex: 3,
    explanation: "Brazil has won the FIFA World Cup 5 times (1958, 1962, 1970, 1994, 2002)."
  },
  {
    id: 11,
    category: "World Cup",
    difficulty: "Medium",
    question: "Who is the all-time highest goalscorer in FIFA World Cup finals history (16 goals)?",
    options: ["Pele", "Ronaldo Nazario", "Miroslav Klose", "Gerd Muller"],
    correctIndex: 2,
    explanation: "Miroslav Klose scored 16 goals across four World Cup tournaments (2002–2014) for Germany."
  },
  {
    id: 12,
    category: "World Cup",
    difficulty: "Hard",
    question: "Which country hosted the first FIFA World Cup in 1930?",
    options: ["Uruguay", "Argentina", "Brazil", "Italy"],
    correctIndex: 0,
    explanation: "Uruguay hosted and won the inaugural 1930 FIFA World Cup, defeating Argentina 4–2 in the final."
  },

  // --- PLAYERS ---
  {
    id: 13,
    category: "Players",
    difficulty: "Easy",
    question: "Which player has won the most Ballon d'Or awards in football history (8 titles)?",
    options: ["Cristiano Ronaldo", "Lionel Messi", "Johan Cruyff", "Michel Platini"],
    correctIndex: 1,
    explanation: "Lionel Messi won a record 8 Ballon d'Or trophies (2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023)."
  },
  {
    id: 14,
    category: "Players",
    difficulty: "Medium",
    question: "Which player is nickname 'El Fenómeno'?",
    options: ["Ronaldinho", "Ronaldo Nazário", "Romário", "Rivaldo"],
    correctIndex: 1,
    explanation: "Ronaldo Luís Nazário de Lima earned the legendary moniker 'O Fenômeno' during his time at Inter Milan and Barcelona."
  },
  {
    id: 15,
    category: "Players",
    difficulty: "Hard",
    question: "Who is the only player to win the UEFA Champions League with three different clubs?",
    options: ["Cristiano Ronaldo", "Clarence Seedorf", "Samuel Eto'o", "Zlatan Ibrahimović"],
    correctIndex: 1,
    explanation: "Clarence Seedorf won the UCL with Ajax (1995), Real Madrid (1998), and AC Milan (2003, 2007)."
  },

  // --- CLUBS ---
  {
    id: 16,
    category: "Clubs",
    difficulty: "Easy",
    question: "Which football club is known as 'The Red Devils'?",
    options: ["Liverpool", "AC Milan", "Manchester United", "AS Roma"],
    correctIndex: 2,
    explanation: "Manchester United adopted the nickname 'The Red Devils' under Sir Matt Busby in the early 1960s."
  },
  {
    id: 17,
    category: "Clubs",
    difficulty: "Medium",
    question: "Which Italian club was undefeated in the entire 1991–92 Serie A season?",
    options: ["Juventus", "Inter Milan", "Napoli", "AC Milan"],
    correctIndex: 3,
    explanation: "Fabio Capello's AC Milan completed the 1991–92 Serie A campaign undefeated (22 wins, 12 draws)."
  },
  {
    id: 18,
    category: "Clubs",
    difficulty: "Hard",
    question: "In what year was FC Barcelona founded?",
    options: ["1899", "1902", "1905", "1910"],
    correctIndex: 0,
    explanation: "FC Barcelona was founded on November 29, 1899, by a group of Swiss, Catalan, German, and English footballers led by Joan Gamper."
  }
];

// --- MOCK LEADERBOARD DATA ---
const defaultLeaderboard = [
  { rank: 1, name: "TacticalGenius", xp: 4850, accuracy: "96%", badge: "🔥 Trivia King" },
  { rank: 2, name: "BernabeuBoss", xp: 4210, accuracy: "92%", badge: "🏆 Champions League Elite" },
  { rank: 3, name: "OptaAnalyst", xp: 3950, accuracy: "89%", badge: "⚡ Speed Demon" },
  { rank: 4, name: "Invincible04", xp: 3600, accuracy: "88%", badge: "🦁 PL Legend" },
  { rank: 5, name: "SambaFooty", xp: 3340, accuracy: "85%", badge: "🌍 World Cup Guru" }
];

// --- ACHIEVEMENTS LIST ---
const achievementsList = [
  { id: "first_win", title: "Kickoff Champion", desc: "Complete your first quiz", icon: "⚽", target: 1 },
  { id: "streak_3", title: "On Fire!", desc: "Reach a 3x answer streak", icon: "🔥", target: 3 },
  { id: "perfect_100", title: "Flawless Victory", desc: "Score 100% in any quiz", icon: "💎", target: 100 },
  { id: "daily_master", title: "Daily Devotee", desc: "Complete the Featured Daily Quiz", icon: "🌟", target: 1 },
  { id: "xp_1000", title: "Footy Scholar", desc: "Earn 1,000 Total XP", icon: "🧠", target: 1000 }
];

const FootballQuiz = () => {
  // Mode: 'home' | 'playing' | 'result'
  const [quizMode, setQuizMode] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedDifficulty, setSelectedDifficulty] = useState("ALL");

  // Active Quiz State
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [userAnswers, setUserAnswers] = useState([]);

  // User Stats State (Persisted in localStorage)
  const [userStats, setUserStats] = useState(() => {
    try {
      const saved = localStorage.getItem("footy_quiz_stats");
      return saved ? JSON.parse(saved) : { xp: 450, quizzesPlayed: 3, perfectScores: 1, dailyCompleted: false };
    } catch {
      return { xp: 450, quizzesPlayed: 3, perfectScores: 1, dailyCompleted: false };
    }
  });

  const [unlockedBadges, setUnlockedBadges] = useState(() => {
    try {
      const saved = localStorage.getItem("footy_quiz_badges");
      return saved ? JSON.parse(saved) : ["first_win"];
    } catch {
      return ["first_win"];
    }
  });

  // Timer Effect
  useEffect(() => {
    let timer;
    if (quizMode === "playing" && !isAnswerSubmitted && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswerSubmitted && quizMode === "playing") {
      handleOptionSelect(-1); // Time Out
    }
    return () => clearInterval(timer);
  }, [quizMode, isAnswerSubmitted, timeLeft]);

  const startQuiz = (categoryFilter = selectedCategory, difficultyFilter = selectedDifficulty) => {
    let pool = [...quizQuestionsDatabase];
    if (categoryFilter !== "ALL") {
      pool = pool.filter((q) => q.category === categoryFilter);
    }
    if (difficultyFilter !== "ALL") {
      pool = pool.filter((q) => q.difficulty === difficultyFilter);
    }

    if (pool.length === 0) pool = [...quizQuestionsDatabase];

    // Shuffle pool
    const shuffled = pool.sort(() => 0.5 - Math.random()).slice(0, 6);

    setActiveQuestions(shuffled);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(15);
    setUserAnswers([]);
    setQuizMode("playing");
  };

  const handleOptionSelect = (optionIndex) => {
    if (isAnswerSubmitted) return;

    setSelectedOption(optionIndex);
    setIsAnswerSubmitted(true);

    const currentQ = activeQuestions[currentQIndex];
    const isCorrect = optionIndex === currentQ.correctIndex;

    let xpGained = 0;
    if (isCorrect) {
      const basePoints = currentQ.difficulty === "Hard" ? 35 : currentQ.difficulty === "Medium" ? 20 : 10;
      const streakBonus = (streak + 1) * 5;
      xpGained = basePoints + streakBonus;

      setScore((prev) => prev + xpGained);
      setStreak((prev) => {
        const next = prev + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });
    } else {
      setStreak(0);
    }

    setUserAnswers((prev) => [
      ...prev,
      {
        question: currentQ.question,
        options: currentQ.options,
        correctIndex: currentQ.correctIndex,
        userIndex: optionIndex,
        isCorrect,
        explanation: currentQ.explanation
      }
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < activeQuestions.length) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(15);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const totalCorrect = userAnswers.filter((a) => a.isCorrect).length;
    const isPerfect = totalCorrect === activeQuestions.length;

    // Update Persistent Stats
    const newXP = userStats.xp + score;
    const updatedStats = {
      ...userStats,
      xp: newXP,
      quizzesPlayed: userStats.quizzesPlayed + 1,
      perfectScores: isPerfect ? userStats.perfectScores + 1 : userStats.perfectScores
    };

    setUserStats(updatedStats);
    localStorage.setItem("footy_quiz_stats", JSON.stringify(updatedStats));

    // Check Badges
    const nextBadges = [...unlockedBadges];
    if (maxStreak >= 3 && !nextBadges.includes("streak_3")) nextBadges.push("streak_3");
    if (isPerfect && !nextBadges.includes("perfect_100")) nextBadges.push("perfect_100");
    if (newXP >= 1000 && !nextBadges.includes("xp_1000")) nextBadges.push("xp_1000");

    setUnlockedBadges(nextBadges);
    localStorage.setItem("footy_quiz_badges", JSON.stringify(nextBadges));

    setQuizMode("result");
  };

  const currentQ = activeQuestions[currentQIndex];

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Quiz Header & XP Stats Ticker */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/50 p-5 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <HelpCircle className="w-6 h-6" />
            </span>
            <h1 className="text-2xl lg:text-3xl font-black text-white tracking-tight">
              FootVision Trivia Hub
            </h1>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
              Season 2026/27 Live
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-xl">
            Test your football knowledge across major European leagues, historic World Cups, legendary players, and club heritage.
          </p>
        </div>

        {/* User XP & Level Card */}
        <div className="flex items-center gap-3 bg-slate-950/70 p-3 rounded-2xl border border-slate-800 shrink-0 z-10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-emerald-500/20">
            👑
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400 font-bold tracking-wider">
              Tactical Scholar • Lvl 4
            </div>
            <div className="text-lg font-black text-emerald-400">
              {userStats.xp.toLocaleString()} <span className="text-xs text-slate-400 font-medium">Total XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MODE 1: QUIZ HOME VIEW */}
      {/* ============================================================ */}
      {quizMode === "home" && (
        <div className="space-y-8 animate-fade-in">
          {/* Featured Daily Challenge Card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900 p-6 lg:p-8 border border-emerald-500/40 shadow-2xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-mono text-xs font-bold border border-amber-500/40 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" /> Featured Daily Challenge
                  </span>
                  <span className="text-xs font-mono text-slate-400">Resets in 11h 24m</span>
                </div>

                <h2 className="text-2xl font-black text-white">
                  Champions League Knockout Heritage Quiz
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed">
                  6 high-stakes questions covering iconic UCL finals, record scorers, and tactical comebacks. Earn a +250 XP bonus upon completion.
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-emerald-400" /> 60 Secs</span>
                  <span className="flex items-center gap-1"><Trophy className="w-4 h-4 text-amber-400" /> +250 XP Bonus</span>
                  <span className="flex items-center gap-1"><Shield className="w-4 h-4 text-cyan-400" /> Hard Difficulty</span>
                </div>
              </div>

              <button
                onClick={() => startQuiz("Champions League", "Hard")}
                className="px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 shrink-0 group"
              >
                <span>Play Daily Challenge</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Category Selector Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Select Quiz Category & Topic
              </h3>
              <div className="flex items-center gap-2 text-xs">
                {["ALL", "Easy", "Medium", "Hard"].map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                      selectedDifficulty === diff
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                    }`}
                  >
                    {diff === "ALL" ? "All Difficulties" : diff}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Premier League", icon: "🦁", count: "3 Questions", desc: "Invincibles, record scorers, & title races", categoryKey: "Premier League" },
                { name: "La Liga", icon: "🇪🇸", count: "3 Questions", desc: "El Clásico history, Pichichi winners, & club lore", categoryKey: "La Liga" },
                { name: "Champions League", icon: "🏆", count: "3 Questions", desc: "European Cup finals & iconic vanguards", categoryKey: "Champions League" },
                { name: "World Cup", icon: "🌍", count: "3 Questions", desc: "Global finals, Golden Boot winners, & hosts", categoryKey: "World Cup" },
                { name: "Player Legends", icon: "👟", count: "3 Questions", desc: "Ballon d'Or winners, numbers, & nicknames", categoryKey: "Players" },
                { name: "Club History", icon: "🛡️", count: "3 Questions", desc: "Founding dates, crest origins, & ground lore", categoryKey: "Clubs" }
              ].map((cat) => (
                <div
                  key={cat.name}
                  className="glass-panel p-5 rounded-3xl border border-slate-800 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/5 flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl p-2 rounded-2xl bg-slate-950 border border-slate-800">{cat.icon}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-400 font-mono text-[10px]">
                        {cat.count}
                      </span>
                    </div>
                    <h4 className="text-base font-black text-white group-hover:text-emerald-400 transition-colors">
                      {cat.name}
                    </h4>
                    <p className="text-xs text-slate-400">{cat.desc}</p>
                  </div>

                  <button
                    onClick={() => startQuiz(cat.categoryKey, selectedDifficulty)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-slate-900 group-hover:bg-emerald-500/20 text-slate-300 group-hover:text-emerald-400 font-bold text-xs border border-slate-800 group-hover:border-emerald-500/40 transition-all flex items-center justify-center gap-1"
                  >
                    <span>Start Quiz</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard & Achievements Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Global Leaderboard */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 lg:col-span-2">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                Global Trivia Leaderboard
              </h3>

              <div className="space-y-2">
                {defaultLeaderboard.map((user) => (
                  <div
                    key={user.rank}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-7 h-7 rounded-xl flex items-center justify-center font-black ${
                          user.rank === 1
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                            : user.rank === 2
                            ? "bg-slate-300/20 text-slate-200 border border-slate-300/40"
                            : user.rank === 3
                            ? "bg-amber-700/20 text-amber-600 border border-amber-700/40"
                            : "bg-slate-900 text-slate-500"
                        }`}
                      >
                        #{user.rank}
                      </span>
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          {user.name}
                          <span className="text-[10px] text-emerald-400 font-normal">{user.badge}</span>
                        </div>
                        <div className="text-[10px] text-slate-500">Accuracy: {user.accuracy}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-black text-emerald-400 font-mono">{user.xp.toLocaleString()} XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Badges Showcase */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 lg:col-span-1">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" />
                Your Badges & Trophies
              </h3>

              <div className="space-y-3">
                {achievementsList.map((badge) => {
                  const isUnlocked = unlockedBadges.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                        isUnlocked
                          ? "bg-emerald-950/20 border-emerald-500/40 text-white"
                          : "bg-slate-950/40 border-slate-800/80 opacity-50 text-slate-500"
                      }`}
                    >
                      <span className="text-2xl p-2 rounded-xl bg-slate-900">{badge.icon}</span>
                      <div className="text-xs">
                        <div className="font-bold flex items-center gap-1.5">
                          <span>{badge.title}</span>
                          {isUnlocked && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </div>
                        <p className="text-[11px] text-slate-400">{badge.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 2: ACTIVE QUIZ GAMEPLAY */}
      {/* ============================================================ */}
      {quizMode === "playing" && currentQ && (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          {/* Top Progress & Score Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                Question {currentQIndex + 1} of {activeQuestions.length}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-900 text-slate-400 font-mono text-[11px]">
                {currentQ.category}
              </span>
            </div>

            {/* Streak Bonus Badge */}
            {streak > 1 && (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-black flex items-center gap-1 border border-amber-500/40"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{streak}x Streak Bonus!</span>
              </motion.div>
            )}

            {/* Timer Ring */}
            <div className="flex items-center gap-1.5 font-mono font-bold text-slate-200">
              <Clock className={`w-4 h-4 ${timeLeft <= 5 ? "text-rose-400 animate-ping" : "text-emerald-400"}`} />
              <span className={timeLeft <= 5 ? "text-rose-400" : "text-emerald-400"}>
                {timeLeft}s
              </span>
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={currentQIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 lg:p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative"
          >
            {/* Question Text */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-widest block">
                {currentQ.difficulty} Difficulty • {currentQ.difficulty === "Hard" ? "35 XP" : currentQ.difficulty === "Medium" ? "20 XP" : "10 XP"}
              </span>
              <h2 className="text-xl lg:text-2xl font-black text-white leading-snug">
                {currentQ.question}
              </h2>
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options.map((optionText, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let optionStyle = "bg-slate-950/80 border-slate-800 text-slate-200 hover:border-emerald-500/50";

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    optionStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold shadow-lg shadow-emerald-500/10";
                  } else if (isSelected && !isCorrect) {
                    optionStyle = "bg-rose-500/20 border-rose-500 text-rose-300 font-bold";
                  } else {
                    optionStyle = "bg-slate-950/40 border-slate-800/40 text-slate-500 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-center justify-between group ${optionStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-mono font-bold text-slate-400 shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{optionText}</span>
                    </div>

                    {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    {isAnswerSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation Snippet */}
            {isAnswerSubmitted && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-1.5"
              >
                <div className="font-bold text-emerald-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> Tactical Insight
                </div>
                <p className="text-slate-300 leading-relaxed">{currentQ.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {isAnswerSubmitted && (
              <button
                onClick={handleNextQuestion}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              >
                <span>{currentQIndex + 1 === activeQuestions.length ? "View Final Results" : "Next Question"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODE 3: QUIZ RESULT & REVIEW */}
      {/* ============================================================ */}
      {quizMode === "result" && (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          <div className="glass-panel p-6 lg:p-8 rounded-3xl border border-slate-800 text-center space-y-6 shadow-2xl">
            {/* Score Ring / Trophy Header */}
            <div className="space-y-2">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 mx-auto flex items-center justify-center text-4xl shadow-xl shadow-emerald-500/20">
                🏆
              </div>
              <h2 className="text-2xl font-black text-white">Quiz Completed!</h2>
              <p className="text-xs text-slate-400">Great effort! Here is your performance overview.</p>
            </div>

            {/* Metrics Breakdown Grid */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Total XP Earned</span>
                <span className="text-xl font-black text-emerald-400">+{score} XP</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Accuracy</span>
                <span className="text-xl font-black text-cyan-400">
                  {Math.round((userAnswers.filter((a) => a.isCorrect).length / activeQuestions.length) * 100)}%
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Best Streak</span>
                <span className="text-xl font-black text-amber-400">{maxStreak}x</span>
              </div>
            </div>

            {/* Detailed Question Review */}
            <div className="space-y-3 text-left">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Question Breakdown</h3>
              <div className="space-y-2">
                {userAnswers.map((ans, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                      ans.isCorrect ? "bg-emerald-950/20 border-emerald-500/30" : "bg-rose-950/20 border-rose-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-white">
                      <span>Q{idx + 1}: {ans.question}</span>
                      {ans.isCorrect ? (
                        <span className="text-emerald-400 font-mono">Correct ✅</span>
                      ) : (
                        <span className="text-rose-400 font-mono">Incorrect ❌</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">{ans.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => startQuiz()}
                className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Play Again</span>
              </button>
              <button
                onClick={() => setQuizMode("home")}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all border border-slate-700"
              >
                Return to Trivia Hub
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FootballQuiz;
