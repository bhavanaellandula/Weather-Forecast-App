 const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;
const API_KEY = process.env.API_KEY;

// Test Route
app.get("/", (req, res) => {
    res.send("Weather Forecast Backend is Running!");
});

// Weather Route
app.get("/weather/:city", async (req, res) => {
    const city = req.params.city;

    try {
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        res.json(response.data);
    } catch (error) {
    console.log("ERROR:");
    console.log(error.response?.data);
    console.log(error.message);

    res.status(500).json({
        message: "City not found or API Error"
    });
}
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});