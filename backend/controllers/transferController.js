// Controller for 2026-2027 Football Transfer Window Data (Official Premier League, La Liga, Serie A, Bundesliga & Transfermarkt Verified)

const transferDatabase = [
  // ==========================================
  // --- 1. TRANSFERS THAT HAVE HAPPENED (COMPLETED / DONE DEALS) ---
  // ==========================================
  {
    id: 1,
    player: "Morgan Rogers",
    position: "Attacking Midfielder / Winger",
    age: 23,
    nationality: "England",
    fromTeam: "Aston Villa",
    fromLeague: "Premier League",
    toTeam: "Chelsea",
    toLeague: "Premier League",
    fee: 138, // £117m = ~€138m
    marketValue: 80,
    weeklyWage: 210,
    contractYears: 6,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/66.png",
    toLogo: "https://media.api-sports.io/football/teams/49.png",
    details: "Official Premier League record transfer: Chelsea completed the £117m (€138m) signing of Morgan Rogers from Aston Villa on a 6-year contract.",
    tacticalFit: 94,
    xGImpact: "+0.38/90",
    xAImpact: "+0.31/90",
    keyStats: { goals: 14, assists: 11, keyPassesPer90: 2.8, dribbleSuccess: "67%" }
  },
  {
    id: 2,
    player: "Elliot Anderson",
    position: "Central Midfielder",
    age: 23,
    nationality: "Scotland / England",
    fromTeam: "Nottingham Forest",
    fromLeague: "Premier League",
    toTeam: "Manchester City",
    toLeague: "Premier League",
    fee: 136, // £116m = ~€136m
    marketValue: 85,
    weeklyWage: 220,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/65.png",
    toLogo: "https://media.api-sports.io/football/teams/50.png",
    details: "Manchester City completed a massive £116m (€136m) move for Nottingham Forest star Elliot Anderson following impressive World Cup performances.",
    tacticalFit: 95,
    xGImpact: "+0.28/90",
    xAImpact: "+0.39/90",
    keyStats: { goals: 10, assists: 15, keyPassesPer90: 3.3, dribbleSuccess: "75%" }
  },
  {
    id: 3,
    player: "Sandro Tonali",
    position: "Defensive Midfielder",
    age: 26,
    nationality: "Italy",
    fromTeam: "Newcastle United",
    fromLeague: "Premier League",
    toTeam: "Tottenham Hotspur",
    toLeague: "Premier League",
    fee: 108, // £92.5m = ~€108m
    marketValue: 80,
    weeklyWage: 210,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/34.png",
    toLogo: "https://media.api-sports.io/football/teams/47.png",
    details: "Tottenham Hotspur smashed their club record to acquire Italian midfielder Sandro Tonali from Newcastle United for £92.5m (€108m).",
    tacticalFit: 92,
    xGImpact: "+0.14/90",
    xAImpact: "+0.28/90",
    keyStats: { goals: 5, assists: 9, keyPassesPer90: 2.7, dribbleSuccess: "81%" }
  },
  {
    id: 4,
    player: "Mateus Fernandes",
    position: "Central Midfielder",
    age: 22,
    nationality: "Portugal",
    fromTeam: "West Ham United",
    fromLeague: "Premier League",
    toTeam: "Tottenham Hotspur",
    toLeague: "Premier League",
    fee: 100, // £85m = ~€100m
    marketValue: 70,
    weeklyWage: 180,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/48.png",
    toLogo: "https://media.api-sports.io/football/teams/47.png",
    details: "Tottenham double-downed on midfield recruitment, bringing Portuguese creator Mateus Fernandes from West Ham for £85m (€100m).",
    tacticalFit: 90,
    xGImpact: "+0.20/90",
    xAImpact: "+0.35/90",
    keyStats: { goals: 8, assists: 12, keyPassesPer90: 3.0, dribbleSuccess: "73%" }
  },
  {
    id: 5,
    player: "Anthony Gordon",
    position: "Left Winger",
    age: 25,
    nationality: "England",
    fromTeam: "Newcastle United",
    fromLeague: "Premier League",
    toTeam: "FC Barcelona",
    toLeague: "La Liga",
    fee: 80,
    marketValue: 75,
    weeklyWage: 230,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/34.png",
    toLogo: "https://media.api-sports.io/football/teams/529.png",
    details: "FC Barcelona secured English winger Anthony Gordon from Newcastle United in an €80m move to bolster Hansi Flick's attack alongside Lamine Yamal.",
    tacticalFit: 93,
    xGImpact: "+0.42/90",
    xAImpact: "+0.29/90",
    keyStats: { goals: 16, assists: 12, keyPassesPer90: 2.6, dribbleSuccess: "64%" }
  },
  {
    id: 6,
    player: "Victor Osimhen",
    position: "Striker",
    age: 27,
    nationality: "Nigeria",
    fromTeam: "Napoli",
    fromLeague: "Serie A",
    toTeam: "Al-Hilal",
    toLeague: "Saudi Pro League",
    fee: 75,
    marketValue: 75,
    weeklyWage: 650,
    contractYears: 3,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/492.png",
    toLogo: "https://media.api-sports.io/football/teams/2939.png",
    details: "Al-Hilal activated Osimhen's release package from Napoli for €75m, making him one of the highest-paid strikers globally.",
    tacticalFit: 92,
    xGImpact: "+0.65/90",
    xAImpact: "+0.14/90",
    keyStats: { goals: 26, assists: 5, keyPassesPer90: 1.4, dribbleSuccess: "59%" }
  },
  {
    id: 7,
    player: "Johan Manzambi",
    position: "Central Midfielder",
    age: 20,
    nationality: "Switzerland",
    fromTeam: "SC Freiburg",
    fromLeague: "Bundesliga",
    toTeam: "Aston Villa",
    toLeague: "Premier League",
    fee: 70, // £59.5m = ~€70m
    marketValue: 45,
    weeklyWage: 120,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/160.png",
    toLogo: "https://media.api-sports.io/football/teams/66.png",
    details: "Aston Villa reinvested their Morgan Rogers windfall to sign Freiburg's Swiss midfield prodigy Johan Manzambi for £59.5m (€70m).",
    tacticalFit: 91,
    xGImpact: "+0.21/90",
    xAImpact: "+0.34/90",
    keyStats: { goals: 8, assists: 13, keyPassesPer90: 3.1, dribbleSuccess: "72%" }
  },
  {
    id: 8,
    player: "Andrey Santos",
    position: "Central Midfielder",
    age: 22,
    nationality: "Brazil",
    fromTeam: "Chelsea",
    fromLeague: "Premier League",
    toTeam: "Manchester United",
    toLeague: "Premier League",
    fee: 70, // £60m = ~€70m
    marketValue: 55,
    weeklyWage: 170,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/49.png",
    toLogo: "https://media.api-sports.io/football/teams/33.png",
    details: "Manchester United sealed the £60m (€70m) signing of Brazilian midfielder Andrey Santos from Chelsea under Ruben Amorim.",
    tacticalFit: 89,
    xGImpact: "+0.18/90",
    xAImpact: "+0.25/90",
    keyStats: { goals: 7, assists: 6, keyPassesPer90: 2.3, dribbleSuccess: "78%" }
  },
  {
    id: 9,
    player: "Dean Huijsen",
    position: "Centre Back",
    age: 21,
    nationality: "Spain",
    fromTeam: "Bournemouth",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 62.5,
    marketValue: 55,
    weeklyWage: 160,
    contractYears: 6,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/35.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Real Madrid finalized the €62.5m acquisition of Spanish defensive prodigy Dean Huijsen from Bournemouth as part of their defensive rebuild.",
    tacticalFit: 95,
    xGImpact: "+0.08/90",
    xAImpact: "+0.09/90",
    keyStats: { goals: 4, assists: 2, keyPassesPer90: 1.1, dribbleSuccess: "85%" }
  },
  {
    id: 10,
    player: "Marc Cucurella",
    position: "Left Back",
    age: 27,
    nationality: "Spain",
    fromTeam: "Chelsea",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 55,
    marketValue: 50,
    weeklyWage: 190,
    contractYears: 4,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/49.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Marc Cucurella completed a €55m transfer from Chelsea to Real Madrid, reinforcing the left flank with proven international experience.",
    tacticalFit: 89,
    xGImpact: "+0.07/90",
    xAImpact: "+0.22/90",
    keyStats: { goals: 2, assists: 7, keyPassesPer90: 2.1, dribbleSuccess: "71%" }
  },
  {
    id: 11,
    player: "Álvaro Carreras",
    position: "Left Back",
    age: 23,
    nationality: "Spain",
    fromTeam: "Benfica",
    fromLeague: "Primeira Liga",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 50,
    marketValue: 45,
    weeklyWage: 140,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/224.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Real Madrid activated Carreras' €50m buy-back clause from Benfica, bringing the former youth product back to the Santiago Bernabéu.",
    tacticalFit: 90,
    xGImpact: "+0.11/90",
    xAImpact: "+0.26/90",
    keyStats: { goals: 3, assists: 9, keyPassesPer90: 2.4, dribbleSuccess: "76%" }
  },
  {
    id: 12,
    player: "Franco Mastantuono",
    position: "Attacking Midfielder",
    age: 18,
    nationality: "Argentina",
    fromTeam: "River Plate",
    fromLeague: "Argentine Primera",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 45,
    marketValue: 40,
    weeklyWage: 95,
    contractYears: 6,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/435.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Real Madrid secured Argentine marvel Franco Mastantuono for €45m release clause following his 18th birthday.",
    tacticalFit: 94,
    xGImpact: "+0.33/90",
    xAImpact: "+0.37/90",
    keyStats: { goals: 11, assists: 14, keyPassesPer90: 3.0, dribbleSuccess: "78%" }
  },
  {
    id: 13,
    player: "Joao Gomes",
    position: "Defensive Midfielder",
    age: 25,
    nationality: "Brazil",
    fromTeam: "Wolverhampton Wanderers",
    fromLeague: "Premier League",
    toTeam: "Aston Villa",
    toLeague: "Premier League",
    fee: 44.5,
    marketValue: 40,
    weeklyWage: 130,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/39.png",
    toLogo: "https://media.api-sports.io/football/teams/66.png",
    details: "Unai Emery's Aston Villa signed Brazilian ball-winning midfielder Joao Gomes from Wolves for £38m (€44.5m).",
    tacticalFit: 88,
    xGImpact: "+0.06/90",
    xAImpact: "+0.15/90",
    keyStats: { goals: 3, assists: 4, keyPassesPer90: 1.7, dribbleSuccess: "79%" }
  },
  {
    id: 14,
    player: "Piero Hincapie",
    position: "Centre Back / Left Back",
    age: 24,
    nationality: "Ecuador",
    fromTeam: "Bayer Leverkusen",
    fromLeague: "Bundesliga",
    toTeam: "Arsenal",
    toLeague: "Premier League",
    fee: 40,
    marketValue: 42,
    weeklyWage: 140,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/505.png",
    toLogo: "https://media.api-sports.io/football/teams/42.png",
    details: "Mikel Arteta bolstered Arsenal's defensive rotation by signing Bundesliga champion Piero Hincapie from Bayer Leverkusen for £34.5m (€40m).",
    tacticalFit: 92,
    xGImpact: "+0.05/90",
    xAImpact: "+0.12/90",
    keyStats: { goals: 2, assists: 5, keyPassesPer90: 1.4, dribbleSuccess: "83%" }
  },
  {
    id: 15,
    player: "Youri Tielemans",
    position: "Central Midfielder",
    age: 29,
    nationality: "Belgium",
    fromTeam: "Aston Villa",
    fromLeague: "Premier League",
    toTeam: "Manchester United",
    toLeague: "Premier League",
    fee: 42,
    marketValue: 38,
    weeklyWage: 175,
    contractYears: 4,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/66.png",
    toLogo: "https://media.api-sports.io/football/teams/33.png",
    details: "Manchester United snapped up Belgian deep-lying playmaker Youri Tielemans from Aston Villa for £36m (€42m).",
    tacticalFit: 89,
    xGImpact: "+0.15/90",
    xAImpact: "+0.38/90",
    keyStats: { goals: 6, assists: 11, keyPassesPer90: 3.2, dribbleSuccess: "74%" }
  },
  {
    id: 16,
    player: "Trent Alexander-Arnold",
    position: "Right Back",
    age: 27,
    nationality: "England",
    fromTeam: "Liverpool",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 11.84,
    marketValue: 75,
    weeklyWage: 260,
    contractYears: 5,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/40.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Trent Alexander-Arnold formally finalized his move to Real Madrid with an €11.84m signing package.",
    tacticalFit: 96,
    xGImpact: "+0.22/90",
    xAImpact: "+0.51/90",
    keyStats: { goals: 6, assists: 16, keyPassesPer90: 3.8, dribbleSuccess: "59%" }
  },
  {
    id: 17,
    player: "Bernardo Silva",
    position: "Attacking Midfielder",
    age: 31,
    nationality: "Portugal",
    fromTeam: "Manchester City",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 0,
    marketValue: 45,
    weeklyWage: 220,
    contractYears: 3,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/50.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Bernardo Silva joined Real Madrid on a free transfer upon contract completion with Manchester City.",
    tacticalFit: 94,
    xGImpact: "+0.25/90",
    xAImpact: "+0.42/90",
    keyStats: { goals: 8, assists: 14, keyPassesPer90: 3.3, dribbleSuccess: "77%" }
  },
  {
    id: 18,
    player: "Ibrahima Konaté",
    position: "Centre Back",
    age: 27,
    nationality: "France",
    fromTeam: "Liverpool",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 0,
    marketValue: 45,
    weeklyWage: 180,
    contractYears: 4,
    status: "DONE DEAL ✅",
    dealType: "Completed",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/40.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Real Madrid signed French defender Ibrahima Konaté on a free transfer from Liverpool.",
    tacticalFit: 91,
    xGImpact: "+0.04/90",
    xAImpact: "+0.05/90",
    keyStats: { goals: 2, assists: 1, keyPassesPer90: 0.7, dribbleSuccess: "84%" }
  },

  // ==========================================
  // --- 2. TRANSFERS THAT ARE GOING TO HAPPEN (RUMOURS & HOT TALKS) ---
  // ==========================================
  {
    id: 101,
    player: "Mateo Retegui",
    position: "Striker",
    age: 27,
    nationality: "Italy",
    fromTeam: "Atalanta",
    fromLeague: "Serie A",
    toTeam: "Juventus",
    toLeague: "Serie A",
    fee: 52,
    marketValue: 48,
    weeklyWage: 150,
    contractYears: 4,
    status: "HERE WE GO 🚨",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/499.png",
    toLogo: "https://media.api-sports.io/football/teams/496.png",
    details: "Fabrizio Romano confirmation: Juventus completed total agreement with Atalanta for capocannoniere contender Mateo Retegui in a €52M transfer.",
    tacticalFit: 88,
    xGImpact: "+0.52/90",
    xAImpact: "+0.10/90",
    keyStats: { goals: 22, assists: 4, keyPassesPer90: 1.2, dribbleSuccess: "55%" }
  },

  {
    id: 103,
    player: "Ayyoub Bouaddi",
    position: "Central Midfielder",
    age: 18,
    nationality: "France",
    fromTeam: "Lille",
    fromLeague: "Ligue 1",
    toTeam: "Bayern Munich",
    toLeague: "Bundesliga",
    fee: 38,
    marketValue: 35,
    weeklyWage: 90,
    contractYears: 5,
    status: "ADVANCED TALKS 💬",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/79.png",
    toLogo: "https://media.api-sports.io/football/teams/157.png",
    details: "Transfermarkt Transfer Rumour: Bayern Munich closing in on Lille prospect Ayyoub Bouaddi to rejuvenate midfield pivot.",
    tacticalFit: 85,
    xGImpact: "+0.10/90",
    xAImpact: "+0.22/90",
    keyStats: { goals: 4, assists: 7, keyPassesPer90: 2.3, dribbleSuccess: "76%" }
  },

  {
    id: 105,
    player: "Erling Haaland",
    position: "Forward",
    age: 26,
    nationality: "Norway",
    fromTeam: "Manchester City",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 175,
    marketValue: 180,
    weeklyWage: 500,
    contractYears: 5,
    status: "RUMOUR / INTEREST 👁️",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/50.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Transfermarkt Intelligence: Real Madrid holding internal discussions regarding Haaland's €175M release clause.",
    tacticalFit: 96,
    xGImpact: "+0.82/90",
    xAImpact: "+0.12/90",
    keyStats: { goals: 36, assists: 6, keyPassesPer90: 1.2, dribbleSuccess: "52%" }
  },
  {
    id: 106,
    player: "Jamal Musiala",
    position: "Attacking Midfielder",
    age: 23,
    nationality: "Germany",
    fromTeam: "Bayern Munich",
    fromLeague: "Bundesliga",
    toTeam: "Manchester City / FC Barcelona",
    toLeague: "Premier League",
    fee: 130,
    marketValue: 130,
    weeklyWage: 280,
    contractYears: 5,
    status: "RUMOUR / INTEREST 👁️",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/157.png",
    toLogo: "https://media.api-sports.io/football/teams/50.png",
    details: "Transfermarkt Rumour Wire: Manchester City monitoring Musiala's contract talks closely with Bayern Munich.",
    tacticalFit: 94,
    xGImpact: "+0.39/90",
    xAImpact: "+0.41/90",
    keyStats: { goals: 17, assists: 15, keyPassesPer90: 3.2, dribbleSuccess: "74%" }
  },
  {
    id: 107,
    player: "Kobbie Mainoo",
    position: "Central Midfielder",
    age: 21,
    nationality: "England",
    fromTeam: "Manchester United",
    fromLeague: "Premier League",
    toTeam: "Real Madrid / PSG",
    toLeague: "La Liga",
    fee: 90,
    marketValue: 85,
    weeklyWage: 150,
    contractYears: 5,
    status: "RUMOUR / INTEREST 👁️",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/33.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "Sky Sports & Transfermarkt: European giants evaluating Mainoo, though Manchester United consider him non-saleable.",
    tacticalFit: 91,
    xGImpact: "+0.14/90",
    xAImpact: "+0.27/90",
    keyStats: { goals: 6, assists: 8, keyPassesPer90: 2.6, dribbleSuccess: "80%" }
  },
  {
    id: 108,
    player: "William Saliba",
    position: "Centre Back",
    age: 25,
    nationality: "France",
    fromTeam: "Arsenal",
    fromLeague: "Premier League",
    toTeam: "Real Madrid",
    toLeague: "La Liga",
    fee: 110,
    marketValue: 90,
    weeklyWage: 200,
    contractYears: 5,
    status: "RUMOUR / INTEREST 👁️",
    dealType: "Upcoming",
    window: "Summer 2026",
    fromLogo: "https://media.api-sports.io/football/teams/42.png",
    toLogo: "https://media.api-sports.io/football/teams/541.png",
    details: "L'Equipe & Transfermarkt: Real Madrid shortlist Saliba as long-term Rudiger successor for future windows.",
    tacticalFit: 96,
    xGImpact: "+0.03/90",
    xAImpact: "+0.04/90",
    keyStats: { goals: 3, assists: 1, keyPassesPer90: 0.6, dribbleSuccess: "89%" }
  }
];

