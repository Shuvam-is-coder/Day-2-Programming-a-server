let express = require("express");

const app = express(); // server instance create krna

app.get("/", (req, res) => {
  res.send("Pareeneeeti");
});

app.get("/loves", (req, res) => {
  res.send("loves");
});

app.get("/shuvam", (req, res) => {
  res.send("Shuvam");
});

app.get("/home", (req, res) => {
  res.send("Home");
});

app.listen(4000); // server start krna
