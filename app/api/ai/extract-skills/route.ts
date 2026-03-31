const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: yourPrompt }] }],
    }),
  }
);
const data = await response.json();
const result = data.candidates[0].content.parts[0].text; // ← new way to read response