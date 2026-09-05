"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CHATBOT_SEND_EVENT } from "@/shared/lib/chatbot-events";

export function FloatingChatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Xin chào! Tôi là trợ lý AI Gammar. Bạn cần hỗ trợ gì?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);
    try {
      const res = await fetch("/api/ai/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userMessage: text }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { role: "ai", text: data.text }]);
      } else {
        const errText = await res.text().catch(() => "Chat request failed");
        setMessages((prev) => [
          ...prev,
          { role: "ai", text: `Rất tiếc, tôi gặp sự cố khi trả lời: ${errText || "Lỗi máy chủ."}` },
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Lỗi kết nối. Vui lòng kiểm tra lại cấu hình API trong file .env.local." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendRef = useRef(send);
  useEffect(() => {
    sendRef.current = send;
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const text = (e as CustomEvent).detail;
      setOpen(true);
      sendRef.current(text);
    };
    window.addEventListener(CHATBOT_SEND_EVENT, handler);
    return () => window.removeEventListener(CHATBOT_SEND_EVENT, handler);
  }, []);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  if (
    pathname.startsWith("/quan-ly") ||
    pathname.startsWith("/thi-thu/phong-thi") ||
    pathname.startsWith("/luyen-tap-ai")
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-28 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-96 w-80 flex-col rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-lime-500 text-[10px] font-black text-white">
              AI
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Trợ lý Gammar</p>
              <p className="text-[10px] text-slate-500">Sẵn sàng hỗ trợ</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="ml-auto flex h-6 w-6 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              ✕
            </button>
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-5 ${
                    msg.role === "user"
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-xl px-3 py-2 text-xs leading-5 bg-slate-100 text-slate-400 italic flex items-center gap-1.5">
                  <span className="flex items-center gap-0.5">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '0ms' }} />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '150ms' }} />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: '300ms' }} />
                  </span>
                  <span>Trợ lý đang soạn câu trả lời...</span>
                </div>
              </div>
            )}
          </div>
          <div className="border-t border-slate-100 p-3">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { send(input); setInput(""); } }}
                placeholder="Nhập tin nhắn..."
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
              />
              <button
                type="button"
                onClick={() => { send(input); setInput(""); }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-lime-500 text-white shadow-sm transition hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
      <button
        type="button"
        className="flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full bg-[#1f9b67] text-white shadow-[0_12px_26px_rgba(31,155,103,0.30)] transition hover:scale-105 hover:shadow-[0_16px_32px_rgba(31,155,103,0.38)] active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 20l3.8-.85a2 2 0 001-.54l8.9-8.9a1.9 1.9 0 000-2.68l-1.03-1.03a1.9 1.9 0 00-2.68 0l-8.9 8.9a2 2 0 00-.54 1L4 20z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12.5 7.5l4 4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="mt-1 text-[13px] font-black uppercase leading-none">TEST</span>
      </button>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-lime-500 text-white shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-95"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
            <path d="M7 9h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z" />
          </svg>
        )}
      </button>
    </div>
  );
}
