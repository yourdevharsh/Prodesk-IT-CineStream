import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const AiSearch = ({ onAiRecommendation }) => {
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAiSearch = async (e) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    try {
      const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

      const prompt = `Suggest ONE movie based on this mood: "${mood}". Return ONLY the exact movie title as a plaintext string, with no quotes, no extra formatting, and no conversational text.`;

      const result = await model.generateContent(prompt);
      const movieTitle = result.response.text().trim();

      onAiRecommendation(movieTitle);
      setMood("");
    } catch (error) {
      console.error("AI Suggestion failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="ai-search-form" onSubmit={handleAiSearch}>
      <input
        type="text"
        placeholder="Mood Matcher: e.g., 'I want a sci-fi that makes me think'"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !mood.trim()}>
        {loading ? "Analyzing..." : "AI Match"}
      </button>
    </form>
  );
};

export default AiSearch;
