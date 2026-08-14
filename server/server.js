const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// =====================================
// TEST ROUTE
// =====================================

app.get("/", (req, res) => {
  res.json({
    message: "Perplexity Clone Backend is running successfully!",
  });
});


// =====================================
// SEARCH API
// =====================================

app.post("/api/search", async (req, res) => {

  try {

    const { query } = req.body;

    if (!query || !query.trim()) {

      return res.status(400).json({
        error: "Please enter a search query.",
      });

    }

    console.log("\n==============================");
    console.log("USER QUERY:", query);
    console.log("==============================");


    // =====================================
    // GEMINI + GOOGLE SEARCH
    // =====================================

    const response = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: `
You are a web research assistant similar to Perplexity.

Answer the user's question using Google Search when appropriate.

IMPORTANT:
- Use current information when the question asks about recent or latest events.
- Search the web for current information.
- Clearly explain the answer.
- Do not invent facts.
- Prefer reliable and authoritative sources.
- Mention important dates when relevant.

Today's date is August 14, 2026.

User question:
${query}
      `,

      config: {

        tools: [
          {
            googleSearch: {},
          },
        ],

      },

    });


    // =====================================
    // GET ANSWER
    // =====================================

    const answer =
      response.text ||
      "Sorry, I could not generate an answer.";


    // =====================================
    // GET GROUNDING METADATA
    // =====================================

    const candidate =
      response.candidates?.[0];

    const groundingMetadata =
      candidate?.groundingMetadata;


    // =====================================
    // EXTRACT SOURCES
    // =====================================

    const sources = [];


    if (
      groundingMetadata &&
      groundingMetadata.groundingChunks
    ) {

      groundingMetadata.groundingChunks.forEach(
        (chunk) => {

          if (chunk.web) {

            const url =
              chunk.web.uri;

            const title =
              chunk.web.title ||
              "Web Source";


            if (url) {

              let domain = "";

              try {

                const urlObject =
                  new URL(url);

                domain =
                  urlObject.hostname
                    .replace("www.", "");

              } catch (error) {

                domain = "Web";

              }


              sources.push({

                title: title,

                domain: domain,

                url: url,

              });

            }

          }

        }
      );

    }


    // =====================================
    // REMOVE DUPLICATE SOURCES
    // =====================================

    const uniqueSources =
      sources.filter(
        (source, index, array) =>
          index ===
          array.findIndex(
            (item) =>
              item.url === source.url
          )
      );


    console.log(
      "SOURCES FOUND:",
      uniqueSources.length
    );


    // =====================================
    // SEND RESPONSE
    // =====================================

    res.json({

      answer: answer,

      sources: uniqueSources,

    });


  } catch (error) {

    console.error(
      "GEMINI ERROR:",
      error
    );


    res.status(500).json({

      error:
        "Unable to generate AI response.",

    });

  }

});


// =====================================
// START SERVER
// =====================================

const PORT = 5001;

app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );

});