export async function textToSpeech(text: string): Promise<Blob> {
  const res = await fetch("/api/ai/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  const contentType = res.headers.get("content-type") ?? "";

  if (!res.ok) {
    const msg = contentType.includes("json")
      ? (await res.json()).error ?? res.statusText
      : await res.text();
    throw new Error(msg);
  }

  if (contentType.includes("json")) {
    const json = await res.json();
    throw new Error(`TTS tráº£ vá» JSON thay vÃ¬ audio: ${JSON.stringify(json).slice(0, 200)}`);
  }

  return res.blob();
}
