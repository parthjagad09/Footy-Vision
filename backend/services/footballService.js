import footballAPI from "../config/footballApi.js";
import cache from "./cacheService.js";

class FootballService {

    async fetch(endpoint, params = {}) {

        const cacheKey = `${endpoint}-${JSON.stringify(params)}`;

        const cached = cache.get(cacheKey);

        if (cached) {
            console.log("⚡ Cache Hit");
            return cached;
        }

        try {

            const response = await footballAPI.get(endpoint, {
                params
            });

            cache.set(cacheKey, response.data);

            return response.data;

        } catch (error) {

            console.error(error.response?.data || error.message);

            throw new Error("Football API Error");

        }

    }

    //-------------------------------------

    async getLiveMatches() {

        return this.fetch("/fixtures", {
            live: "all"
        });

    }

    //-------------------------------------

    async getFixtures(date) {

        return this.fetch("/fixtures", {
            date
        });

    }

    //-------------------------------------

    async getMatchById(id) {

        return this.fetch("/fixtures", {
            id
        });

    }

    //-------------------------------------

    async getStandings(league, season) {

        return this.fetch("/standings", {
            league,
            season
        });

    }

    //-------------------------------------

    async getTeam(teamId) {

        return this.fetch("/teams", {
            id: teamId
        });

    }

    //-------------------------------------

    async getTeamStatistics(team, league, season) {

        return this.fetch("/teams/statistics", {
            team,
            league,
            season
        });

    }

    //-------------------------------------

    async getPlayers(team, season) {

        return this.fetch("/players", {
            team,
            season
        });

    }

    //-------------------------------------

    async getPlayer(player, season) {

        return this.fetch("/players", {
            id: player,
            season
        });

    }

    //-------------------------------------

    async getTopScorers(league, season) {

        return this.fetch("/players/topscorers", {
            league,
            season
        });

    }

    //-------------------------------------

    async getTopAssists(league, season) {

        return this.fetch("/players/topassists", {
            league,
            season
        });

    }

}

export default new FootballService();