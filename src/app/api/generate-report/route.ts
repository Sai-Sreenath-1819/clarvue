import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

interface ReportPayload {
  title: string;
  tagline: string;
  description: string;
  harshTruths: string[];
  realOpportunities: string[];
  gtm: {
    channel: string;
    messaging: string;
    pricing: string;
    beachhead: string;
  };
  firstMove: string;
  clarityScore: number;
  verdict: string;
  scoreBreakdown: {
    market: number;
    execution: number;
    timing: number;
    differentiation: number;
  };
  whatToReadNext: string[];
}

// Helper to slugify the title
function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

interface GeneratorInputs {
  idea: string;
  industry: string;
  stage: string;
  targetCustomer: string;
  revenueModel: string;
  competitor: string;
  unfairAdvantage: string;
  whyYou: string;
}

// Gemini generation helper
async function generateWithGemini(
  apiKey: string,
  modelName: string,
  inputs: GeneratorInputs
): Promise<ReportPayload> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
    },
  });

  const prompt = `You are a sophisticated, sharp, brutally honest yet hopeful startup idea validator. Your job is to analyze a startup idea and provide a structured Clarity Report.
Tone guideline: Think of the smartest VC in the room giving real talk. Do not use generic corporate hype, do not be overly discouraging, but be highly specific and point out structural flaws, execution hazards, and market challenges, while providing a viable, promising path forward.

Analyze this startup idea context:
- What is being built: ${inputs.idea}
- Industry: ${inputs.industry}
- Stage: ${inputs.stage}
- Target Customer: ${inputs.targetCustomer}
- Revenue Model: ${inputs.revenueModel}
- Main Competitor: ${inputs.competitor}
- Unfair Advantage: ${inputs.unfairAdvantage}
- Why this founder is the right person: ${inputs.whyYou}

Return a JSON object matching this schema exactly:
{
  "title": "A short, sharp, AI-generated name for this project (2-4 words)",
  "tagline": "A punchy, AI-generated one-liner that captures the core thesis",
  "description": "A sophisticated 2-3 paragraph overview describing what it is, who it is for, and the core value proposition",
  "harshTruths": [
    "4-5 brutal, specific problems covering market size, competition, defensibility, timing, and founder-market fit"
  ],
  "realOpportunities": [
    "4-5 structural advantages, tailwinds, pain point clarity, or execution shortcuts"
  ],
  "gtm": {
    "channel": "The single most recommended customer acquisition channel",
    "messaging": "A recommended pricing or messaging hook (quote style)",
    "pricing": "A suggested pricing model and entry price point",
    "beachhead": "The exact narrow beachhead market/demographic to target first"
  },
  "firstMove": "A single specific action representing the smallest test to validate or kill this idea in the next 7 days",
  "clarityScore": 7, // A score out of 10 (integer 1-10)
  "verdict": "A punchy one-sentence final executive verdict",
  "scoreBreakdown": {
    "market": 7, // 1-10 integer
    "execution": 6, // 1-10 integer
    "timing": 8, // 1-10 integer
    "differentiation": 5 // 1-10 integer
  },
  "whatToReadNext": [
    "2-3 specific books, frameworks, or articles relevant to this specific idea"
  ]
}`;

  const result = await model.generateContent(prompt);
  
  let responseText = "";
  try {
    const candidate = result.response.candidates?.[0];
    if (candidate?.content?.parts) {
      responseText = candidate.content.parts
        .filter((part) => {
          const p = part as { thought?: boolean; text?: string };
          return !p.thought;
        })
        .map((part) => {
          const p = part as { thought?: boolean; text?: string };
          return p.text || "";
        })
        .join("");
    }
  } catch (e) {
    console.error("Failed to extract clean text from candidates, falling back to response.text()", e);
  }

  if (!responseText) {
    responseText = result.response.text();
  }

  return JSON.parse(responseText.trim());
}

