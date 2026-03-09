const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/voistlused/future", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM ujutabel WHERE kuupäev >= CURDATE() ORDER BY kuupäev ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Server running"));