import express from "express";
import axios from "axios";
import { load } from "cheerio";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/summarize", async (req, res) => {
  const { url } = req.body;
  console.log(`[INFO] Received summarization request for URL: ${url}`);

  try {
    // Step 1: Fetch HTML
    console.log(`[INFO] Fetching content from: ${url}`);
    const { data } = await axios.get(url);
    console.log(`[INFO] Content fetched successfully, length: ${data.length}`);

    // Step 2: Extract text
    console.log("[INFO] Extracting text from HTML...");
    const $ = load(data);
    const pageText = $("body").text().replace(/\s+/g, " ").trim();
    console.log(`[INFO] Extracted text length: ${pageText.length}`);

    if (!pageText || pageText.length < 50) {
      console.error("[ERROR] Page text too short or empty.");
      return res.status(400).json({ error: "Page content is empty or too short to summarize" });
    }

    // Step 3: Summarize with Gemini
    console.log("[INFO] Sending extracted text to Gemini API...");
    const model = genAI.getGenerativeModel({ model: "models/gemini-1.5-flash" });
    const prompt = `Summarize the following webpage content:\n\n${pageText}`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    console.log("[INFO] Summarization completed successfully.");
    res.json({ summary });

  } catch (error) {
    console.error("[ERROR] Summarization failed:", error.message);
    console.error(error.stack);

    // Optional: Send more detailed error in dev mode
    res.status(500).json({
      error: "Failed to summarize",
      details: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
});

app.listen(5000, () => console.log("[INFO] Server running on port 5000"));