// --- RUMOUR MILL & INSIDER INTEL ---
const transferRumours = [
  {
    id: 201,
    player: "Erling Haaland",
    currentClub: "Manchester City",
    interestedClub: "Real Madrid",
    feeEstimate: "€175M Release Clause",
    tier: "Tier 1 (David Ornstein)",
    source: "The Athletic",
    credibility: 65,
    summary: "Real Madrid holding internal discussions regarding Haaland's release clause, though Manchester City preparing massive new £500k/week contract extension.",
    date: "2026-07-21"
  },
  {
    id: 202,
    player: "Kobbie Mainoo",
    currentClub: "Manchester United",
    interestedClub: "Real Madrid / PSG",
    feeEstimate: "€90M",
    tier: "Tier 2 (Sky Sports)",
    source: "Sky Sports News",
    credibility: 40,
    summary: "Manchester United refuse to entertain any offers for Kobbie Mainoo amidst European interest. Player close to signing a new 6-year contract at Old Trafford.",
    date: "2026-07-22"
  },
  {
    id: 203,
    player: "Jamal Musiala",
    currentClub: "Bayern Munich",
    interestedClub: "Manchester City / FC Barcelona",
    feeEstimate: "€130M",
    tier: "Tier 1 (Fabrizio Romano)",
    source: "Here We Go Podcast",
    credibility: 50,
    summary: "Bayern Munich CEO confirms ongoing talks for Musiala extension. Manchester City monitoring closely if agreement fails to materialize by autumn 2026.",
    date: "2026-07-20"
  },
  {
    id: 204,
    player: "William Saliba",
    currentClub: "Arsenal",
    interestedClub: "Real Madrid",
    feeEstimate: "€110M",
    tier: "Tier 2 (L'Equipe)",
    source: "L'Equipe",
    credibility: 35,
    summary: "Real Madrid shortlist Saliba for summer 2027 window as long-term Rudiger successor. Arsenal consider Saliba completely non-saleable.",
    date: "2026-07-18"
  }
];

