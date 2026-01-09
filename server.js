const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

function generateBotResponse(text) {
  const msg = text.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello")) {
    return "Hello 👋 How can I assist you?";
  }

  if (msg.includes("services")) {
    return "We offer web development, mobile apps, and cloud solutions.";
  }

  if (msg.includes("price")) {
    return "Pricing depends on your project scope.";
  }

  if (msg.includes("contact")) {
    return "You can reach us at support@company.com";
  }

  return "Sorry, I didn't understand. Please try again.";
}

app.post("/api/chat", (req, res) => {
  const userMessage = req.body.message;
  const reply = generateBotResponse(userMessage);

  res.json({ reply });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
