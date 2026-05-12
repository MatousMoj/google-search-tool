require("dotenv").config();

const express = require("express");
const cors = require("cors");

const { searchGoogle } = require("./searchService");

const app = express();

app.use(cors());

app.get("/search", async (req, res) => {
    const query = req.query.q;

    if (!query) {
        return res.status(400).json({
            error: "Missing query parameter"
        });
    }

    try {
        const results = await searchGoogle(query);
        res.json(results);
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            error: "Search failed"
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});