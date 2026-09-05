export type TranscriptionResult = {
  text: string;
};

export async function transcribeAudio(audioBlob: Blob): Promise<TranscriptionResult> {
  const formData = new FormData();
  formData.append("file", audioBlob, "audio.webm");
  formData.append("language", "ja");

  const response = await fetch("/api/ai/transcription", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "Transcription failed");
    throw new Error(message);
  }

  return response.json();
}
