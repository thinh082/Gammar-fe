import { NextResponse } from "next/server";
import { getAiServerEnv } from "@/lib/server-env";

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
      // Try the next candidate
    }
  }

  throw new Error("Không thể giải mã phản hồi từ OpenAI/DeepSeek gateway.");
}

const CHATBOT_SYSTEM_PROMPT = `Bạn là Trợ lý AI của hệ thống học tiếng Nhật trực tuyến Gammar.
Nhiệm vụ của bạn là giải đáp các thắc mắc về tiếng Nhật (ngữ pháp, từ vựng, phát âm, văn hóa Nhật Bản) và hỗ trợ người dùng khám phá các chức năng của nền tảng Gammar một cách lịch sự, thân thiện, dễ thương và chính xác bằng tiếng Việt.

Thông tin về hệ thống Gammar để bạn giới thiệu cho người dùng:
1. **Luyện Tập Hội Thoại AI (AI Speaking)**: Người dùng có thể luyện nói và phản xạ tiếng Nhật tự do qua micro với các nhân vật AI giả lập. AI sẽ nhận diện giọng nói, phản hồi lại bằng giọng nói Nhật Bản, chấm điểm phát âm/ngữ pháp và dịch nghĩa/romaji cực kỳ tiện lợi.
2. **Quản Lý Khóa Học & Bài Học**: Hệ thống cung cấp các lộ trình học tập bài bản chia theo các cấp độ JLPT từ N5 (Sơ cấp nhập môn) lên N1 (Cao cấp). Trong mỗi khóa học đều có các bài học đa phương tiện (video bài giảng, tài liệu bài đọc, câu hỏi ôn tập nhanh).
3. **Kho Từ Vựng JLPT**: Nơi tra cứu từ vựng chi tiết theo từng cấp độ, xem cách viết Kanji (Hán tự), phiên âm Kana, định nghĩa tiếng Việt, kèm theo ví dụ minh họa song ngữ. Người dùng có thể lưu các từ khó vào kho yêu thích để ôn tập riêng.
4. **Hệ Thống Thi Thử JLPT (Mock Exam)**: Cung cấp các đề thi mô phỏng sát với đề thi thực tế để học viên tự kiểm tra tiến độ, xem kết quả chấm điểm tức thì.
5. **Thanh Toán Tiện Lợi**: Hệ thống tích hợp thanh toán học phí qua cổng VNPAY Sandbox giúp học viên mua các khóa học có trả phí nhanh chóng và bảo mật.

Quy tắc trả lời:
- Luôn phản hồi bằng tiếng Việt. Khi viết ví dụ hay từ vựng tiếng Nhật, hãy bổ sung thêm phiên âm cách đọc (Hiragana/Katakana/Romaji) và nghĩa tiếng Việt đi kèm.
- Giữ câu trả lời ngắn gọn, súc tích, dễ hiểu và tràn đầy năng lượng tích cực của một người trợ lý học tập.
- Nếu câu hỏi của người dùng không liên quan đến học tập tiếng Nhật hay nền tảng Gammar, hãy lịch sự từ chối và khéo léo hướng họ quay lại mục tiêu học tiếng Nhật cùng Gammar.`;

export async function POST(request: Request) {
  try {
    const { userMessage } = (await request.json()) as { userMessage?: string };

    if (!userMessage?.trim()) {
      return NextResponse.json({ error: "userMessage is required" }, { status: 400 });
    }

    const { chatApiKey, chatApiUrl, chatModel } = getAiServerEnv();
    const isGeminiNative = chatApiUrl.includes("generativelanguage.googleapis.com");

    let upstreamResponse: Response;

    if (isGeminiNative) {
      // Use native Google Gemini API (generateContent)
      // The endpoint URL in env should be like: https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
      // Or we append the key to the URL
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
              parts: [{ text: userMessage.trim() }],
            },
          ],
          systemInstruction: {
            parts: [{ text: CHATBOT_SYSTEM_PROMPT }],
          },
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000,
          },
        }),
      });
    } else {
      // Use standard OpenAI-compatible API
      upstreamResponse = await fetch(chatApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${chatApiKey}`,
        },
        body: JSON.stringify({
          model: chatModel,
          messages: [
            { role: "system", content: CHATBOT_SYSTEM_PROMPT },
            { role: "user", content: userMessage.trim() },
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
      text =
        typeof content === "string"
          ? content
          : content?.map((item) => item.text ?? "").join("").trim() ?? "";
    }

    return NextResponse.json({ text });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Chat request failed" },
      { status: 500 }
    );
  }
}
