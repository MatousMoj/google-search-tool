const axios = require("axios");

async function searchGoogle(query) {
    const response = await axios.get("https://serpapi.com/search", {
        params: {
            engine: "google",
            q: query,
            api_key: process.env.SERPAPI_KEY
        }
    });

    const results = response.data.organic_results || [];

    return results.slice(0, 10).map(result => ({
        title: result.title,
        link: result.link,
        snippet: result.snippet
    }));
}

module.exports = { searchGoogle };