// Anthropic generation helper
async function generateWithAnthropic(
  apiKey: string,
  modelName: string,
  inputs: GeneratorInputs
): Promise<ReportPayload> {
  const anthropic = new Anthropic({ apiKey });
  
  const systemPrompt = `You are a sophisticated, sharp, brutally honest yet hopeful startup idea validator. Your job is to analyze a startup idea and provide a structured Clarity Report.
Tone guideline: Think of the smartest VC in the room giving real talk. Do not use generic corporate hype, do not be overly discouraging, but be highly specific and point out structural flaws, execution hazards, and market challenges, while providing a viable, promising path forward.`;

  const userPrompt = `Analyze the following startup idea context:
- What is being built: ${inputs.idea}
- Industry: ${inputs.industry}
- Stage: ${inputs.stage}
- Target Customer: ${inputs.targetCustomer}
- Revenue Model: ${inputs.revenueModel}
- Main Competitor: ${inputs.competitor}
- Unfair Advantage: ${inputs.unfairAdvantage}
- Why this founder is the right person: ${inputs.whyYou}

You must return ONLY a JSON object matching this schema. Under no circumstances include any conversational wrapper, introduction, explanation, or markdown formatting (do NOT wrap in \`\`\`json blocks). Only return the raw JSON object.

Schema:
{
  "title": "A short, sharp, AI-generated name for this project (2-4 words)",
  "tagline": "A punchy, AI-generated one-liner that captures the core thesis",
  "description": "A sophisticated 2-3 paragraph overview describing what it is, who it is for, and the core value proposition",
  "harshTruths": [
    "4-5 brutal, specific problems covering market size, competition, defensibility, timing, and founder-market fit"
  ],
  "realOpportunities": [
    "4-5 structural advantages, tailwinds, pain point clarity, or execution shortcuts"
  ],
  "gtm": {
    "channel": "The single most recommended customer acquisition channel",
    "messaging": "A recommended pricing or messaging hook (quote style)",
    "pricing": "A suggested pricing model and entry price point",
    "beachhead": "The exact narrow beachhead market/demographic to target first"
  },
  "firstMove": "A single specific action representing the smallest test to validate or kill this idea in the next 7 days",
  "clarityScore": 7, // A score out of 10 (integer 1-10)
  "verdict": "A punchy one-sentence final executive verdict",
  "scoreBreakdown": {
    "market": 7, // 1-10 integer
    "execution": 6, // 1-10 integer
    "timing": 8, // 1-10 integer
    "differentiation": 5 // 1-10 integer
  },
  "whatToReadNext": [
    "2-3 specific books, frameworks, or articles relevant to this specific idea"
  ]
}`;

  const response = await anthropic.messages.create({
    model: modelName,
    max_tokens: 3000,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const contentBlock = response.content[0];
  if (contentBlock && contentBlock.type === "text") {
    const text = contentBlock.text.trim();
    
    // Extract JSON from markdown blocks if present
    let jsonString = text;
    if (text.startsWith("```")) {
      const lines = text.split("\n");
      const startLine = lines.findIndex(l => l.startsWith("```"));
      const endLine = lines.findLastIndex(l => l.startsWith("```"));
      if (startLine !== -1 && endLine !== -1 && startLine !== endLine) {
        jsonString = lines.slice(startLine + 1, endLine).join("\n");
      }
    }
    
    return JSON.parse(jsonString.trim());
  } else {
    throw new Error("No text response from Anthropic");
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      idea,
      industry,
      stage,
      targetCustomer,
      revenueModel,
      competitor,
      unfairAdvantage,
      whyYou,
      email,
      aiSettings,
    } = body;

    // Basic validation
    if (!idea || !industry || !stage || !targetCustomer || !revenueModel) {
      return NextResponse.json(
        { error: "Missing required fields in request body" },
        { status: 400 }
      );
    }

    const inputs = {
      idea,
      industry,
      stage,
      targetCustomer,
      revenueModel,
      competitor: competitor || "Unknown",
      unfairAdvantage: unfairAdvantage || "None stated",
      whyYou: whyYou || "Not specified",
      email: email || null,
    };

    // Extract settings with defaults
    const provider = aiSettings?.provider || "google";
    const model = aiSettings?.model || "gemma-4-31b-it";
    const customApiKey = aiSettings?.customApiKey || "";

    let reportData: ReportPayload | null = null;

    if (provider === "google") {
      const apiKey = customApiKey || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return NextResponse.json(
          { error: "API_KEY_MISSING", message: "Google Gemini API key is missing. Please configure a valid key." },
          { status: 400 }
        );
      }
      try {
        console.log(`Generating report via Google Gemini (${model})...`);
        reportData = await generateWithGemini(apiKey, model, inputs);
      } catch (err: unknown) {
        console.error("Gemini generation failed:", err);
        const errorObject = err as { message?: string; status?: number };
        const errText = errorObject.message || "";
        const isKeyInvalid = errText.includes("API key not valid") || errText.includes("API_KEY_INVALID") || errorObject.status === 400 || errorObject.status === 403;
        return NextResponse.json(
          { 
            error: isKeyInvalid ? "API_KEY_INVALID" : "GENERATION_FAILED", 
            message: isKeyInvalid 
              ? "The Google Gemini API key is invalid. Please double check the key in settings."
              : `AI generation failed: ${errText}`
          },
          { status: 400 }
        );
      }
    } else if (provider === "anthropic") {
      const apiKey = customApiKey || process.env.ANTHROPIC_API_KEY;
      if (!apiKey) {
        return NextResponse.json(
          { error: "API_KEY_MISSING", message: "Anthropic Claude API key is missing. Please configure a valid key." },
          { status: 400 }
        );
      }
      try {
        console.log(`Generating report via Anthropic Claude (${model})...`);
        reportData = await generateWithAnthropic(apiKey, model, inputs);
      } catch (err: unknown) {
        console.error("Anthropic generation failed:", err);
        const errorObject = err as { message?: string; status?: number };
        const errText = errorObject.message || "";
        const isKeyInvalid = errText.includes("api key") || errText.includes("unauthorized") || errorObject.status === 401;
        return NextResponse.json(
          { 
            // Anthropic error payload
            error: isKeyInvalid ? "API_KEY_INVALID" : "GENERATION_FAILED", 
            message: isKeyInvalid 
              ? "The Anthropic Claude API key is invalid. Please double check the key in settings."
              : `AI generation failed: ${errText}`
          },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json(
        { error: "INVALID_PROVIDER", message: "Only Google Gemini and Anthropic Claude models are supported." },
        { status: 400 }
      );
    }

    // Safety checks for reportData integrity
    if (!reportData || typeof reportData.clarityScore !== "number") {
      return NextResponse.json(
        { error: "GENERATION_FAILED", message: "The AI did not return a valid clarity score. Please retry." },
        { status: 500 }
      );
    }

    // Generate unique slug
    const cleanTitle = reportData.title || "Untitled Project";
    const baseSlug = slugify(cleanTitle) || "startup-idea";
    const uniqueHash = Math.random().toString(36).substring(2, 7);
    const slug = `${baseSlug}-${uniqueHash}`;

    // Store in Prisma database
    const savedReport = await prisma.report.create({
      data: {
        slug,
        idea,
        industry,
        stage,
        targetCustomer,
        revenueModel,
        competitor: inputs.competitor,
        unfairAdvantage: inputs.unfairAdvantage,
        whyYou: inputs.whyYou,
        title: reportData.title,
        tagline: reportData.tagline,
        description: reportData.description,
        harshTruths: JSON.stringify(reportData.harshTruths),
        realOpportunities: JSON.stringify(reportData.realOpportunities),
        gtmChannel: reportData.gtm?.channel || "Direct outreach",
        gtmMessaging: reportData.gtm?.messaging || "N/A",
        gtmPricing: reportData.gtm?.pricing || "N/A",
        gtmBeachhead: reportData.gtm?.beachhead || "N/A",
        firstMove: reportData.firstMove,
        clarityScore: reportData.clarityScore,
        verdict: reportData.verdict,
        scoreMarket: reportData.scoreBreakdown?.market || 5,
        scoreExecution: reportData.scoreBreakdown?.execution || 5,
        scoreTiming: reportData.scoreBreakdown?.timing || 5,
        scoreDifferentiation: reportData.scoreBreakdown?.differentiation || 5,
        whatToReadNext: JSON.stringify(reportData.whatToReadNext),
        email,
      },
    });

    return NextResponse.json(savedReport);
  } catch (error: unknown) {
    console.error("API Router Error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Internal Server Error", details: errorMessage },
      { status: 500 }
    );
  }
}
