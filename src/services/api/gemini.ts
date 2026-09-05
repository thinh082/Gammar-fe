type GeminiRouteResponse = {
  text?: string;
  error?: string;
};

export async function chatWithGemini(
  userMessage: string,
  characterPrompt?: string,
  fullName = "",
  gender = "",
): Promise<string> {
  const res = await fetch("/api/ai/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userMessage,
      characterPrompt,
      fullName,
      gender,
    }),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "Gemini request failed");
    throw new Error(msg);
  }

  const data: GeminiRouteResponse = await res.json();
  return data.text ?? "";
}
