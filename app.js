const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.MIPUERTO || 3003;

app.get("/", (req, res) => {
  res.send("API Rest Full con express");
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
