import { NextResponse } from "next/server";
import { getAiServerEnv } from "@/lib/server-env";

type GeminiRequestBody = {
  userMessage?: string;
  characterPrompt?: string;
  fullName?: string;
  gender?: string;
};

type ChatCompletionResponse = {
  choices?: {
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
    };
  }[];
};

function parseChatCompletionResponse(raw: string): ChatCompletionResponse {
  const trimmed = raw.trim();
  const candidates: string[] = [];

  const firstBraceIndex = trimmed.indexOf("{");
  const lastBraceIndex = trimmed.lastIndexOf("}");
  if (firstBraceIndex >= 0 && lastBraceIndex > firstBraceIndex) {
    candidates.push(trimmed.slice(firstBraceIndex, lastBraceIndex + 1));
  }

  for (const line of trimmed.split(/\r?\n/)) {
    const normalized = line.trim();
    if (!normalized.startsWith("data:")) {
      continue;
    }

    const payload = normalized.slice(5).trim();
    if (!payload || payload === "[DONE]") {
      continue;
    }

    candidates.push(payload);
  }

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate) as ChatCompletionResponse;
    } catch {
      // Try the next candidate until we find a valid JSON payload.
    }
  }

  throw new Error("Khong doc duoc du lieu tra ve tu chat gateway.");
}

function buildInstruction(characterPrompt: string | undefined, fullName: string, gender: string) {
  const parts: string[] = [];

  const nameInfo = fullName ? "Ten: " + fullName : "";
  const genderInfo = gender ? "Gioi tinh: " + gender : "";
  const userInfo = [nameInfo, genderInfo].filter(Boolean).join(" | ");
  if (userInfo) {
    parts.push("Ban dang tro chuyen voi nguoi dung: " + userInfo + ".");
  }

  parts.push("Ban la giao vien tieng Nhat chuyen mon giang day.");
  if (characterPrompt) {
    parts.push(characterPrompt);
  }
  parts.push("NHIEM VU:");
  parts.push("- Danh gia ngu phap cua doan van nguoi dung gui.");
  parts.push("- Neu co loi thi sua va giai thich.");
  parts.push("- Neu khong co loi thi xac nhan va khuyen khich.");
  parts.push("QUY TAC DAU RA:");
  parts.push("- Chi tra loi bang text thuan, khong code, khong markdown, khong ky tu dac biet.");
  parts.push("- Text se duoc dua vao API tao voice, nen can tu nhien, de doc.");
  parts.push("- Luon tra loi va giai thich bang tieng Viet, ke ca khi nguoi dung nhap tieng Nhat.");
  parts.push("- Neu can nhac lai cau tieng Nhat cua nguoi dung, chi dung no lam vi du, con phan giai thich van phai bang tieng Viet.");

  return parts.join("\n");
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as GeminiRequestBody;
    const userMessage = body.userMessage?.trim();

    if (!userMessage) {
      return NextResponse.json({ error: "userMessage is required" }, { status: 400 });
    }

    const { chatApiKey, chatApiUrl, chatModel } = getAiServerEnv();
    const instruction = buildInstruction(
      body.characterPrompt,
      body.fullName?.trim() ?? "",
      body.gender?.trim() ?? "",
    );

    const isGeminiNative = chatApiUrl.includes("generativelanguage.googleapis.com");
    let upstreamResponse: Response;

    if (isGeminiNative) {
      const separator = chatApiUrl.includes("?") ? "&" : "?";
      const finalUrl = `${chatApiUrl}${separator}key=${chatApiKey}`;

      upstreamResponse = await fetch(finalUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: userMessage }],
            },
          ],
          systemInstruction: {
            parts: [{ text: instruction }],
          },
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000,
          },
        }),
      });
    } else {
      upstreamResponse = await fetch(chatApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${chatApiKey}`,
        },
        body: JSON.stringify({
          model: chatModel,
          messages: [
            { role: "system", content: instruction },
            { role: "user", content: userMessage },
          ],
        }),
      });
    }

    if (!upstreamResponse.ok) {
      const message = await upstreamResponse.text().catch(() => "Chat request failed");
      return new Response(message, {
        status: upstreamResponse.status,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }

    let text = "";
    if (isGeminiNative) {
      const data = await upstreamResponse.json();
      text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else {
      const rawResponse = await upstreamResponse.text();
      const data = parseChatCompletionResponse(rawResponse);
      const content = data.choices?.[0]?.message?.content;
      text = typeof content === "string"
        ? content
        : content?.map((item) => item.text ?? "").join("").trim() ?? "";
    }

    return NextResponse.json({ text });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Chat request failed" },
      { status: 500 },
    );
  }
}
