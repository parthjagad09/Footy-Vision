// Controller for Advanced Football Analytics (xG, Pass Maps, Shot Maps)

export const getShotMap = async (req, res) => {
  try {
    // Generate realistic xG shot map coordinates for pitch rendering
    const shots = [
      { id: 1, team: "home", player: "M. Rashford", x: 88, y: 45, xG: 0.35, result: "GOAL", type: "Right Foot" },
      { id: 2, team: "home", player: "R. Højlund", x: 92, y: 52, xG: 0.65, result: "GOAL", type: "Left Foot Header" },
      { id: 3, team: "home", player: "B. Fernandes", x: 74, y: 38, xG: 0.08, result: "SAVED", type: "Right Foot" },
      { id: 4, team: "home", player: "A. Garnacho", x: 85, y: 70, xG: 0.12, result: "MISSED", type: "Right Foot" },
      { id: 5, team: "away", player: "M. Salah", x: 94, y: 48, xG: 0.48, result: "GOAL", type: "Header" },
      { id: 6, team: "away", player: "D. Núñez", x: 82, y: 55, xG: 0.22, result: "POST", type: "Right Foot" },
      { id: 7, team: "away", player: "L. Díaz", x: 78, y: 30, xG: 0.09, result: "SAVED", type: "Right Foot" }
    ];

    res.json({ success: true, count: shots.length, data: shots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getLeagueTrends = async (req, res) => {
  try {
    const trends = {
      averageGoalsPerGame: 3.24,
      homeWinPercentage: 46.2,
      awayWinPercentage: 32.8,
      drawPercentage: 21.0,
      topGoalscoringTeams: [
        { team: "Manchester City", goals: 96 },
        { team: "Arsenal", goals: 91 },
        { team: "Liverpool", goals: 85 }
      ]
    };
    res.json({ success: true, data: trends });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