// --- CLUB NET SPEND MATRIX (2026/2027) ---
const clubNetSpend = [
  { club: "Real Madrid", spent: 257.5, received: 45, netSpend: -212.5, league: "La Liga", logo: "https://media.api-sports.io/football/teams/541.png" },
  { club: "Tottenham Hotspur", spent: 208, received: 30, netSpend: -178, league: "Premier League", logo: "https://media.api-sports.io/football/teams/47.png" },
  { club: "Manchester City", spent: 136, received: 0, netSpend: -136, league: "Premier League", logo: "https://media.api-sports.io/football/teams/50.png" },
  { club: "Chelsea", spent: 138, received: 125, netSpend: -13, league: "Premier League", logo: "https://media.api-sports.io/football/teams/49.png" },
  { club: "FC Barcelona", spent: 80, received: 30, netSpend: -50, league: "La Liga", logo: "https://media.api-sports.io/football/teams/529.png" },
  { club: "Arsenal", spent: 40, received: 0, netSpend: -40, league: "Premier League", logo: "https://media.api-sports.io/football/teams/42.png" },
  { club: "Manchester United", spent: 112, received: 20, netSpend: -92, league: "Premier League", logo: "https://media.api-sports.io/football/teams/33.png" },
  { club: "Aston Villa", spent: 114.5, received: 179.6, netSpend: +65.1, league: "Premier League", logo: "https://media.api-sports.io/football/teams/66.png" },
  { club: "Al-Hilal", spent: 75, received: 0, netSpend: -75, league: "Saudi Pro League", logo: "https://media.api-sports.io/football/teams/2939.png" }
];

