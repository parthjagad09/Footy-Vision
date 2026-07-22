import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BrainCircuit,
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
  Shirt,
  MapPin,
  TrendingUp,
  ArrowLeftRight,
  Timer,
  AlertCircle,
  Check,
  HelpCircle,
  Layers,
  BarChart2,
  Filter
} from "lucide-react";
import { ALL_FOOTBALL_IQ_QUESTIONS, get20QuestionSet } from "../data/footballIQQuestions";

// ==========================================
// 8 MINI-GAMES DATABASE (20+ QUESTION SETS & 3 DIFFICULTIES)
// ==========================================

// 1. ⚽ GUESS THE PLAYER
const guessThePlayerDatabase = [
  {
    id: "p1",
    difficulty: "Easy",
    clueTitle: "Who is this Player?",
    clues: ["Nationality: Sweden 🇸🇪", "Position: Striker (195 cm)", "Clubs: Malmö, Ajax, Juve, Inter, Barca, AC Milan, PSG, Man Utd, LA Galaxy", "Key Trait: Known for acrobatic martial arts goals & iconic quotes"],
    question: "Identify the Swedish striker based on the career history above:",
    options: ["Zlatan Ibrahimović", "Henrik Larsson", "Alexander Isak", "Viktor Gyökeres"],
    correctIndex: 0,
    explanation: "Zlatan Ibrahimović played for top European clubs across 4 decades, scoring over 570 career goals."
  },
  {
    id: "p2",
    difficulty: "Easy",
    clueTitle: "Who is this Player?",
    clues: ["Nationality: Argentina 🇦🇷", "Position: Right Winger / Playmaker", "Clubs: Barcelona, Paris Saint-Germain, Inter Miami", "Key Trait: 8 Ballon d'Or awards & 2022 World Cup Winner"],
    question: "Identify the legendary Argentine #10:",
    options: ["Diego Maradona", "Lionel Messi", "Sergio Agüero", "Ángel Di María"],
    correctIndex: 1,
    explanation: "Lionel Messi has won 8 Ballon d'Or trophies and captained Argentina to victory in Qatar 2022."
  },
  {
    id: "p3",
    difficulty: "Medium",
    clueTitle: "Who is this Player?",
    clues: ["Nationality: Belgium 🇧🇪", "Position: Attacking / Central Midfielder", "Clubs: Genk, Chelsea, Werder Bremen, Wolfsburg, Manchester City", "Key Trait: Record 20 assists in a single Premier League season"],
    question: "Identify the Belgian playmaker:",
    options: ["Eden Hazard", "Kevin De Bruyne", "Romelu Lukaku", "Youri Tielemans"],
    correctIndex: 1,
    explanation: "Kevin De Bruyne is widely regarded as one of the greatest passing midfielders in football history."
  },
  {
    id: "p4",
    difficulty: "Medium",
    clueTitle: "Who is this Player?",
    clues: ["Nationality: France 🇫🇷", "Position: Forward", "Clubs: Monaco, Paris Saint-Germain, Real Madrid", "Key Trait: World Cup Hat-trick in 2022 Final & 2018 World Cup Winner"],
    question: "Identify the French galáctico forward:",
    options: ["Kylian Mbappé", "Antoine Griezmann", "Karim Benzema", "Thierry Henry"],
    correctIndex: 0,
    explanation: "Kylian Mbappé completed his marquee move to Real Madrid in 2024 after winning 6 Ligue 1 titles."
  },
  {
    id: "p5",
    difficulty: "Hard",
    clueTitle: "Who is this Player?",
    clues: ["Nationality: Croatia 🇭🇷", "Position: Central Midfielder", "Clubs: Dinamo Zagreb, Tottenham Hotspur, Real Madrid", "Key Trait: 2018 Ballon d'Or Winner & 6 UEFA Champions League Titles"],
    question: "Identify the Croatian maestro:",
    options: ["Ivan Rakitić", "Luka Modrić", "Mateo Kovačić", "Zvonimir Boban"],
    correctIndex: 1,
    explanation: "Luka Modrić broke the Messi-Ronaldo Ballon d'Or duopoly in 2018 after leading Croatia to the World Cup Final."
  }
];

