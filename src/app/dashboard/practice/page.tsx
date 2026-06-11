"use client";

import { useState } from "react";

const suggestions = [
  "こんにちは、私は...",
  "すみません、これは何ですか？",
  "お願いします",
  "ありがとうございました",
];

export default function PracticePage() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Xin chào! Hãy thử nói một câu tiếng Nhật. Tôi sẽ giúp bạn sửa lỗi và phản hồi lại." },
  ]);
  const [recording, setRecording] = useState(false);

  const toggleRecording = () => {
    setRecording((r) => !r);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black tracking-tight text-slate-950 sm:text-2xl">Luyện nói AI</h1>
        <p className="mt-0.5 text-xs text-slate-500">Thực hành hội thoại tiếng Nhật với trợ lý AI.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="flex min-h-[calc(100vh-16rem)] flex-col rounded-xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-lime-500 text-xs font-black text-white shadow-sm">
                AI
              </div>
              <div>
                <p className="text-xs font-bold text-slate-950">Trợ lý tiếng Nhật</p>
                <p className="text-[10px] text-slate-500">Đang sẵn sàng</p>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-xs leading-5 ${
                    msg.role === "user"
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleRecording}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                  recording
                    ? "bg-red-500 shadow-lg shadow-red-500/30 animate-pulse"
                    : "bg-gradient-to-r from-emerald-600 to-lime-500 shadow-sm hover:scale-105 hover:shadow-md"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
                  {recording
                    ? <rect x="6" y="6" width="12" height="12" rx="2" />
                    : <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                  }
                </svg>
              </button>
              <div className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-400">
                {recording ? "Đang ghi âm..." : "Nhấn nút để bắt đầu nói"}
              </div>
            </div>

            <div className="mt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Gợi ý nói thử</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setMessages((prev) => [...prev, { role: "user", text: s }])}
                    className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Hướng dẫn</p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-1.5">1. Nhấn nút mic để bắt đầu ghi âm</li>
              <li className="flex items-start gap-1.5">2. Nói câu tiếng Nhật bạn muốn luyện</li>
              <li className="flex items-start gap-1.5">3. AI sẽ phản hồi và sửa lỗi nếu cần</li>
              <li className="flex items-start gap-1.5">4. Nghe lại audio và cải thiện</li>
            </ul>
          </div>
          <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">Hôm nay</p>
            <p className="mt-1 text-xl font-black text-slate-950">0</p>
            <p className="text-xs text-slate-500">lượt luyện nói</p>
          </div>
        </div>
      </div>
    </div>
  );
}