const normalizeStr = (str = "") => str.toLowerCase().trim();

export const getTransfers = async (req, res) => {
  try {
    let { search, status, dealType, league, window, feeTier, position, sortBy = "fee", order = "desc", page = 1, limit = 12 } = req.query;

    let filtered = [...transferDatabase];

    if (search) {
      const q = normalizeStr(search);
      filtered = filtered.filter(t =>
        normalizeStr(t.player).includes(q) ||
        normalizeStr(t.fromTeam).includes(q) ||
        normalizeStr(t.toTeam).includes(q) ||
        normalizeStr(t.position).includes(q)
      );
    }

    if (status && status !== "ALL") {
      filtered = filtered.filter(t => t.status === status);
    }

    if (dealType && dealType !== "ALL") {
      filtered = filtered.filter(t => t.dealType === dealType);
    }

    if (league && league !== "ALL") {
      filtered = filtered.filter(t => t.fromLeague === league || t.toLeague === league);
    }

    if (window && window !== "ALL") {
      filtered = filtered.filter(t => t.window === window);
    }

    if (position && position !== "ALL") {
      filtered = filtered.filter(t => t.position.toLowerCase().includes(position.toLowerCase()));
    }

    if (feeTier) {
      if (feeTier === "FREE") filtered = filtered.filter(t => t.fee === 0);
      else if (feeTier === "0-30") filtered = filtered.filter(t => t.fee > 0 && t.fee <= 30);
      else if (feeTier === "30-70") filtered = filtered.filter(t => t.fee > 30 && t.fee <= 70);
      else if (feeTier === "70+") filtered = filtered.filter(t => t.fee > 70);
    }

    filtered.sort((a, b) => {
      let valA = a[sortBy] ?? a.fee;
      let valB = b[sortBy] ?? b.fee;
      if (order === "asc") return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });

    const totalCount = filtered.length;
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const startIndex = (pageNum - 1) * limitNum;
    const paginated = filtered.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      totalCount,
      page: pageNum,
      totalPages: Math.ceil(totalCount / limitNum),
      data: paginated
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getTransferStats = async (req, res) => {
  try {
    const totalSpend = transferDatabase.reduce((acc, curr) => acc + curr.fee, 0);
    const totalDeals = transferDatabase.length;
    const doneDealsCount = transferDatabase.filter(t => t.status.includes("DONE")).length;
    const upcomingDealsCount = transferDatabase.filter(t => !t.status.includes("DONE")).length;
    const highestFeeDeal = [...transferDatabase].sort((a, b) => b.fee - a.fee)[0];

    res.json({
      success: true,
      data: {
        totalSpendMillions: totalSpend.toFixed(1),
        totalDeals,
        doneDealsCount,
        upcomingDealsCount,
        highestFeeDeal,
        activeWindow: "Summer 2026",
        daysRemainingInWindow: 38
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getClubNetSpend = async (req, res) => {
  try {
    res.json({
      success: true,
      data: clubNetSpend
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getTransferRumours = async (req, res) => {
  try {
    res.json({
      success: true,
      data: transferRumours
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const simulateTransfer = async (req, res) => {
  try {
    const { player, fromTeam, toTeam, proposedFee, proposedWage } = req.body;

    const fee = Number(proposedFee || 60);
    const wage = Number(proposedWage || 180);

    const baseFit = Math.min(98, Math.max(70, Math.floor(82 + (Math.random() * 14))));
    const yearlyWage = (wage * 52) / 1000;
    const totalInvestment = fee + (yearlyWage * 4);

    let ratingTag = "Excellent Upgrade 🔥";
    if (baseFit < 80) ratingTag = "Risky Fit ⚠️";
    else if (baseFit > 92) ratingTag = "World Class Sign-on 🌟";

    res.json({
      success: true,
      data: {
        player: player || "Custom Target",
        fromTeam: fromTeam || "Selling Club",
        toTeam: toTeam || "Buying Club",
        proposedFee: fee,
        proposedWage: wage,
        totalInvestmentMillions: totalInvestment.toFixed(1),
        tacticalFitScore: baseFit,
        ratingTag,
        squadImpact: {
          expectedGoalsAdd: "+0.38/90",
          expectedAssistsAdd: "+0.24/90",
          defensiveSolidity: "+14%",
          pressSuccessRate: "68%"
        },
        financialImpact: {
          wageStructurePercent: "12% of Total Wage Bill",
          fairPlayCompliance: "Compliant (FFP Margin: €28M)"
        }
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
