
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Application health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "IncidentOps backend is running!"
    });
});

// Database health check
app.get("/health/db", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.status(200).json({
            status: "UP",
            database: "connected"
        });
    } catch (error) {
        console.error("Database health check failed:", error.message);

        res.status(503).json({
            status: "DOWN",
            database: "disconnected"
        });
    }
});

const PORT = process.env.PORT || 5000;
const incidentRoutes = require("./routes/incidents");

app.use("/api/incidents", incidentRoutes);

app.listen(PORT, () => {
    console.log(`IncidentOps server running on port ${PORT}`);
});