// 2. 🏆 GUESS THE CLUB LOGO / HERALDRY
const guessTheLogoDatabase = [
  {
    id: "l1",
    difficulty: "Easy",
    clueTitle: "Guess the Club Emblem",
    clues: ["Crest Symbol: Red Devil holding a trident 🔱", "Nickname: The Red Devils", "Founding Year: 1878 (as Newton Heath)", "Stadium: Old Trafford"],
    question: "Which club does this legendary emblem belong to?",
    options: ["Liverpool FC", "Manchester United", "AC Milan", "Bayern Munich"],
    correctIndex: 1,
    explanation: "Manchester United adopted the Red Devil emblem on their badge in the early 1970s."
  },
  {
    id: "l2",
    difficulty: "Easy",
    clueTitle: "Guess the Club Emblem",
    clues: ["Crest Symbol: Cannon pointing West 💣", "Nickname: The Gunners", "City: London, England", "Stadium: Emirates Stadium"],
    question: "Which Premier League club features a cannon in their badge?",
    options: ["Arsenal FC", "Chelsea FC", "West Ham United", "Tottenham Hotspur"],
    correctIndex: 0,
    explanation: "Arsenal's cannon motif stems from Woolwich Arsenal's origins in the Royal Arsenal armament factory."
  },
  {
    id: "l3",
    difficulty: "Medium",
    clueTitle: "Guess the Club Emblem",
    clues: ["Crest Symbol: Catalan Flag (Senyera) + St. George's Cross 🛡️", "Nickname: Blaugrana", "Motto: Més que un club", "Stadium: Spotify Camp Nou"],
    question: "Which La Liga powerhouse has this iconic crest layout?",
    options: ["Real Madrid", "Atlético Madrid", "FC Barcelona", "Valencia CF"],
    correctIndex: 2,
    explanation: "FC Barcelona's crest incorporates the Cross of Saint George, the Catalan flag, and blue-and-maroon stripes."
  },
  {
    id: "l4",
    difficulty: "Hard",
    clueTitle: "Guess the Club Emblem",
    clues: ["Crest Symbol: Black Eagle on a yellow/red shield 🦅", "Nickname: Die Adler (The Eagles)", "League: German Bundesliga", "Stadium: Deutsche Bank Park"],
    question: "Identify this German club known for their passionate ultras:",
    options: ["Eintracht Frankfurt", "VfB Stuttgart", "FC Köln", "Borussia Mönchengladbach"],
    correctIndex: 0,
    explanation: "Eintracht Frankfurt's emblem features the traditional coat of arms eagle of the city of Frankfurt."
  }
];

// 3. 🧠 DAILY QUIZ
const dailyQuizDatabase = [
  {
    id: "d1",
    difficulty: "Easy",
    clueTitle: "Daily Featured Challenge",
    clues: ["Topic: Champions League Finals", "Reward: +250 Bonus XP"],
    question: "Which player scored the winning penalty for Chelsea in the 2012 UCL Final vs Bayern Munich?",
    options: ["Frank Lampard", "Didier Drogba", "Fernando Torres", "Petr Čech"],
    correctIndex: 1,
    explanation: "Didier Drogba scored both the 88th-minute equalizer and the decisive winning penalty in Allianz Arena."
  },
  {
    id: "d2",
    difficulty: "Medium",
    clueTitle: "Daily Featured Challenge",
    clues: ["Topic: World Cup Golden Boots", "Reward: +250 Bonus XP"],
    question: "Who won the Golden Boot at the 2014 FIFA World Cup in Brazil with 6 goals?",
    options: ["Lionel Messi", "Thomas Müller", "James Rodríguez", "Neymar Jr"],
    correctIndex: 2,
    explanation: "Colombia's James Rodríguez won the 2014 World Cup Golden Boot, highlighted by his famous volley vs Uruguay."
  },
  {
    id: "d3",
    difficulty: "Hard",
    clueTitle: "Daily Featured Challenge",
    clues: ["Topic: Treble Winning Managers", "Reward: +250 Bonus XP"],
    question: "Who is the only manager to win the European Treble with two different clubs?",
    options: ["Pep Guardiola", "José Mourinho", "Carlo Ancelotti", "Alex Ferguson"],
    correctIndex: 0,
    explanation: "Pep Guardiola won European Trebles with FC Barcelona (2008–09) and Manchester City (2022–23)."
  }
];

