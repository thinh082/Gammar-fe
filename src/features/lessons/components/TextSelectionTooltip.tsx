"use client";

import { useEffect, useState, useRef } from "react";
import { sendToChatbot } from "@/shared/lib/chatbot-events";

export function TextSelectionTooltip() {
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [text, setText] = useState("");
  const tooltipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleMouseUp = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.toString().trim()) {
        setVisible(false);
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setText(sel.toString().trim());
      setPos({ x: rect.left + rect.width / 2, y: rect.top });
      setVisible(true);
    };

    const handleScroll = () => setVisible(false);

    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("scroll", handleScroll, true);
    return () => {
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);

  const handleAsk = () => {
    if (!text) return;
    sendToChatbot(text);
    setVisible(false);
    window.getSelection()?.removeAllRanges();
  };

  if (!visible) return null;

  return (
    <button
      ref={tooltipRef}
      type="button"
      onClick={handleAsk}
      style={{
        position: "fixed",
        left: pos.x,
        top: pos.y - 8,
        transform: "translate(-50%, -100%)",
      }}
      className="z-50 rounded-full bg-gradient-to-r from-emerald-600 to-lime-500 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg transition hover:scale-105 active:scale-95"
    >
      Hỏi AI
    </button>
  );
}
