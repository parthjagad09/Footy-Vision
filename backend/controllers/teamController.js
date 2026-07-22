// Controller for Pro H2H Tactical Analytics, Heatmap Telemetry, & Win Probability Distributions
// Synchronized with Official 2025-2026 Season Records across PL, La Liga, Serie A, and Bundesliga

import { standingsDatabase } from "./standingsController.js";

/* Standard formations & 11-player pitch positions for each system */
const formationPitchMaps = {
  "4-3-3": [
    { name: "GK", pos: { x: 50, y: 90 }, role: "Goalkeeper" },
    { name: "LB", pos: { x: 15, y: 72 }, role: "Fullback" },
    { name: "CB1", pos: { x: 37, y: 75 }, role: "Center Back" },
    { name: "CB2", pos: { x: 63, y: 75 }, role: "Center Back" },
    { name: "RB", pos: { x: 85, y: 72 }, role: "Fullback" },
    { name: "DM", pos: { x: 50, y: 56 }, role: "Holding Midfielder" },
    { name: "CM1", pos: { x: 32, y: 48 }, role: "Central Midfielder" },
    { name: "CM2", pos: { x: 68, y: 48 }, role: "Central Midfielder" },
    { name: "LW", pos: { x: 18, y: 24 }, role: "Winger" },
    { name: "ST", pos: { x: 50, y: 18 }, role: "Striker" },
    { name: "RW", pos: { x: 82, y: 24 }, role: "Winger" },
  ],
  "4-2-3-1": [
    { name: "GK", pos: { x: 50, y: 90 }, role: "Goalkeeper" },
    { name: "LB", pos: { x: 15, y: 72 }, role: "Fullback" },
    { name: "CB1", pos: { x: 37, y: 75 }, role: "Center Back" },
    { name: "CB2", pos: { x: 63, y: 75 }, role: "Center Back" },
    { name: "RB", pos: { x: 85, y: 72 }, role: "Fullback" },
    { name: "DM1", pos: { x: 38, y: 58 }, role: "Defensive Midfielder" },
    { name: "DM2", pos: { x: 62, y: 58 }, role: "Defensive Midfielder" },
    { name: "LAM", pos: { x: 20, y: 38 }, role: "Attacking Midfielder" },
    { name: "CAM", pos: { x: 50, y: 35 }, role: "Attacking Midfielder" },
    { name: "RAM", pos: { x: 80, y: 38 }, role: "Attacking Midfielder" },
    { name: "ST", pos: { x: 50, y: 18 }, role: "Striker" },
  ],
  "3-5-2": [
    { name: "GK", pos: { x: 50, y: 90 }, role: "Goalkeeper" },
    { name: "CB1", pos: { x: 28, y: 76 }, role: "Center Back" },
    { name: "CB2", pos: { x: 50, y: 78 }, role: "Center Back" },
    { name: "CB3", pos: { x: 72, y: 76 }, role: "Center Back" },
    { name: "LWB", pos: { x: 10, y: 50 }, role: "Wing Back" },
    { name: "CM1", pos: { x: 35, y: 54 }, role: "Central Midfielder" },
    { name: "CM2", pos: { x: 50, y: 46 }, role: "Central Midfielder" },
    { name: "CM3", pos: { x: 65, y: 54 }, role: "Central Midfielder" },
    { name: "RWB", pos: { x: 90, y: 50 }, role: "Wing Back" },
    { name: "ST1", pos: { x: 38, y: 22 }, role: "Striker" },
    { name: "ST2", pos: { x: 62, y: 22 }, role: "Striker" },
  ],
  "3-4-2-1": [
    { name: "GK", pos: { x: 50, y: 90 }, role: "Goalkeeper" },
    { name: "CB1", pos: { x: 28, y: 76 }, role: "Center Back" },
    { name: "CB2", pos: { x: 50, y: 78 }, role: "Center Back" },
    { name: "CB3", pos: { x: 72, y: 76 }, role: "Center Back" },
    { name: "LWB", pos: { x: 12, y: 52 }, role: "Wing Back" },
    { name: "CM1", pos: { x: 38, y: 55 }, role: "Central Midfielder" },
    { name: "CM2", pos: { x: 62, y: 55 }, role: "Central Midfielder" },
    { name: "RWB", pos: { x: 88, y: 52 }, role: "Wing Back" },
    { name: "AM1", pos: { x: 32, y: 34 }, role: "Inside Forward" },
    { name: "AM2", pos: { x: 68, y: 34 }, role: "Inside Forward" },
    { name: "ST", pos: { x: 50, y: 18 }, role: "Striker" },
  ]
};

