import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const HF_API_KEY = process.env.HF_API_KEY;

const test = async () => {
  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/gpt2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: "Hello from Subham!" }),
      }
    );

    const text = await response.text(); // get raw response first
    console.log("🔍 Raw response:", text);

    let data;
    try {
      data = JSON.parse(text);
      console.log("✅ Parsed JSON:", data);
    } catch {
      console.error("⚠️ Response was not valid JSON.");
    }
  } catch (err) {
    console.error("❌ Error calling Hugging Face:", err);
  }
};

test();