// 4. 👕 GUESS THE JERSEY
const guessTheJerseyDatabase = [
  {
    id: "j1",
    difficulty: "Easy",
    clueTitle: "Guess the Club Kit",
    clues: ["Colors: Black & Blue Vertical Stripes 🖤💙", "Nickname: Nerazzurri", "Historic Sponsor: Pirelli", "League: Italian Serie A"],
    question: "Which Italian giant wears the famous Nerazzurri black and blue kit?",
    options: ["AC Milan", "Inter Milan", "Atalanta", "Napoli"],
    correctIndex: 1,
    explanation: "Inter Milan has worn black and blue vertical stripes since the club was founded in 1908."
  },
  {
    id: "j2",
    difficulty: "Easy",
    clueTitle: "Guess the Club Kit",
    clues: ["Colors: Yellow Shirt & Black Shorts 💛🖤", "Stadium Terrace: Yellow Wall (Südtribüne)", "League: German Bundesliga", "Motto: Echte Liebe"],
    question: "Which German team plays in this iconic yellow and black kit?",
    options: ["Bayern Munich", "Borussia Dortmund", "Bayer Leverkusen", "RB Leipzig"],
    correctIndex: 1,
    explanation: "Borussia Dortmund's yellow and black kit and 25,000-capacity Yellow Wall terrace are world famous."
  },
  {
    id: "j3",
    difficulty: "Medium",
    clueTitle: "Guess the Club Kit",
    clues: ["Colors: All-White Kit ⚪", "Nickname: Los Blancos / Merengues", "League: Spanish La Liga", "Home Ground: Santiago Bernabéu"],
    question: "Which European powerhouse is famous for their clean all-white uniform?",
    options: ["Real Madrid", "Tottenham Hotspur", "Valencia CF", "Leeds United"],
    correctIndex: 0,
    explanation: "Real Madrid has worn an all-white home kit since the inception of the club in 1902."
  },
  {
    id: "j4",
    difficulty: "Hard",
    clueTitle: "Guess the Club Kit",
    clues: ["Colors: Green & White Horizontal Hoops 💚🤍", "City: Glasgow, Scotland", "Historic Treble: 1967 Lisbon Lions"],
    question: "Which Scottish champion is famous for their green and white hoop shirts?",
    options: ["Glasgow Rangers", "Celtic FC", "Hibernian", "Aberdeen"],
    correctIndex: 1,
    explanation: "Celtic FC adopted their famous green and white hooped shirts in 1903."
  }
];

// 5. 🏟️ GUESS THE STADIUM
const guessTheStadiumDatabase = [
  {
    id: "s1",
    difficulty: "Easy",
    clueTitle: "Guess the Iconic Stadium",
    clues: ["Location: Madrid, Spain 🇪🇸", "Capacity: 85,000 (Retractable Roof)", "Nicknamed: The White House / Bernabéu", "Home Club: 15-time European Champions"],
    question: "Identify this world-renowned stadium:",
    options: ["Estadio Metropolitano", "Santiago Bernabéu", "Spotify Camp Nou", "San Mamés"],
    correctIndex: 1,
    explanation: "The Santiago Bernabéu underwent a massive €1B modernization with a retractable roof and 360 video screen."
  },
  {
    id: "s2",
    difficulty: "Medium",
    clueTitle: "Guess the Iconic Stadium",
    clues: ["Location: Milan, Italy 🇮🇹", "Capacity: 75,817 (Shared by 2 rival giants)", "Architecture: 11 cylindrical concrete towers", "Official Name: Stadio Giuseppe Meazza"],
    question: "What is the common stadium name shared by AC Milan and Inter?",
    options: ["San Siro", "Stadio Olimpico", "Allianz Stadium", "Stadio Diego Armando Maradona"],
    correctIndex: 0,
    explanation: "San Siro (Stadio Giuseppe Meazza) has hosted European Cup finals and World Cup matches since 1926."
  },
  {
    id: "s3",
    difficulty: "Hard",
    clueTitle: "Guess the Iconic Stadium",
    clues: ["Location: Buenos Aires, Argentina 🇦🇷", "Nickname: La Bombonera (The Chocolate Box)", "Famous Shape: Flat stand on one side and steep curved terraces"],
    question: "Which legendary South American club plays home matches at La Bombonera?",
    options: ["River Plate", "Boca Juniors", "Independiente", "Racing Club"],
    correctIndex: 1,
    explanation: "Boca Juniors' La Bombonera stadium is renowned worldwide for its incredible acoustics and vibrating stands."
  }
];

