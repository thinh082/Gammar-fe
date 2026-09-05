"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { chatWithGemini } from "@/services/api/gemini";
import { textToSpeech } from "@/services/api/tts";
import { transcribeAudio } from "@/services/api/transcription";
import { getProfile } from "@/services/api/users";
import type { ProfileDetailResponse } from "@/shared/types/api";
import { showToast } from "@/shared/lib/toast-events";

type VoiceState = "idle" | "recording" | "processing";

type ConversationMessage = {
  id: string;
  role: "user" | "ai";
  text: string;
  audioUrl?: string;
};

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3.5 9.8 9.8 3.5 12l6.3 2.2L12 20.5l2.2-6.3 6.3-2.2-6.3-2.2L12 3.5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="8.25" y="3.75" width="7.5" height="11.5" rx="3.75" />
      <path d="M6.5 11.75a5.5 5.5 0 0 0 11 0M12 17.25v3.25M8.75 20.5h6.5" strokeLinecap="round" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M8.25 6.75v10.5L17.25 12 8.25 6.75Z" />
    </svg>
  );
}

function buildGreeting(profile: ProfileDetailResponse | null) {
  if (!profile) {
    return "Xin chào, mình là AI luyện nói tiếng Nhật của Gammar. Hãy đăng nhập để mình nói chuyện theo đúng nhân vật hồ sơ của bạn.";
  }

  return `Xin chào, mình là ${profile.character.name}. Hôm nay chúng ta sẽ luyện nói tiếng Nhật cùng nhau. Bạn có thể bấm bắt đầu và nói tự nhiên như đang hội thoại thật.`;
}

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function pickSupportedMimeType() {
  if (typeof MediaRecorder === "undefined") {
    return "";
  }

  const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
  return candidates.find((value) => MediaRecorder.isTypeSupported(value)) ?? "";
}

export function AiSpeakingPracticeView() {
  const { auth, isLoading: isAuthLoading } = useAuth();
  const [isMicSupported] = useState(() => {
    if (typeof window === "undefined") {
      return true;
    }

    return (
      typeof navigator !== "undefined" &&
      Boolean(navigator.mediaDevices?.getUserMedia) &&
      typeof MediaRecorder !== "undefined"
    );
  });

  return (
    <AiSpeakingPracticeSession
      key={auth?.userId ?? "guest"}
      auth={auth}
      isAuthLoading={isAuthLoading}
      isMicSupported={isMicSupported}
    />
  );
}

