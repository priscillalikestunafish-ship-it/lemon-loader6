import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.static("public"));

app.get("/proxy", async (req, res) => {
  const target = req.query.url;
  if (!target) return res.status(400).send("Missing URL");

  try {
    const response = await fetch(target);
    const contentType = response.headers.get("content-type");
    res.setHeader("content-type", contentType);
    const body = await response.text();
    res.send(body);
  } catch (error) {
    res.status(500).send("Proxy error: " + error.message);
  }
});

app.listen(PORT, () => console.log(`🍋 Lemon Loader proxy running on port ${PORT}`));