// 6. 📈 CAREER PATH CHALLENGE
const careerPathDatabase = [
  {
    id: "c1",
    difficulty: "Easy",
    clueTitle: "Career Path Timeline",
    clues: ["2009–2013: Santos 🇧🇷 (136 goals)", "2013–2017: FC Barcelona 🇪🇸 (MSN Trio)", "2017–2023: PSG 🇫🇷 (€222M Record Fee)", "2023–Present: Al-Hilal 🇸🇦"],
    question: "Whose exact career path is mapped out above?",
    options: ["Ronaldinho", "Neymar Jr", "Dani Alves", "Robinho"],
    correctIndex: 1,
    explanation: "Neymar Jr's €222M transfer from Barcelona to PSG in 2017 remains the most expensive transfer in football history."
  },
  {
    id: "c2",
    difficulty: "Medium",
    clueTitle: "Career Path Timeline",
    clues: ["2003–2009: Sporting CP & Man Utd", "2009–2018: Real Madrid 🇪🇸 (450 goals in 438 games)", "2018–2021: Juventus 🇮🇹", "2021–2022: Man Utd 🏴󠁧󠁢󠁥󠁮󠁧󠁿", "2023–Present: Al-Nassr 🇸🇦"],
    question: "Identify the legendary 5-time Ballon d'Or winner:",
    options: ["Cristiano Ronaldo", "Luís Figo", "Luka Modrić", "Gareth Bale"],
    correctIndex: 0,
    explanation: "Cristiano Ronaldo is the all-time top goalscorer in official professional football history with over 900 goals."
  },
  {
    id: "c3",
    difficulty: "Hard",
    clueTitle: "Career Path Timeline",
    clues: ["2001–2008: Malmö & Ajax", "2008–2011: Inter Milan 🇮🇹", "2011–2014: Galatasaray 🇹🇷", "2014–2019: Inter Milan & Nice", "2019–2023: Marseille & Brescia"],
    question: "Which Italian striker's globe-trotting career is shown above?",
    options: ["Mario Balotelli", "Stevan Jovetić", "Antonio Cassano", "Pablo Osvaldo"],
    correctIndex: 0,
    explanation: "Mario Balotelli won league titles in England and Italy during his turbulent high-scoring career."
  }
];

// 7. 🔥 TRANSFER QUIZ
const transferQuizDatabase = [
  {
    id: "t1",
    difficulty: "Easy",
    clueTitle: "2026/2027 Transfer Market Intelligence",
    clues: ["Window: Summer 2026", "Buying Club: Chelsea FC", "Selling Club: Aston Villa"],
    question: "Which English attacker moved to Chelsea in a landmark £117m (€138m) transfer for 2026/27?",
    options: ["Morgan Rogers", "Ollie Watkins", "Jacob Ramsey", "Eberechi Eze"],
    correctIndex: 0,
    explanation: "Morgan Rogers completed a record £117m (€138m) summer move from Aston Villa to Chelsea."
  },
  {
    id: "t2",
    difficulty: "Medium",
    clueTitle: "2026/2027 Transfer Market Intelligence",
    clues: ["Window: Summer 2026", "Buying Club: Real Madrid", "Transfer Fee: €0 (Free Transfer)"],
    question: "Which legendary right-back signed for Real Madrid on a free transfer from Liverpool?",
    options: ["Reece James", "Trent Alexander-Arnold", "Achraf Hakimi", "Kyle Walker"],
    correctIndex: 1,
    explanation: "Trent Alexander-Arnold joined Real Madrid upon contract expiration at Liverpool in summer 2026."
  },
  {
    id: "t3",
    difficulty: "Hard",
    clueTitle: "2026/2027 Transfer Market Intelligence",
    clues: ["Window: Summer 2026", "Buying Club: FC Barcelona", "Selling Club: Newcastle United"],
    question: "Which English winger completed an €80m transfer to FC Barcelona for the 2026/27 season?",
    options: ["Anthony Gordon", "Harvey Barnes", "Jacob Murphy", "Callum Wilson"],
    correctIndex: 0,
    explanation: "Anthony Gordon transferred from Newcastle to FC Barcelona for €80m to reinforce Hansi Flick's frontline."
  }
];