function AiSpeakingPracticeSession({
  auth,
  isAuthLoading,
  isMicSupported,
}: {
  auth: ReturnType<typeof useAuth>["auth"];
  isAuthLoading: boolean;
  isMicSupported: boolean;
}) {
  const [profile, setProfile] = useState<ProfileDetailResponse | null>(null);
  const [isProfileLoading, setIsProfileLoading] = useState(() => Boolean(auth?.userId));
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [lastTranscript, setLastTranscript] = useState("");
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const audioUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    if (!auth?.userId) {
      return;
    }

    let cancelled = false;

    void getProfile(auth.userId)
      .then((result) => {
        if (cancelled) {
          return;
        }

        setProfile(result);
        setMessages([{ id: createMessageId(), role: "ai", text: buildGreeting(result) }]);
      })
      .catch((error) => {
        if (!cancelled) {
          showToast("error", error instanceof Error ? error.message : "Không thể tải hồ sơ luyện nói.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsProfileLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [auth?.userId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  useEffect(() => {
    const audioUrls = audioUrlsRef.current;

    return () => {
      try {
        if (mediaRecorderRef.current?.state === "recording") {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // ignore cleanup stop errors
      }

      audioPlayerRef.current?.pause();
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      audioUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const stopPlayback = () => {
    audioPlayerRef.current?.pause();
    if (audioPlayerRef.current) {
      audioPlayerRef.current.currentTime = 0;
    }
    setActiveAudioId(null);
  };

  const playAudio = (messageId: string, audioUrl: string) => {
    stopPlayback();

    const audio = new Audio(audioUrl);
    audioPlayerRef.current = audio;
    setActiveAudioId(messageId);

    audio.onended = () => {
      setActiveAudioId(null);
    };

    audio.onerror = () => {
      setActiveAudioId(null);
      showToast("error", "Không thể phát giọng nói của AI.");
    };

    void audio.play().catch(() => {
      setActiveAudioId(null);
      showToast("warning", "Trình duyệt đã chặn tự động phát âm thanh. Bạn hãy bấm phát lại.");
    });
  };

  const processRecordedAudio = async (audioBlob: Blob) => {
    if (!auth?.userId || !profile) {
      setVoiceState("idle");
      return;
    }

    setVoiceState("processing");

    try {
      const transcription = await transcribeAudio(audioBlob);
      const transcript = transcription.text.trim();

      if (!transcript) {
        throw new Error("Không nhận diện được nội dung giọng nói. Bạn hãy thử nói rõ hơn một chút.");
      }

      setLastTranscript(transcript);
      setMessages((current) => [...current, { id: createMessageId(), role: "user", text: transcript }]);

      const aiReply = await chatWithGemini(
        transcript,
        profile.character.prompt,
        profile.fullName ?? auth.fullName ?? "",
        profile.gender ?? "",
      );

      const aiMessageId = createMessageId();
      setMessages((current) => [...current, { id: aiMessageId, role: "ai", text: aiReply }]);

      try {
        const speechBlob = await textToSpeech(aiReply);
        const audioUrl = URL.createObjectURL(speechBlob);
        audioUrlsRef.current.push(audioUrl);

        setMessages((current) =>
          current.map((message) => (message.id === aiMessageId ? { ...message, audioUrl } : message)),
        );

        playAudio(aiMessageId, audioUrl);
      } catch (error) {
        showToast("warning", error instanceof Error ? error.message : "AI đã trả lời text nhưng chưa phát được giọng nói.");
      }
    } catch (error) {
      showToast("error", error instanceof Error ? error.message : "Không thể xử lý giọng nói lúc này.");
    } finally {
      setVoiceState("idle");
    }
  };

  const startRecording = async () => {
    if (!profile || !auth?.userId) {
      showToast("warning", "Bạn cần đăng nhập và có hồ sơ nhân vật trước khi luyện nói.");
      return;
    }

    if (!isMicSupported) {
      showToast("error", "Trình duyệt hiện tại không hỗ trợ ghi âm.");
      return;
    }

    try {
      stopPlayback();

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });

      mediaStreamRef.current = stream;
      recordedChunksRef.current = [];

      const mimeType = pickSupportedMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: recorder.mimeType || "audio/webm" });
        mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
        mediaRecorderRef.current = null;

        if (blob.size === 0) {
          setVoiceState("idle");
          showToast("warning", "Không ghi nhận được âm thanh. Bạn hãy thử lại.");
          return;
        }

        void processRecordedAudio(blob);
      };

      recorder.start();
      setVoiceState("recording");
    } catch (error) {
      setVoiceState("idle");
      showToast("error", error instanceof Error ? error.message : "Không thể truy cập microphone.");
    }
  };

  const stopRecording = () => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state !== "recording") {
      return;
    }

    setVoiceState("processing");
    recorder.stop();
  };

  const handlePrimaryAction = () => {
    if (voiceState === "processing") {
      return;
    }

    if (voiceState === "recording") {
      stopRecording();
      return;
    }

    void startRecording();
  };

  const canPractice = Boolean(auth?.userId && profile);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f4fbf6_0%,#eef8ff_100%)]">
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="space-y-5">
            <div className="overflow-hidden rounded-[28px] border border-emerald-100 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-[12px] font-black uppercase tracking-[0.16em] text-emerald-800">
                <SparkIcon />
                Luyện tập với AI
              </div>
              <h1 className="mt-4 text-[30px] font-black tracking-[-0.04em] text-[#0f2d2d]">
                Luyện nói tiếng Nhật theo nhân vật hồ sơ của bạn
              </h1>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">
                Bấm một lần để bắt đầu nói, bấm lần nữa để kết thúc. AI sẽ nghe, phản hồi bằng text và phát giọng nói ngay sau đó.
              </p>

              <div className="mt-6 rounded-[22px] bg-[linear-gradient(135deg,#0f5450_0%,#14996c_100%)] p-5 text-white">
                <p className="text-[12px] font-black uppercase tracking-[0.16em] text-emerald-100">Nhân vật hiện tại</p>
                {isAuthLoading || isProfileLoading ? (
                  <div className="mt-3 space-y-3">
                    <div className="h-7 w-40 animate-pulse rounded-full bg-white/20" />
                    <div className="h-20 animate-pulse rounded-[18px] bg-white/10" />
                  </div>
                ) : profile ? (
                  <>
                    <h2 className="mt-3 text-[24px] font-black">{profile.character.name}</h2>
                    <p className="mt-2 text-[14px] leading-7 text-white/90">
                      {profile.character.description || "AI sẽ nói chuyện theo tính cách và prompt đang gắn với hồ sơ của bạn."}
                    </p>
                  </>
                ) : (
                  <div className="mt-4 rounded-[18px] bg-white/10 p-4">
                    <p className="text-[14px] leading-7 text-white/90">
                      Bạn chưa đăng nhập hoặc chưa tải được hồ sơ nhân vật. Hãy đăng nhập để AI nói chuyện đúng theo persona của bạn.
                    </p>
                    <Link href="/auth" className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-[13px] font-black text-[#0f5450]">
                      Đăng nhập ngay
                    </Link>
                  </div>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-emerald-100 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <p className="text-[12px] font-black uppercase tracking-[0.16em] text-slate-500">Cách dùng</p>
              <div className="mt-4 space-y-3 text-[14px] leading-7 text-slate-600">
                <p>1. Bấm nút micro để bắt đầu ghi âm.</p>
                <p>2. Nói câu tiếng Nhật bạn muốn luyện.</p>
                <p>3. Bấm lại lần nữa để kết thúc và chờ AI phản hồi.</p>
                <p>4. Bạn có thể phát lại giọng nói của AI trong lịch sử hội thoại.</p>
              </div>

              {lastTranscript ? (
                <div className="mt-5 rounded-[20px] border border-emerald-100 bg-emerald-50 p-4">
                  <p className="text-[12px] font-black uppercase tracking-[0.16em] text-emerald-700">Lần nói gần nhất</p>
                  <p className="mt-2 text-[14px] leading-7 text-emerald-950">{lastTranscript}</p>
                </div>
              ) : null}
            </div>
          </aside>

          <section className="overflow-hidden rounded-[30px] border border-white/70 bg-white shadow-[0_22px_50px_rgba(15,23,42,0.10)]">
            <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-black uppercase tracking-[0.16em] text-slate-500">Phòng luyện nói</p>
                  <h2 className="mt-2 text-[26px] font-black tracking-[-0.04em] text-[#112938]">Hội thoại trực tiếp với AI</h2>
                </div>
                <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-[13px] font-bold text-slate-700">
                  {voiceState === "idle" ? "Sẵn sàng" : voiceState === "recording" ? "Đang ghi âm" : "Đang xử lý"}
                </div>
              </div>
            </div>

            <div className="flex min-h-[720px] flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-6 sm:px-8">
                {!canPractice && !isAuthLoading && !isProfileLoading ? (
                  <div className="flex h-full min-h-[420px] items-center justify-center">
                    <div className="max-w-[520px] text-center">
                      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                        <MicIcon />
                      </div>
                      <h3 className="mt-6 text-[28px] font-black tracking-[-0.04em] text-[#112938]">Đăng nhập để bắt đầu luyện nói</h3>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">
                        Màn này sẽ dùng đúng profile_character hiện có trong hồ sơ của bạn để AI trò chuyện theo tính cách và cách xưng hô đã cấu hình.
                      </p>
                      <Link
                        href="/auth"
                        className="mt-6 inline-flex rounded-full bg-[#59d25d] px-5 py-3 text-[14px] font-black text-white shadow-[0_12px_26px_rgba(89,210,93,0.24)] transition hover:brightness-105"
                      >
                        Mở đăng nhập
                      </Link>
                    </div>
                  </div>
                ) : (
                  messages.map((message) => (
                    <article key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[86%] rounded-[24px] px-5 py-4 shadow-sm ${
                          message.role === "user" ? "bg-[#123b43] text-white" : "border border-emerald-100 bg-[#f6fff8] text-slate-900"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-[11px] font-black uppercase tracking-[0.14em] ${message.role === "user" ? "text-white/70" : "text-emerald-700"}`}>
                            {message.role === "user" ? "Bạn" : profile?.character.name ?? "AI"}
                          </span>
                          {message.audioUrl ? (
                            <button
                              type="button"
                              onClick={() => playAudio(message.id, message.audioUrl!)}
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black ${
                                activeAudioId === message.id ? "bg-emerald-600 text-white" : "bg-white text-emerald-700 ring-1 ring-emerald-200"
                              }`}
                            >
                              <PlayIcon />
                              {activeAudioId === message.id ? "Đang phát" : "Phát giọng nói"}
                            </button>
                          ) : null}
                        </div>
                        <p className="mt-2 text-[15px] leading-8">{message.text}</p>
                      </div>
                    </article>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="border-t border-slate-100 px-6 py-6 sm:px-8">
                <div className="flex flex-col items-center gap-4 text-center">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    disabled={!canPractice || voiceState === "processing"}
                    className={`relative flex h-24 w-24 items-center justify-center rounded-full text-white transition ${
                      voiceState === "recording"
                        ? "bg-[#ef4444] shadow-[0_0_0_14px_rgba(239,68,68,0.14)]"
                        : "bg-[linear-gradient(135deg,#16a34a_0%,#22c55e_100%)] shadow-[0_16px_36px_rgba(34,197,94,0.28)]"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    {voiceState === "recording" ? <StopIcon /> : <MicIcon />}
                    {voiceState === "recording" ? <span className="absolute inset-0 animate-ping rounded-full border border-[#ef4444]/50" /> : null}
                  </button>

                  <div>
                    <p className="text-[18px] font-black text-[#112938]">
                      {voiceState === "idle"
                        ? "Bấm để bắt đầu nói"
                        : voiceState === "recording"
                          ? "Bấm lần nữa để kết thúc"
                          : "AI đang nghe và phản hồi"}
                    </p>
                    <p className="mt-1 text-[14px] text-slate-500">
                      {voiceState === "idle"
                        ? "Micro sẽ được bật khi bạn bắt đầu buổi luyện nói."
                        : voiceState === "recording"
                          ? "Hãy nói tự nhiên như đang hội thoại với giáo viên."
                          : "Đang chuyển giọng nói thành text, gửi cho AI và tạo giọng đọc phản hồi."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
