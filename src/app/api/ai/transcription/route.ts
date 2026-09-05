import { NextResponse } from "next/server";
import { getAiServerEnv } from "@/lib/server-env";

export async function POST(request: Request) {
  try {
    const incomingFormData = await request.formData();
    const audioFile = incomingFormData.get("file");

    if (!(audioFile instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    const { transcriptionApiKey, transcriptionApiUrl, transcriptionLanguage, transcriptionModel } = getAiServerEnv();
    const upstreamFormData = new FormData();
    upstreamFormData.append("file", audioFile, audioFile.name || "audio.webm");
    upstreamFormData.append("model", transcriptionModel);

    const requestedLanguage = incomingFormData.get("language");
    upstreamFormData.append(
      "language",
      typeof requestedLanguage === "string" && requestedLanguage.trim()
        ? requestedLanguage.trim()
        : transcriptionLanguage,
    );

    const upstreamResponse = await fetch(transcriptionApiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${transcriptionApiKey}`,
      },
      body: upstreamFormData,
    });

    const responseText = await upstreamResponse.text();

    return new Response(responseText, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type": upstreamResponse.headers.get("content-type") ?? "application/json; charset=utf-8",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Transcription request failed" },
      { status: 500 },
    );
  }
}