// 8. ⏱️ RAPID FIRE (60 SEC)
const rapidFireDatabase = [
  { id: "rf1", difficulty: "Easy", question: "Which country won the 2022 FIFA World Cup in Qatar?", options: ["France", "Argentina", "Croatia", "Brazil"], correctIndex: 1, explanation: "Argentina won their 3rd World Cup title defeating France on penalties." },
  { id: "rf2", difficulty: "Easy", question: "Which manager completed a domestic treble with Barca and won the UCL with Man City?", options: ["Pep Guardiola", "Jurgen Klopp", "Carlo Ancelotti", "Jose Mourinho"], correctIndex: 0, explanation: "Pep Guardiola won treble titles at both Barcelona and Manchester City." },
  { id: "rf3", difficulty: "Medium", question: "What is the maximum number of substitutions allowed in regulation 90-min matches?", options: ["3", "5", "6", "7"], correctIndex: 1, explanation: "IFAB permanently adopted 5 substitutions across 3 stoppage windows." },
  { id: "rf4", difficulty: "Hard", question: "Who is the youngest goalscorer in European Championship (Euro) history?", options: ["Lamine Yamal", "Arda Güler", "Renato Sanches", "Wayne Rooney"], correctIndex: 0, explanation: "Lamine Yamal scored against France at Euro 2024 aged just 16 years and 362 days." }
];

const gameModesMap = {
  player: { name: "Guess the Player", icon: "⚽", data: guessThePlayerDatabase, color: "from-emerald-500 to-teal-700" },
  logo: { name: "Guess the Club Logo", icon: "🏆", data: guessTheLogoDatabase, color: "from-amber-500 to-yellow-600" },
  daily: { name: "Daily Quiz", icon: "🧠", data: dailyQuizDatabase, color: "from-purple-500 to-indigo-600" },
  jersey: { name: "Guess the Jersey", icon: "👕", data: guessTheJerseyDatabase, color: "from-blue-500 to-cyan-600" },
  stadium: { name: "Guess the Stadium", icon: "🏟️", data: guessTheStadiumDatabase, color: "from-rose-500 to-pink-600" },
  career: { name: "Career Path", icon: "📈", data: careerPathDatabase, color: "from-cyan-500 to-blue-700" },
  transfer: { name: "Transfer Quiz", icon: "🔥", data: transferQuizDatabase, color: "from-amber-600 to-red-600" },
  rapid: { name: "Rapid Fire (60s)", icon: "⏱️", data: rapidFireDatabase, color: "from-emerald-400 to-lime-600" }
};

const defaultIQLeaderboard = [
  { rank: 1, name: "TacticalMastermind", iq: 158, xp: 5200, badge: "🧠 Football IQ God" },
  { rank: 2, name: "ScoutPro2026", iq: 149, xp: 4650, badge: "🔍 Elite Talent Scout" },
  { rank: 3, name: "BernabeuKing", iq: 142, xp: 4100, badge: "🏆 UCL Oracle" },
  { rank: 4, name: "OptaAnalyst", iq: 138, xp: 3800, badge: "⚡ Speed Demon" },
  { rank: 5, name: "DerbyStrategist", iq: 131, xp: 3450, badge: "⚽ Trivia Master" }
];

