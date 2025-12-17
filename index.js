const express = require("express");
const app = express();

// middleware
app.use(express.json());

app.get("/", (req, res) => {
  res.send("MERN Backend is Live 🚀");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.post("/api/hello", (req, res) => {
  res.json({
    message: "Hello from POST API",
  });
});
