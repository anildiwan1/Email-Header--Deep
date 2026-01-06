
import { GoogleGenAI, Type } from "@google/genai";
import { EmailHeaderAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    basicInfo: {
      type: Type.OBJECT,
      properties: {
        subject: { type: Type.STRING },
        from: { type: Type.STRING },
        to: { type: Type.STRING },
        date: { type: Type.STRING },
        messageId: { type: Type.STRING },
        replyTo: { type: Type.STRING },
        returnPath: { type: Type.STRING },
        envelopeSender: { type: Type.STRING },
        actualSender: { type: Type.STRING },
      },
      required: ["subject", "from", "to"]
    },
    authentication: {
      type: Type.OBJECT,
      properties: {
        spf: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            domain: { type: Type.STRING },
            reason: { type: Type.STRING }
          }
        },
        dkim: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            domain: { type: Type.STRING },
            reason: { type: Type.STRING }
          }
        },
        dmarc: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            domain: { type: Type.STRING },
            reason: { type: Type.STRING }
          }
        }
      }
    },
    security: {
      type: Type.OBJECT,
      properties: {
        scl: { type: Type.NUMBER },
        sfv: { type: Type.STRING },
        ipv: { type: Type.STRING },
        connectingIp: { type: Type.STRING },
        helo: { type: Type.STRING },
        country: { type: Type.STRING },
        region: { type: Type.STRING }
      }
    },
    hops: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hop: { type: Type.NUMBER },
          from: { type: Type.STRING },
          by: { type: Type.STRING },
          with: { type: Type.STRING },
          time: { type: Type.STRING },
          delay: { type: Type.STRING }
        }
      }
    },
    socRecommendation: {
      type: Type.OBJECT,
      properties: {
        verdict: { type: Type.STRING },
        summary: { type: Type.STRING },
        reasoning: { type: Type.ARRAY, items: { type: Type.STRING } },
        actions: { type: Type.ARRAY, items: { type: Type.STRING } }
      }
    },
    rawUnknownFields: {
      type: Type.OBJECT,
      properties: {
        "DIR": { type: Type.STRING }
      }
    }
  },
  required: ["basicInfo", "authentication", "security", "socRecommendation"]
};

export async function analyzeEmailHeader(rawHeader: string): Promise<EmailHeaderAnalysis> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform a deep security analysis of the following raw email header. 
      Extract all standard fields and analyze authentication protocols (SPF, DKIM, DMARC). 
      Identify anomalies like spoofing attempts where the Return-Path or Envelope Sender differs suspiciously from the From address.
      Calculate email hops and delays.
      Provide a SOC recommendation based on findings.
      The result must be a strictly valid JSON.
      
      Raw Header:
      ${rawHeader}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA as any,
      },
    });

    if (!response.text) {
      throw new Error("No response text from Gemini");
    }

    return JSON.parse(response.text) as EmailHeaderAnalysis;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
}
