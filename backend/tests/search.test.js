require("dotenv").config();

const { searchGoogle } = require("../searchService");

describe("Google search service", () => {

    test("should return an array", async () => {

        const results = await searchGoogle("tesla");

        expect(Array.isArray(results)).toBe(true);
    });

    test("should return max 10 results", async () => {

        const results = await searchGoogle("tesla");

        expect(results.length).toBeLessThanOrEqual(10);
    });

    test("result should contain title, link and snippet", async () => {

        const results = await searchGoogle("tesla");

        if (results.length > 0) {

            expect(results[0]).toHaveProperty("title");
            expect(results[0]).toHaveProperty("link");
            expect(results[0]).toHaveProperty("snippet");
        }
    });

});