const FootballIQ = () => {
  // Mode: 'hub' | 'playing' | 'result'
  const [iqMode, setIqMode] = useState("hub");
  const [activeGameKey, setActiveGameKey] = useState("player");
  const [selectedDifficulty, setSelectedDifficulty] = useState("ALL"); // 'ALL' | 'Easy' | 'Medium' | 'Hard'

  // Game Engine State (Marathon 20 Questions per Session)
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [userAnswers, setUserAnswers] = useState([]);
  const [rapidTimer, setRapidTimer] = useState(60);

  // User Football IQ Stats
  const [iqStats, setIqStats] = useState(() => {
    try {
      const saved = localStorage.getItem("footy_iq_stats");
      return saved ? JSON.parse(saved) : { iq: 125, xp: 680, gamesPlayed: 5, title: "Tactical Analyst" };
    } catch {
      return { iq: 125, xp: 680, gamesPlayed: 5, title: "Tactical Analyst" };
    }
  });

  useEffect(() => {
    let timer;
    if (iqMode === "playing") {
      if (activeGameKey === "rapid") {
        if (rapidTimer > 0) {
          timer = setInterval(() => setRapidTimer((prev) => prev - 1), 1000);
        } else if (rapidTimer === 0) {
          finishGame();
        }
      } else {
        if (!isAnswerSubmitted && timeLeft > 0) {
          timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
        } else if (timeLeft === 0 && !isAnswerSubmitted) {
          handleOptionSelect(-1); // Timeout
        }
      }
    }
    return () => clearInterval(timer);
  }, [iqMode, isAnswerSubmitted, timeLeft, rapidTimer, activeGameKey]);

  // Question Set Selector (Set 1 to Set 10)
  const [selectedSet, setSelectedSet] = useState(1);

  // Completed Sets Tracking
  const [completedSets, setCompletedSets] = useState(() => {
    try {
      const saved = localStorage.getItem("footy_iq_completed_sets");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Launch Mini-Game & Fetch Exact Non-Overlapping 20-Question Set
  const launchMiniGame = (gameKey, setNum = selectedSet) => {
    setActiveGameKey(gameKey);

    const questions20 = get20QuestionSet(gameKey, setNum);

    setActiveQuestions(questions20);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(15);
    setRapidTimer(60);
    setUserAnswers([]);
    setIqMode("playing");
  };

  const handleOptionSelect = (optionIndex) => {
    if (isAnswerSubmitted && activeGameKey !== "rapid") return;

    setSelectedOption(optionIndex);
    setIsAnswerSubmitted(true);

    const currentQ = activeQuestions[currentQIndex];
    const isCorrect = optionIndex === currentQ.correctIndex;

    let points = currentQ.difficulty === "Hard" ? 35 : currentQ.difficulty === "Medium" ? 20 : 10;
    if (isCorrect) {
      const streakBonus = (streak + 1) * 5;
      points += streakBonus;
      setScore((prev) => prev + points);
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

    if (activeGameKey === "rapid") {
      setTimeout(() => {
        if (currentQIndex + 1 < activeQuestions.length) {
          setCurrentQIndex((prev) => prev + 1);
          setSelectedOption(null);
          setIsAnswerSubmitted(false);
        } else {
          finishGame();
        }
      }, 300);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex + 1 < activeQuestions.length) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(15);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const totalCorrect = userAnswers.filter((a) => a.isCorrect).length;
    const accuracy = activeQuestions.length > 0 ? totalCorrect / activeQuestions.length : 0;

    let iqGain = Math.floor(score / 35);
    if (accuracy >= 0.8) iqGain += 8;

    const newIQ = Math.min(180, iqStats.iq + iqGain);
    const newXP = iqStats.xp + score;

    let title = "Tactical Analyst";
    if (newIQ >= 155) title = "Football IQ God 🧠";
    else if (newIQ >= 140) title = "World-Class Scout 🔍";
    else if (newIQ >= 130) title = "UCL Strategist 🏆";

    const updatedStats = {
      iq: newIQ,
      xp: newXP,
      gamesPlayed: iqStats.gamesPlayed + 1,
      title
    };

    const setKey = `${activeGameKey}_set${selectedSet}`;
    if (!completedSets.includes(setKey)) {
      const updatedSets = [...completedSets, setKey];
      setCompletedSets(updatedSets);
      localStorage.setItem("footy_iq_completed_sets", JSON.stringify(updatedSets));
    }

    setIqStats(updatedStats);
    localStorage.setItem("footy_iq_stats", JSON.stringify(updatedStats));
    setIqMode("result");
  };

  const currentQ = activeQuestions[currentQIndex];
  const activeGameConfig = gameModesMap[activeGameKey];

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      {/* Football IQ Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-100 dark:bg-gradient-to-r dark:from-slate-900 dark:via-slate-900/90 dark:to-emerald-950/50 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <BrainCircuit className="w-6 h-6" />
            </span>
            <h1 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              FootVision Football IQ Hub
            </h1>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/30">
              20 Questions / Marathon Session
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
            Test your football intelligence across 3 difficulty levels (Easy, Medium, Hard) and 8 interactive mini-game modes with 20 questions per challenge!
          </p>
        </div>

        {/* User IQ Card */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-950/80 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0 z-10 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-emerald-500/20 font-mono">
            {iqStats.iq}
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-emerald-600 dark:text-emerald-400 font-bold tracking-wider">
              {iqStats.title}
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              {iqStats.xp.toLocaleString()} <span className="text-xs text-slate-500 dark:text-slate-300 font-normal">Total XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* HUB MODE: 3 DIFFICULTY LEVELS & 8 MINI-GAMES SELECTION */}
      {/* ============================================================ */}
      {iqMode === "hub" && (
        <div className="space-y-8 animate-fade-in">
          {/* Difficulty Level & Question Set Filter Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="space-y-0.5">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> Choose Difficulty Level
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Filter questions by difficulty level.</p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs">
                {[
                  { id: "ALL", label: "All Levels" },
                  { id: "Easy", label: "🟢 Easy" },
                  { id: "Medium", label: "🟡 Medium" },
                  { id: "Hard", label: "🔴 Hard" }
                ].map((diff) => (
                  <button
                    key={diff.id}
                    onClick={() => setSelectedDifficulty(diff.id)}
                    className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                      selectedDifficulty === diff.id
                        ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {diff.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Set Filter (10 Non-Overlapping Sets of 20 Questions) */}
            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Filter className="w-4 h-4 text-cyan-500 dark:text-cyan-400" /> Select Question Set (20 Qs per Set)
                </h3>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Set {selectedSet} of 10</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs max-h-28 overflow-y-auto">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((setNum) => {
                  const setLabel = `Set ${setNum} (Q${(setNum - 1) * 20 + 1}-${setNum * 20})`;
                  const isCompleted = completedSets.includes(`${activeGameKey}_set${setNum}`);

                  return (
                    <button
                      key={setNum}
                      onClick={() => setSelectedSet(setNum)}
                      className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        selectedSet === setNum
                          ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                          : isCompleted
                          ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                          : "text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <span>{setLabel}</span>
                      {isCompleted && <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Featured Daily Challenge Card */}
          <div className="relative overflow-hidden rounded-3xl bg-emerald-500/10 dark:bg-gradient-to-br dark:from-slate-900 dark:via-emerald-950/40 dark:to-slate-900 p-6 lg:p-8 border border-emerald-500/30 dark:border-emerald-500/40 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 max-w-xl">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-xs font-bold border border-amber-500/40 inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" /> Featured Daily 20-Question Marathon
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Champions League & World Cup Heritage
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Test your mastery across 20 high-stakes questions. Earn a +250 XP bonus upon completing the marathon.
                </p>
              </div>

              <button
                onClick={() => launchMiniGame("daily")}
                className="px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition-all shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 shrink-0 group cursor-pointer"
              >
                <span>Launch 20-Question Daily Marathon</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* 8 MINI-GAMES GRID */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
              Select Football IQ Mini-Game (20 Questions)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { key: "player", name: "Guess the Player", icon: "⚽", desc: "Clues: Stats, nations & clubs played for" },
                { key: "logo", name: "Guess Club Logo", icon: "🏆", desc: "Emblem heraldry, nicknames & stadium Capacity" },
                { key: "daily", name: "Daily Quiz", icon: "🧠", desc: "Featured daily trivia challenge with +250 XP" },
                { key: "jersey", name: "Guess the Jersey", icon: "👕", desc: "Primary kit colors & shirt sponsors" },
                { key: "stadium", name: "Guess the Stadium", icon: "🏟️", desc: "Architecture, capacity & fan terraces" },
                { key: "career", name: "Career Path", icon: "📈", desc: "Chronological player transfer timeline" },
                { key: "transfer", name: "Transfer Quiz", icon: "🔥", desc: "2026/27 official fees & deadline moves" },
                { key: "rapid", name: "Rapid Fire (60s)", icon: "⏱️", desc: "60-second speed challenge with combo multipliers" }
              ].map((g) => (
                <div
                  key={g.key}
                  className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/5 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">{g.icon}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/30">
                        20 Questions
                      </span>
                    </div>
                    <div>
                      <h4 className="text-base font-black text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {g.name}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{g.desc}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => launchMiniGame(g.key)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 group-hover:bg-emerald-500/20 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 font-bold text-xs border border-slate-200 dark:border-slate-800 group-hover:border-emerald-500/40 transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Start 20-Q Marathon</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* PLAYING MODE: 20-QUESTION MINI-GAME ENGINE */}
      {/* ============================================================ */}
      {iqMode === "playing" && currentQ && (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          {/* Top Progress & Score Bar */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/30">
                {activeGameConfig.name}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-mono text-[11px] font-bold">
                Question {currentQIndex + 1} of 20
              </span>
            </div>

            {/* Streak Bonus Badge */}
            {streak > 1 && (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-black flex items-center gap-1 border border-amber-500/40"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>{streak}x Streak!</span>
              </motion.div>
            )}

            {/* Timer Ring / Bar */}
            <div className="flex items-center gap-1.5 font-mono font-bold text-slate-900 dark:text-slate-200">
              <Clock className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              <span className={activeGameKey === "rapid" && rapidTimer <= 10 ? "text-rose-500 dark:text-rose-400 font-black animate-pulse" : "text-emerald-600 dark:text-emerald-400"}>
                {activeGameKey === "rapid" ? `${rapidTimer}s` : `${timeLeft}s`}
              </span>
            </div>
          </div>

          {/* Progress Indicator Bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-300 dark:border-slate-800">
            <div
              className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
              style={{ width: `${((currentQIndex + 1) / 20) * 100}%` }}
            ></div>
          </div>

          {/* Interactive Question / Clue Card */}
          <motion.div
            key={currentQIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6 shadow-2xl"
          >
            {/* Clues Section (If present) */}
            {currentQ.clues && currentQ.clues.length > 0 && (
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest font-bold block">
                    {currentQ.clueTitle || "Tactical Clues"}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-mono text-[10px]">
                    Difficulty: {currentQ.difficulty || "Medium"}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {currentQ.clues.map((c, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Question Title */}
            <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white leading-snug">
              {currentQ.question}
            </h2>

            {/* Options Grid */}
            <div className="space-y-3">
              {currentQ.options.map((optionText, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQ.correctIndex;

                let optionStyle = "bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-200 hover:border-emerald-500/50";

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    optionStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold shadow-lg shadow-emerald-500/10";
                  } else if (isSelected && !isCorrect) {
                    optionStyle = "bg-rose-500/20 border-rose-500 text-rose-700 dark:text-rose-300 font-bold";
                  } else {
                    optionStyle = "bg-slate-100 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/40 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswerSubmitted && activeGameKey !== "rapid"}
                    onClick={() => handleOptionSelect(idx)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-center justify-between group cursor-pointer ${optionStyle}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-xs font-mono font-bold text-slate-600 dark:text-slate-400 shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{optionText}</span>
                    </div>

                    {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                    {isAnswerSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {isAnswerSubmitted && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1"
              >
                <div className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4" /> Tactical Insight
                </div>
                <p className="text-slate-700 dark:text-slate-300">{currentQ.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {isAnswerSubmitted && activeGameKey !== "rapid" && (
              <button
                onClick={handleNextQuestion}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{currentQIndex + 1 === activeQuestions.length ? "Finish & Calculate Football IQ" : "Next Question"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        </div>
      )}

      {/* ============================================================ */}
      {/* RESULT MODE: FOOTBALL IQ REVIEW */}
      {/* ============================================================ */}
      {iqMode === "result" && (
        <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
          <div className="glass-panel p-6 lg:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center space-y-6 shadow-2xl">
            <div className="space-y-2">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 mx-auto flex items-center justify-center text-4xl shadow-xl shadow-emerald-500/20 font-mono font-black text-slate-950">
                🧠
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">20-Question Marathon Completed!</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">Here is your performance report and Football IQ boost.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 block">Football IQ Score</span>
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">{iqStats.iq}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 block">XP Gained</span>
                <span className="text-2xl font-black text-cyan-600 dark:text-cyan-400">+{score} XP</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <span className="text-[10px] text-slate-500 block">Best Streak</span>
                <span className="text-2xl font-black text-amber-600 dark:text-amber-400">{maxStreak}x</span>
              </div>
            </div>

            <div className="space-y-3 text-left">
              <h3 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">20-Question Performance Review</h3>
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {userAnswers.map((ans, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-2xl border text-xs space-y-1 ${
                      ans.isCorrect ? "bg-emerald-500/10 border-emerald-500/30" : "bg-rose-500/10 border-rose-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                      <span>Q{idx + 1}: {ans.question}</span>
                      {ans.isCorrect ? (
                        <span className="text-emerald-600 dark:text-emerald-400 font-mono">Correct ✅</span>
                      ) : (
                        <span className="text-rose-600 dark:text-rose-400 font-mono">Incorrect ❌</span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{ans.explanation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => launchMiniGame(activeGameKey)}
                className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Replay 20-Q Marathon</span>
              </button>
              <button
                onClick={() => setIqMode("hub")}
                className="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-200 font-bold text-xs transition-all border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                Return to Football IQ Hub
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FootballIQ;
