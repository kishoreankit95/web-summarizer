import { useState } from "react";
import axios from "axios";
import "./Summarizer.css";

export default function Summarizer() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");
  const [url, setUrl] = useState("");

  const handleSummarize = async () => {
    if (!url.trim()) {
      alert("Please enter a URL to summarize");
      return;
    }

    setLoading(true);
    setSummary("");

    try {
      const { data } = await axios.post("http://localhost:5000/summarize", { url });
      setSummary(data.summary);
    } catch (error) {
      console.error("Error summarizing:", error);
      setSummary("⚠️ Failed to summarize website.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="summarizer-container">
      <h1 className="title">🌈 AI Summarizer</h1>

      <input
        type="text"
        placeholder="Enter a website URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="input-field"
      />

      <button onClick={handleSummarize} className="summarize-btn">
        Summarize
      </button>

      {loading && (
        <div className="loader">
          <span></span>
          <span></span>
          <span></span>
        </div>
      )}

      {summary && (
        <div className="summary-card fade-in">
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
