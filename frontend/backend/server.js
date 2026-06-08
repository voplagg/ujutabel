const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/competitions", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM voistlused ORDER BY kuupaev DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/sportlased", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM sportlased");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/distantsid", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM distantsid ORDER BY meetrit ASC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/distantsid", async (req, res) => {
  try {
    const { nimi, meetrit, viis } = req.body;
    const [result] = await db.query(
      "INSERT INTO distantsid (nimi, meetrit, viis) VALUES (?, ?, ?)",
      [nimi, meetrit, viis]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/distantsid/:id", async (req, res) => {
  try {
    const { nimi, meetrit, viis } = req.body;
    await db.query(
      "UPDATE distantsid SET nimi = ?, meetrit = ?, viis = ? WHERE id = ?",
      [nimi, meetrit, viis, req.params.id]
    );
    res.json({ id: req.params.id, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/distantsid/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM distantsid WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/tulemused", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT t.*, 
             s.nimi, s.perenimi, 
             d.nimi as distants_nimi,
             v.nimi as voistlus_nimi
      FROM tulemused t
      LEFT JOIN sportlased s ON t.sportlane_id = s.id
      LEFT JOIN distantsid d ON t.distants_id = d.id
      LEFT JOIN voistlused v ON t.voistlus_id = v.id
      ORDER BY t.id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/tulemused", async (req, res) => {
  try {
    const { voistlus_id, sportlane_id, distants_id, aeg, koht } = req.body;
    const [result] = await db.query(
      "INSERT INTO tulemused (voistlus_id, sportlane_id, distants_id, aeg, koht) VALUES (?, ?, ?, ?, ?)",
      [voistlus_id, sportlane_id, distants_id, aeg, koht]
    );
    res.json({ id: result.insertId, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/tulemused/:id", async (req, res) => {
  try {
    const { voistlus_id, sportlane_id, distants_id, aeg, koht } = req.body;
    await db.query(
      "UPDATE tulemused SET voistlus_id = ?, sportlane_id = ?, distants_id = ?, aeg = ?, koht = ? WHERE id = ?",
      [voistlus_id, sportlane_id, distants_id, aeg, koht, req.params.id]
    );
    res.json({ id: req.params.id, ...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/tulemused/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM tulemused WHERE id = ?", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/edetabel", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        d.nimi AS distants,
        CONCAT(s.nimi, ' ', s.perenimi) AS sportlane,
        MIN(t.aeg) AS parim_aeg,
        v.nimi AS voistlus,
        v.kuupaev
      FROM tulemused t
      JOIN sportlased s ON t.sportlane_id = s.id
      JOIN distantsid d ON t.distants_id = d.id
      JOIN voistlused v ON t.voistlus_id = v.id
      GROUP BY d.id, s.id
      ORDER BY d.meetrit ASC, parim_aeg ASC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));