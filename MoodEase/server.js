import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

app.post("/api/chat", (req, res) => {
  const { message } = req.body;
  console.log("User:", message);
  res.json({ reply: `You said: ${message}. (dummy AI response)` });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
