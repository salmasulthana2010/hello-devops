const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World! My first DevOps Deployment.");
});

app.listen(3000, () => console.log("Server running on port 3000"));

