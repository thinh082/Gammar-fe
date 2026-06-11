"use client";

import { useRef, useEffect } from "react";
import TomSelect from "tom-select";
import "tom-select/dist/css/tom-select.css";

type Props = {
  options: { value: string; text: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function TomSelectInput({ options, value, onChange, placeholder }: Props) {
  const elRef = useRef<HTMLSelectElement>(null);
  const instRef = useRef<TomSelect | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const inst = new TomSelect(el, {
      valueField: "value",
      labelField: "text",
      searchField: "text",
      create: false,
      maxItems: 1,
      placeholder: placeholder || "Chọn...",
      onChange: (val: string) => {
        if (val !== value) onChange(val);
      },
      render: {
        option: (d: Record<string, unknown>, esc: (s: string) => string) =>
          `<div class="py-1.5 px-3 text-xs cursor-pointer hover:bg-emerald-50">${esc(String(d.text ?? ""))}</div>`,
        item: (d: Record<string, unknown>, esc: (s: string) => string) =>
          `<div class="text-xs">${esc(String(d.text ?? ""))}</div>`,
      },
    });

    instRef.current = inst;

    return () => {
      inst.destroy();
      instRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const inst = instRef.current;
    if (inst && value !== inst.getValue()) {
      inst.setValue(value, false);
    }
  }, [value]);

  return (
    <select
      ref={elRef}
      className="rounded-lg border border-slate-200 bg-slate-50 text-xs outline-none"
    >
      <option value="">{placeholder || "Chọn..."}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.text}
        </option>
      ))}
    </select>
  );
}
