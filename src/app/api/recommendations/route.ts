import { NextResponse } from "next/server";
import { buildRecommendations } from "@/lib/recommendation";
import type { RecommendationResult, SurveyAnswers } from "@/lib/types";

type LlmCopy = {
  jobId: string;
  reason: string;
  nextStep: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as { answers?: SurveyAnswers };

  if (!body.answers || Object.keys(body.answers).length === 0) {
    return NextResponse.json({ error: "설문 응답이 필요합니다." }, { status: 400 });
  }

  const baseResult = buildRecommendations(body.answers);
  const llmCopy = await createLlmCopy(baseResult);
  const result = buildRecommendations(body.answers, llmCopy);

  return NextResponse.json(result);
}

async function createLlmCopy(result: RecommendationResult): Promise<LlmCopy[]> {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;

  if (!apiKey || !model) {
    return [];
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "You write concise Korean career guidance for students. Return only valid JSON with an items array."
          },
          {
            role: "user",
            content: JSON.stringify({
              instruction:
                "For each recommended job, write one friendly reason and one practical next step. Keep each field under 80 Korean characters.",
              profileTags: result.profileTags,
              jobs: result.recommendations.map((recommendation) => ({
                jobId: recommendation.job.id,
                title: recommendation.job.title,
                matchedTags: recommendation.matchedTags,
                skills: recommendation.job.skills
              }))
            })
          }
        ]
      })
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = payload.choices?.[0]?.message?.content;
    if (!content) {
      return [];
    }

    const parsed = JSON.parse(content) as { items?: LlmCopy[] };
    return Array.isArray(parsed.items) ? parsed.items : [];
  } catch {
    return [];
  }
}
