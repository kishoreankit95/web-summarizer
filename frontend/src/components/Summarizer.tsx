import React from 'react';
import { useState } from 'react';
import axios from 'axios';

const Summarizer = () => {
    const [url, setUrl] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSummarize = async () => {
        setLoading(true);
        try {
        const { data } = await axios.post("http://localhost:5000/summarize", { url });
        setSummary(data.summary);
        } catch {
        setSummary("Failed to summarize website.");
        }
        setLoading(false);
    };


    return (
        <div style={{ padding: "20px" }}>
            <h2>Summarize Any Website</h2>
            <input
                type="text"
                value={url}
                placeholder="Enter website URL"
                onChange={(e) => setUrl(e.target.value)}
                style={{ width: "300px" }}
            />
            <button onClick={handleSummarize}>Summarize</button>
            {loading && <p>Summarizing...</p>}
            {summary && (
                <div style={{ marginTop: "20px" }}>
                <h3>Summary:</h3>
                <p>{summary}</p>
                </div>
            )}
        </div>
    )
}

export default Summarizer