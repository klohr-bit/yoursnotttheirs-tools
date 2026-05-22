export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { text } = req.body;
  if (!text || text.trim().split(/\s+/).length < 20) return res.status(400).json({ error: "Text too short" });

  const prompt = `You are an AI writing defaults analyst. Analyze the text below for AI writing defaults — the patterns AI tools consistently fall into.

Return ONLY valid JSON. No markdown fences, no preamble, no explanation. Exact structure:
{
  "defaults": [{"text": "exact phrase from text", "category": "category_key", "explanation": "one sentence why this is an AI default"}],
  "categoryCounts": {"false_intimacy":0,"pseudo_depth":0,"hedge_phrase":0,"enthusiasm":0,"fragmentation":0,"inflation":0,"pivot":0,"checkin":0,"motivational":0,"contrarian":0},
  "totalCount": 0,
  "anchors": [{"text": "phrase worth keeping", "why": "why it works and should be preserved"}],
  "rewriteSample": "first paragraph rewritten without defaults, preserving intention"
}

Category definitions:
false_intimacy — performed closeness without earning it: "I want to be real with you", "I see you", "let's be honest", "I get it"
pseudo_depth — signals profundity without delivering it: "at its core", "fundamentally", "the truth is", "when you really think about it", "at the end of the day"
hedge_phrase — undercuts authority unnecessarily: "worth noting", "one thing to consider", "something to keep in mind", "it's important to note", "I'd argue"
enthusiasm — performed hype and stock excitement: "excited to announce", "thrilled to share", "game-changing", "blown away", "can't wait"
fragmentation — single-sentence paragraphs used only for manufactured tension, not genuine rhythm or content clarity
inflation — ordinary outcomes inflated into revolution: "transform", "revolutionize", "change everything", "paradigm shift", "unlock your potential"
pivot — the classic AI flip construction: "it's not X, it's Y", "not just X but Y", "less about X and more about Y"
checkin — closing questions that seek approval: "does that make sense?", "what do you think?", "sound good?"
motivational — generic encouragement: "sky's the limit", "you've got this", "anything is possible", "believe in yourself"
contrarian — contrarian posture used as a formulaic hook, not genuine position

Rules:
- "text" must be an exact substring of the input text
- Find 1-2 anchors: specific elements working well, that sound human and owned
- Rewrite only the first paragraph (or first 3 sentences), removing defaults, keeping the author's intention

Text to analyze:
${text}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }),
    });
    const data = await response.json();
    const raw = data.content?.[0]?.text || "{}";
    const match = raw.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("Could not parse response");
    return res.json(JSON.parse(match[0]));
  } catch {
    return res.status(500).json({ error: "Analysis failed. Try again." });
  }
}