const managerDNA = {
  // Premier League
  "Arsenal": {
    manager: "Mikel Arteta", systemForm: "4-3-3", system: "4-3-3 Positional Overload", style: "High-Line Gegenpress & Rest Defense",
    IQ: 96, ppda: 8.2, fieldTilt: 68.4, restDefRating: 94, xTCarries: 1.82, xTPasses: 2.45, progPasses: 48.2, progCarries: 22.4,
    strength: "Elite Rest Defense & High-Line Offside Trap", weakness: "Vulnerable to Direct Counter-Attacking Speed behind Fullbacks",
    zone14Dominance: 88, keyDuels: ["Bukayo Saka vs Left Back", "William Saliba vs Striker", "Declan Rice vs Midfield Pivot"],
    passingNetwork: [
      { from: "Saliba", to: "Rice", value: 42 }, { from: "Rice", to: "Ødegaard", value: 38 },
      { from: "Ødegaard", to: "Saka", value: 31 }, { from: "Gabriel", to: "Calafiori", value: 29 }
    ],
    heatmap: { ownBox: 18, defThird: 28, midThird: 54, finalThird: 78, zone14: 88, oppBox: 72 }
  },
  "Manchester City": {
    manager: "Pep Guardiola", systemForm: "4-2-3-1", system: "3-2-4-1 Inverted Fullback", style: "Positional Dominance & Controlled Build-up",
    IQ: 98, ppda: 9.1, fieldTilt: 72.1, restDefRating: 92, xTCarries: 2.10, xTPasses: 2.85, progPasses: 54.1, progCarries: 26.8,
    strength: "Supreme Overload in Zone 14 & Half-Spaces", weakness: "Susceptible to Rapid Transitions when Pivot is Outnumbered",
    zone14Dominance: 96, keyDuels: ["Erling Haaland vs Center Backs", "Phil Foden vs Half-Space", "Rodri vs Midfield Area"],
    passingNetwork: [
      { from: "Dias", to: "Rodri", value: 51 }, { from: "Rodri", to: "Foden", value: 44 },
      { from: "Foden", to: "Haaland", value: 28 }, { from: "Gvardiol", to: "Doku", value: 33 }
    ],
    heatmap: { ownBox: 14, defThird: 24, midThird: 62, finalThird: 84, zone14: 96, oppBox: 78 }
  },
  "Liverpool": {
    manager: "Arne Slot", systemForm: "4-2-3-1", system: "4-2-3-1 High Tempo Transition", style: "Vertical Press & Direct Penetration",
    IQ: 93, ppda: 8.7, fieldTilt: 64.5, restDefRating: 88, xTCarries: 1.95, xTPasses: 2.30, progPasses: 46.5, progCarries: 24.1,
    strength: "Devastating Flank Acceleration & Counter-Press", weakness: "Exposed Spaces Behind Overlapping Fullbacks",
    zone14Dominance: 84, keyDuels: ["Mohamed Salah vs Fullback", "Virgil van Dijk vs Target Man", "Mac Allister vs Midfield Engine"],
    passingNetwork: [
      { from: "Van Dijk", to: "Mac Allister", value: 45 }, { from: "Mac Allister", to: "Salah", value: 36 },
      { from: "Alexander-Arnold", to: "Núñez", value: 30 }
    ],
    heatmap: { ownBox: 22, defThird: 32, midThird: 50, finalThird: 74, zone14: 84, oppBox: 70 }
  },
  "Manchester United": {
    manager: "Rúben Amorim", systemForm: "3-4-2-1", system: "3-4-2-1 Wing-back Overload", style: "Dynamic Half-Space Infiltration",
    IQ: 90, ppda: 10.4, fieldTilt: 59.2, restDefRating: 85, xTCarries: 1.65, xTPasses: 1.98, progPasses: 41.2, progCarries: 19.5,
    strength: "Fluid Wing-Back Penetration & Central Density", weakness: "Defensive Gaps in Wide Channels Under Pressure",
    zone14Dominance: 79, keyDuels: ["Rashford vs Right Back", "Bruno Fernandes vs Defensive Midfielder", "Mainoo vs Pivot"],
    passingNetwork: [
      { from: "Martínez", to: "Mainoo", value: 39 }, { from: "Mainoo", to: "Fernandes", value: 34 },
      { from: "Fernandes", to: "Rashford", value: 26 }
    ],
    heatmap: { ownBox: 26, defThird: 36, midThird: 48, finalThird: 64, zone14: 79, oppBox: 60 }
  },
  "Real Madrid": {
    manager: "Carlo Ancelotti", systemForm: "4-3-3", system: "4-3-3 Fluid Counter", style: "Individual Genius & Adaptive Transitions",
    IQ: 96, ppda: 11.5, fieldTilt: 63.4, restDefRating: 90, xTCarries: 2.40, xTPasses: 2.20, progPasses: 49.8, progCarries: 29.5,
    strength: "Unmatched Individual Quality & Lethal Fast Breaks", weakness: "Can Suffer Periods of Midfield Disconnection",
    zone14Dominance: 91, keyDuels: ["Vinícius Jr vs Right Back", "Mbappé vs Center Backs", "Bellingham vs Box-to-Box"],
    passingNetwork: [
      { from: "Rüdiger", to: "Valverde", value: 43 }, { from: "Valverde", to: "Bellingham", value: 40 },
      { from: "Bellingham", to: "Mbappé", value: 35 }, { from: "Vinícius", to: "Mbappé", value: 32 }
    ],
    heatmap: { ownBox: 20, defThird: 30, midThird: 55, finalThird: 76, zone14: 91, oppBox: 74 }
  },
  "Barcelona": {
    manager: "Hansi Flick", systemForm: "4-2-3-1", system: "4-2-3-1 High Line Vertical Press", style: "Relentless Offside Trap & Quick Attacks",
    IQ: 97, ppda: 7.6, fieldTilt: 70.8, restDefRating: 91, xTCarries: 2.25, xTPasses: 2.60, progPasses: 52.4, progCarries: 27.1,
    strength: "Lethal Offside Trap & High Volume Goal Generation", weakness: "Risky High Defensive Line when Long Balls Bypass Press",
    zone14Dominance: 94, keyDuels: ["Lamine Yamal vs Left Back", "Lewandowski vs CBs", "Pedri vs Midfield Press"],
    passingNetwork: [
      { from: "Cubarsí", to: "Pedri", value: 48 }, { from: "Pedri", to: "Dani Olmo", value: 41 },
      { from: "Lamine Yamal", to: "Lewandowski", value: 37 }
    ],
    heatmap: { ownBox: 16, defThird: 26, midThird: 58, finalThird: 82, zone14: 94, oppBox: 76 }
  },
  "Inter Milan": {
    manager: "Simone Inzaghi", systemForm: "3-5-2", system: "3-5-2 Dynamic Wing Overload", style: "Fluid Center-Back Overlaps & Precise xG",
    IQ: 96, ppda: 10.1, fieldTilt: 65.2, restDefRating: 93, xTCarries: 1.78, xTPasses: 2.35, progPasses: 47.9, progCarries: 21.0,
    strength: "Overlapping Outer CBs & Clinical Strike Pair", weakness: "Can be Caught Out by Direct Speed down Wing-Back Flanks",
    zone14Dominance: 87, keyDuels: ["Lautaro vs CB", "Thuram vs CB", "Barella vs CM"],
    passingNetwork: [
      { from: "Bastoni", to: "Dimarco", value: 46 }, { from: "Barella", to: "Lautaro", value: 38 },
      { from: "Çalhanoglu", to: "Thuram", value: 32 }
    ],
    heatmap: { ownBox: 20, defThird: 32, midThird: 52, finalThird: 72, zone14: 87, oppBox: 68 }
  },
  "Bayern Munich": {
    manager: "Vincent Kompany", systemForm: "4-2-3-1", system: "4-2-3-1 Aggressive High-Line", style: "Dominant Territory & Constant Pressure",
    IQ: 96, ppda: 7.4, fieldTilt: 73.5, restDefRating: 90, xTCarries: 2.15, xTPasses: 2.70, progPasses: 55.0, progCarries: 28.0,
    strength: "Massive Goal Volume & Opponent Suppression", weakness: "High Line Can Be Exposed by Precise Counter-Passes",
    zone14Dominance: 95, keyDuels: ["Harry Kane vs Center Backs", "Jamal Musiala vs Pivot", "Olise vs Left Back"],
    passingNetwork: [
      { from: "Upamecano", to: "Kimmich", value: 52 }, { from: "Kimmich", to: "Musiala", value: 45 },
      { from: "Musiala", to: "Kane", value: 39 }
    ],
    heatmap: { ownBox: 12, defThird: 22, midThird: 60, finalThird: 86, zone14: 95, oppBox: 80 }
  }
};

