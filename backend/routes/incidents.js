
const express = require("express");
const db = require("../db");

const router = express.Router();

// Create a new incident
router.post("/", async (req, res) => {
    try {
        const {
            title,
            description = "",
            severity = "LOW"
        } = req.body;

        const allowedSeverities = [
            "LOW",
            "MEDIUM",
            "HIGH",
            "CRITICAL"
        ];

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                error: "Incident title is required"
            });
        }

        if (typeof description !== "string") {
            return res.status(400).json({
                error: "Description must be a string"
            });
        }

        if (!allowedSeverities.includes(severity)) {
            return res.status(400).json({
                error: "Invalid incident severity"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO incidents
            (title, description, severity)
            VALUES (?, ?, ?)`,
            [title.trim(), description.trim() || null, severity]
        );

        res.status(201).json({
            message: "Incident created successfully",
            incidentId: result.insertId
        });

    } catch (error) {
        console.error("Create incident error:", error.message);

        res.status(500).json({
            error: "Failed to create incident"
        });
    }
});

// Retrieve all incidents
router.get("/", async (req, res) => {
    try {
        const [incidents] = await db.execute(
            `SELECT id, title, description, severity,
                    status, created_at, updated_at
             FROM incidents
             ORDER BY created_at DESC`
        );

        res.status(200).json({
            count: incidents.length,
            incidents
        });

    } catch (error) {
        console.error("Fetch incidents error:", error.message);

        res.status(500).json({
            error: "Failed to retrieve incidents"
        });
    }
});


// Update incident status
router.patch("/:id/status", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;

        const allowedStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid incident ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                error: "Invalid incident status"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM incidents WHERE id = ?",
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                error: "Incident not found"
            });
        }

        await db.execute(
            "UPDATE incidents SET status = ? WHERE id = ?",
            [status, id]
        );

        res.status(200).json({
            message: "Incident status updated successfully",
            incidentId: id,
            status
        });

    } catch (error) {
        console.error("Update incident error:", error.message);

        res.status(500).json({
            error: "Failed to update incident"
        });
    }
});


// Update incident status
router.patch("/:id/status", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;

        const allowedStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid incident ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                error: "Invalid incident status"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM incidents WHERE id = ?",
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                error: "Incident not found"
            });
        }

        await db.execute(
            "UPDATE incidents SET status = ? WHERE id = ?",
            [status, id]
        );

        res.status(200).json({
            message: "Incident status updated successfully",
            incidentId: id,
            status
        });

    } catch (error) {
        console.error("Update incident error:", error.message);

        res.status(500).json({
            error: "Failed to update incident"
        });
    }
});


// Update incident status
router.patch("/:id/status", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;

        const allowedStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid incident ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                error: "Invalid incident status"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM incidents WHERE id = ?",
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                error: "Incident not found"
            });
        }

        await db.execute(
            "UPDATE incidents SET status = ? WHERE id = ?",
            [status, id]
        );

        res.status(200).json({
            message: "Incident status updated successfully",
            incidentId: id,
            status
        });

    } catch (error) {
        console.error("Update incident error:", error.message);

        res.status(500).json({
            error: "Failed to update incident"
        });
    }
});


// Update incident status
router.patch("/:id/status", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { status } = req.body;

        const allowedStatuses = [
            "OPEN",
            "IN_PROGRESS",
            "RESOLVED"
        ];

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid incident ID"
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                error: "Invalid incident status"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM incidents WHERE id = ?",
            [id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                error: "Incident not found"
            });
        }

        await db.execute(
            "UPDATE incidents SET status = ? WHERE id = ?",
            [status, id]
        );

        res.status(200).json({
            message: "Incident status updated successfully",
            incidentId: id,
            status
        });

    } catch (error) {
        console.error("Update incident error:", error.message);

        res.status(500).json({
            error: "Failed to update incident"
        });
    }
});


 // Delete an incident
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                error: "Invalid incident ID"
            });
        }

        const [result] = await db.execute(
            "DELETE FROM incidents WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                error: "Incident not found"
            });
        }

        res.status(200).json({
            message: "Incident deleted successfully",
            incidentId: id
        });

    } catch (error) {
        console.error("Delete incident error:", error.message);

        res.status(500).json({
            error: "Failed to delete incident"
        });
    }
});



module.exports = router;
