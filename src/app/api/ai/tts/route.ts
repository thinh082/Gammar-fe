import { NextResponse } from "next/server";
import { getAiServerEnv } from "@/lib/server-env";

type TtsRequestBody = {
  text?: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json() as TtsRequestBody;
    const text = body.text?.trim();

    if (!text) {
      return NextResponse.json({ error: "text is required" }, { status: 400 });
    }

    const { ttsApiKey, ttsApiUrl, ttsModel } = getAiServerEnv();
    const upstreamResponse = await fetch(ttsApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ttsApiKey}`,
      },
      body: JSON.stringify({
        model: ttsModel,
        input: text,
      }),
    });

    const bodyBuffer = await upstreamResponse.arrayBuffer();
    const contentType = upstreamResponse.headers.get("content-type") ?? "application/octet-stream";

    return new Response(bodyBuffer, {
      status: upstreamResponse.status,
      headers: {
        "Content-Type": contentType,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "TTS request failed" },
      { status: 500 },
    );
  }
}