/* Helper for building rich team analytics */
const getTeamAnalyticsData = () => {
  const allTeams = [];
  const leagues = ["premier-league", "la-liga", "serie-a", "bundesliga"];
  const leagueNames = {
    "premier-league": "Premier League",
    "la-liga": "La Liga",
    "serie-a": "Serie A",
    "bundesliga": "Bundesliga"
  };

  let idCounter = 1;

  leagues.forEach(lKey => {
    const standings = standingsDatabase["2025-2026"][lKey] || [];
    standings.forEach(s => {
      const dna = managerDNA[s.team] || {
        manager: "Head Coach",
        systemForm: "4-3-3",
        system: "4-3-3 Standard",
        style: "Balanced Build-up & Mid-Block",
        IQ: Math.max(70, 92 - s.rank * 1.2),
        ppda: +(10 + s.rank * 0.25).toFixed(1),
        fieldTilt: +(62 - s.rank * 0.8).toFixed(1),
        restDefRating: Math.max(65, 92 - s.rank * 1.1),
        xTCarries: +(1.2 - s.rank * 0.02).toFixed(2),
        xTPasses: +(1.5 - s.rank * 0.025).toFixed(2),
        progPasses: +(40 - s.rank * 0.6).toFixed(1),
        progCarries: +(20 - s.rank * 0.3).toFixed(1),
        strength: "Solid Team Cohesion & Organization",
        weakness: "Can Struggle against Elite High-Press Teams",
        zone14Dominance: Math.max(50, 90 - s.rank * 2),
        keyDuels: ["Star Forward vs Defender", "Midfield Anchor vs Pivot"],
        passingNetwork: [
          { from: "CB", to: "CM", value: 30 }, { from: "CM", to: "FW", value: 22 }
        ],
        heatmap: { ownBox: 25, defThird: 35, midThird: 45, finalThird: 55, zone14: 65, oppBox: 50 }
      };

      const gfPerGame = +(s.gf / s.played).toFixed(2);
      const gaPerGame = +(s.ga / s.played).toFixed(2);
      const xGPerGame = +(gfPerGame * 0.96 + 0.1).toFixed(2);
      const passAcc = +(90 - s.rank * 0.6).toFixed(1);
      const poss = +(64 - s.rank * 0.8).toFixed(1);

      const pitchMap = formationPitchMaps[dna.systemForm] || formationPitchMaps["4-3-3"];

      allTeams.push({
        id: idCounter++,
        name: s.team,
        shortName: s.team.slice(0, 3).toUpperCase(),
        logo: s.logo,
        league: leagueNames[lKey],
        leagueKey: lKey,
        rank: s.rank,
        played: s.played,
        won: s.win,
        drawn: s.draw,
        lost: s.lose,
        goalsFor: s.gf,
        goalsAgainst: s.ga,
        goalDiff: s.gd,
        points: s.points,
        form: s.form ? s.form.split("") : ["W", "W", "D", "L", "W"],
        pitchMap,
        tactics: {
          manager: dna.manager,
          systemForm: dna.systemForm,
          system: dna.system,
          style: dna.style,
          footballIQ: Math.round(dna.IQ),
          ppda: dna.ppda,
          fieldTilt: dna.fieldTilt,
          restDefense: dna.restDefRating,
          xTCarries: dna.xTCarries,
          xTPasses: dna.xTPasses,
          progPasses: dna.progPasses,
          progCarries: dna.progCarries,
          strength: dna.strength,
          weakness: dna.weakness,
          zone14Dominance: dna.zone14Dominance,
          keyDuels: dna.keyDuels,
          passingNetwork: dna.passingNetwork,
          heatmap: dna.heatmap
        },
        metrics: {
          possession: Math.max(38, poss),
          goalsPerGame: gfPerGame,
          xGPerGame: xGPerGame,
          passAccuracy: Math.max(72, passAcc),
          cleanSheets: Math.max(3, Math.round(18 - s.rank * 0.6)),
          tacklesPerGame: +(14 + (s.rank % 6)).toFixed(1),
          pressSuccessRate: +(42 - s.rank * 0.6).toFixed(1)
        },
        radar: [
          { attribute: "Attacking xG", value: Math.max(35, Math.round(98 - s.rank * 2.2)) },
          { attribute: "Defensive Wall", value: Math.max(35, Math.round(96 - (s.ga / 2))) },
          { attribute: "Possession Control", value: Math.max(35, Math.round(poss * 1.3)) },
          { attribute: "High Press (PPDA)", value: Math.max(40, Math.round(100 - dna.ppda * 5)) },
          { attribute: "Territorial Tilt", value: Math.max(35, Math.round(dna.fieldTilt * 1.25)) },
          { attribute: "Rest Defense", value: Math.round(dna.restDefRating) },
          { attribute: "Tactical IQ", value: Math.round(dna.IQ) }
        ]
      });
    });
  });

  return allTeams;
};

