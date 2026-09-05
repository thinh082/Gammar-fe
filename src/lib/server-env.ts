import "server-only";

function readOptional(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

function readRequired(name: string, fallback?: string) {
  const value = readOptional(name) ?? fallback;
  if (!value) {
    throw new Error(`Missing required server env var: ${name}`);
  }

  return value;
}

export function getAiServerEnv() {
  const sharedAudioApiKey = readOptional("AI_AUDIO_API_KEY");

  return {
    chatApiUrl: readOptional("AI_CHAT_API_URL") ?? "http://127.0.0.1:20128/v1/chat/completions",
    chatApiKey: readRequired("AI_CHAT_API_KEY", sharedAudioApiKey),
    chatModel: readOptional("AI_CHAT_MODEL") ?? "oc/deepseek-v4-flash-free",
    ttsApiUrl: readOptional("TTS_API_URL") ?? "http://localhost:20128/v1/audio/speech",
    ttsApiKey: readRequired("TTS_API_KEY", sharedAudioApiKey),
    ttsModel: readOptional("TTS_MODEL") ?? "edge-tts/vi-VN-HoaiMyNeural",
    transcriptionApiUrl: readOptional("TRANSCRIPTION_API_URL") ?? "http://localhost:20128/v1/audio/transcriptions",
    transcriptionApiKey: readRequired("TRANSCRIPTION_API_KEY", sharedAudioApiKey),
    transcriptionModel: readOptional("TRANSCRIPTION_MODEL") ?? "dg/nova-3",
    transcriptionLanguage: readOptional("TRANSCRIPTION_LANGUAGE") ?? "ja",
  };
}

export function getCloudinaryServerEnv() {
  return {
    cloudName: readRequired("CLOUDINARY_CLOUD_NAME"),
    apiKey: readRequired("CLOUDINARY_API_KEY"),
    apiSecret: readRequired("CLOUDINARY_API_SECRET"),
    profileFolder: readOptional("CLOUDINARY_PROFILE_FOLDER") ?? "gammar/profile-avatars",
  };
}
