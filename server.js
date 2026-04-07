import express from "express";

const app = express(); // ✅ VERY IMPORTANT LINE

app.use(express.json());
app.use(express.static("public"));

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// ✅ YOUR CAPTION GENERATOR (NO API VERSION)
app.post("/api/generate", (req, res) => {
  const { text, style } = req.body;

  const emojis = ["🔥", "✨", "🚀", "😎", "💯", "📸"];
  const hashtags = ["#viral", "#trending", "#instagood", "#reels", "#love", "#success"];

  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  let captions = [
    `${random(emojis)} ${text} — amazing vibes ${random(emojis)}  
${hashtags.sort(() => 0.5 - Math.random()).slice(0, 4).join(" ")}`,

    `${random(emojis)} ${text} — going viral soon ${random(emojis)}  
${hashtags.sort(() => 0.5 - Math.random()).slice(0, 4).join(" ")}`,

    `${random(emojis)} ${text} — next level content ${random(emojis)}  
${hashtags.sort(() => 0.5 - Math.random()).slice(0, 4).join(" ")}`
  ];

  res.json({
    success: true,
    result: captions.join("\n\n")
  });
});

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});