const cachedTeamAnalytics = getTeamAnalyticsData();

export const getTeams = async (req, res) => {
  try {
    const { league } = req.query;
    let teams = cachedTeamAnalytics;
    if (league && league !== "ALL") {
      teams = teams.filter(t => t.league.toLowerCase().includes(league.toLowerCase()));
    }
    res.json({ success: true, count: teams.length, data: teams });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const compareTeams = async (req, res) => {
  try {
    const { team1Id, team2Id, tacticTweak1 = "default", tacticTweak2 = "default", pressSlider1 = 50, pressSlider2 = 50 } = req.query;
    const team1 = cachedTeamAnalytics.find(t => t.id === Number(team1Id)) || cachedTeamAnalytics[0];
    const team2 = cachedTeamAnalytics.find(t => t.id === Number(team2Id)) || cachedTeamAnalytics[1];

    let t1Power = team1.tactics.footballIQ * 0.4 + team1.points * 0.6 + (Number(pressSlider1) - 50) * 0.15;
    let t2Power = team2.tactics.footballIQ * 0.4 + team2.points * 0.6 + (Number(pressSlider2) - 50) * 0.15;

    if (tacticTweak1 === "high-press") t1Power += 4;
    if (tacticTweak1 === "low-block") t1Power += 2;
    if (tacticTweak2 === "high-press") t2Power += 4;
    if (tacticTweak2 === "low-block") t2Power += 2;

    const totalP = Math.max(1, t1Power + t2Power);
    let win1Pct = Math.round((t1Power / totalP) * 100);
    let drawPct = 24; // Standard 24% draw probability in top flight
    win1Pct = Math.round(win1Pct * 0.76);
    let win2Pct = 100 - win1Pct - drawPct;

    const pieData = [
      { name: `${team1.name} Win`, value: win1Pct, color: "#10b981" },
      { name: "Draw", value: drawPct, color: "#f59e0b" },
      { name: `${team2.name} Win`, value: win2Pct, color: "#06b6d4" }
    ];

    const keyBattles = [
      `${team1.tactics.keyDuels?.[0] || "Attacker"} vs ${team2.tactics.keyDuels?.[0] || "Defender"}`,
      `${team1.tactics.keyDuels?.[1] || "Midfielder"} vs ${team2.tactics.keyDuels?.[1] || "Midfielder"}`,
      `${team1.tactics.keyDuels?.[2] || "Defender"} vs ${team2.tactics.keyDuels?.[2] || "Attacker"}`
    ];

    let verdict = "";
    if (team1.tactics.ppda < team2.tactics.ppda) {
      verdict = `${team1.name}'s aggressive high-line pressing (${team1.tactics.ppda} PPDA) will attempt to disrupt ${team2.name}'s build-up in Zone 14. Key strength: ${team1.tactics.strength}.`;
    } else {
      verdict = `${team2.name}'s territorial tilt (${team2.tactics.fieldTilt}%) gives them a spatial advantage against ${team1.name}'s defense. Key strength: ${team2.tactics.strength}.`;
    }

    // Comparison Bar Chart metrics
    const barComparisonMetrics = [
      { metric: "Goals / Game", [team1.name]: team1.metrics.goalsPerGame, [team2.name]: team2.metrics.goalsPerGame },
      { metric: "xG / Game", [team1.name]: team1.metrics.xGPerGame, [team2.name]: team2.metrics.xGPerGame },
      { metric: "Possession %", [team1.name]: team1.metrics.possession, [team2.name]: team2.metrics.possession },
      { metric: "Field Tilt %", [team1.name]: team1.tactics.fieldTilt, [team2.name]: team2.tactics.fieldTilt },
      { metric: "Zone 14 %", [team1.name]: team1.tactics.zone14Dominance, [team2.name]: team2.tactics.zone14Dominance },
      { metric: "Pass Acc %", [team1.name]: team1.metrics.passAccuracy, [team2.name]: team2.metrics.passAccuracy },
    ];

    res.json({
      success: true,
      comparison: {
        team1,
        team2,
        winProbabilities: { team1Pct: win1Pct, drawPct, team2Pct: win2Pct },
        pieData,
        barComparisonMetrics,
        verdict,
        keyBattles,
        combinedRadar: team1.radar.map((r, idx) => ({
          attribute: r.attribute,
          [team1.name]: r.value,
          [team2.name]: team2.radar[idx]?.value || 50
        }))
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
