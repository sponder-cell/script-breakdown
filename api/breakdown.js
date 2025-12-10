// api/breakdown.js
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { script } = req.body;
  if (!script) return res.status(400).json({ error: "No script provided" });

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: "Analyze the following scene and respond ONLY in valid JSON with keys: characters, props, locations, actions, timeOfDay."
          },
          { role: "user", content: script }
        ]
      })
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error("Backend error:", error);
    res.status(500).json({ error: "Failed to analyze scene" });
  }
}
