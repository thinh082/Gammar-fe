"use client";

import { useMemo, useState } from "react";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISFilterBar } from "./ui/DaotaoHISFilterBar";

export type AiCharacterModel = {
  id: string;
  name: string;
  description: string;
  promptSnippet: string;
  isActive: boolean;
};

const MOCK_AI_CHARACTERS: AiCharacterModel[] = [
  { id: "1", name: "Cô Sakura - Thân Thiện", description: "Giảng viên tiếng Nhật nữ, giọng nói nhẹ nhàng", promptSnippet: "Bạn là cô giáo Sakura, luôn khuyến khích học viên...", isActive: true },
  { id: "2", name: "Thầy Kenji - Nghiêm Túc", description: "Giảng viên luyện Kaiwa công sở chuyên nghiệp", promptSnippet: "Bạn là Kenji-san, sửa lỗi phát âm và lịch sự...", isActive: true },
];

export function ManagementAiContentView() {
  const [items] = useState<AiCharacterModel[]>(MOCK_AI_CHARACTERS);
  const [keyword, setKeyword] = useState("");

  const filtered = useMemo(() => {
    return items.filter((i) => !keyword || i.name.toLowerCase().includes(keyword.toLowerCase()));
  }, [items, keyword]);

  const columns: ColumnDef<AiCharacterModel>[] = useMemo(
    () => [
      { header: "Tên Nhân Vật AI", cell: (r) => <span className="font-bold text-slate-900">{r.name}</span> },
      { header: "Mô Tả Nhân Vật", cell: (r) => <span className="text-slate-600">{r.description}</span> },
      { header: "Mẫu System Prompt", cell: (r) => <span className="font-mono text-slate-500 italic text-[11px] truncate max-w-xs block">{r.promptSnippet}</span> },
      { header: "Trạng Thái", cell: (r) => <DaotaoHISBadge status={r.isActive ? "active" : "inactive"} /> },
    ],
    []
  );

  return (
    <div className="space-y-2">
      <DaotaoHISFilterBar
        searchValue={keyword}
        onSearchChange={setKeyword}
        placeholder="Tìm kiếm nhân vật AI, prompt..."
        onCreateNew={() => alert("Mở form thêm nhân vật AI")}
        createLabel="Thêm nhân vật AI (F2)"
      />
      <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
    </div>
  );
}
