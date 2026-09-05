"use client";

import { useMemo, useState } from "react";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { showToast } from "@/shared/lib/toast-events";
import { AdminDataGrid, ColumnDef } from "./ui/AdminDataGrid";
import { AdminFilterToolbar } from "./ui/AdminFilterToolbar";
import { AdminModal } from "./ui/AdminModal";
import { AdminStatusBadge } from "./ui/AdminStatusBadge";

export type VocabModel = {
  id: number;
  kanji: string;
  kana: string;
  meaningVi: string;
  levelCode: string;
  exampleText: string;
  exampleMeaningVi: string;
  isActive: boolean;
};

const MOCK_VOCABULARY: VocabModel[] = [
  { id: 1, kanji: "本", kana: "ほん", meaningVi: "Sách", levelCode: "N5", exampleText: "これは私の本です。", exampleMeaningVi: "Đây là quyển sách của tôi.", isActive: true },
  { id: 2, kanji: "学校", kana: "がっこう", meaningVi: "Trường học", levelCode: "N5", exampleText: "学校へ行きます。", exampleMeaningVi: "Tôi đi đến trường.", isActive: true },
  { id: 3, kanji: "先生", kana: "せんせい", meaningVi: "Giáo viên", levelCode: "N5", exampleText: "先生は親切です。", exampleMeaningVi: "Giáo viên rất tốt bụng.", isActive: true },
  { id: 4, kanji: "会社", kana: "かいしゃ", meaningVi: "Công ty", levelCode: "N4", exampleText: "兄は会社で働いています。", exampleMeaningVi: "Anh tôi làm việc ở công ty.", isActive: true },
  { id: 5, kanji: "約束", kana: "やくそく", meaningVi: "Lời hứa, cuộc hẹn", levelCode: "N4", exampleText: "友達と約束があります。", exampleMeaningVi: "Tôi có hẹn với bạn.", isActive: true },
  { id: 6, kanji: "準備", kana: "じゅんび", meaningVi: "Chuẩn bị", levelCode: "N3", exampleText: "旅行の準備をします。", exampleMeaningVi: "Tôi chuẩn bị cho chuyến đi.", isActive: true },
];

export function ManagementVocabularyView() {
  const [items, setItems] = useState<VocabModel[]>(MOCK_VOCABULARY);
  const [keyword, setKeyword] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const [editingItem, setEditingItem] = useState<VocabModel | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const [formState, setFormState] = useState<VocabModel>({
    id: 0,
    kanji: "",
    kana: "",
    meaningVi: "",
    levelCode: "N5",
    exampleText: "",
    exampleMeaningVi: "",
    isActive: true,
  });

  const filteredItems = useMemo(() => {
    return items.filter((v) => {
      const matchKey =
        !keyword ||
        v.kanji.includes(keyword) ||
        v.kana.includes(keyword) ||
        v.meaningVi.toLowerCase().includes(keyword.toLowerCase());
      const matchLvl = !levelFilter || v.levelCode === levelFilter;
      return matchKey && matchLvl;
    });
  }, [items, keyword, levelFilter]);

  const handleOpenCreate = () => {
    setIsCreating(true);
    setFormState({
      id: 0,
      kanji: "",
      kana: "",
      meaningVi: "",
      levelCode: "N5",
      exampleText: "",
      exampleMeaningVi: "",
      isActive: true,
    });
  };

  const handleOpenEdit = (item: VocabModel) => {
    setEditingItem(item);
    setFormState(item);
  };

  const handleSave = () => {
    if (isCreating) {
      const newItem: VocabModel = { ...formState, id: Date.now() };
      setItems((prev) => [newItem, ...prev]);
      setIsCreating(false);
    } else if (editingItem) {
      setItems((prev) => prev.map((i) => (i.id === editingItem.id ? formState : i)));
      setEditingItem(null);
    }
  };

  const columns: ColumnDef<VocabModel>[] = useMemo(
    () => [
      {
        header: "Từ Vựng (Kanji / Kana)",
        cell: (row) => (
          <div className="py-1">
            <span className="text-sm font-black text-slate-900 mr-2">{row.kanji}</span>
            <span className="text-xs font-semibold text-slate-500 font-mono">[{row.kana}]</span>
          </div>
        ),
      },
      {
        header: "Nghĩa Tiếng Việt",
        cell: (row) => <span className="font-bold text-emerald-700">{row.meaningVi}</span>,
      },
      {
        header: "Trình Độ",
        cell: (row) => (
          <span className="inline-flex items-center rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-black text-emerald-700 border border-emerald-200">
            {row.levelCode}
          </span>
        ),
      },
      {
        header: "Ví Dụ Minh Họa",
        cell: (row) => (
          <div className="max-w-md">
            <p className="text-xs text-slate-800 font-medium">{row.exampleText}</p>
            <p className="text-[11px] text-slate-500 italic">{row.exampleMeaningVi}</p>
          </div>
        ),
      },
      {
        header: "Trạng Thái",
        cell: (row) => <AdminStatusBadge status={row.isActive ? "active" : "inactive"} />,
      },
      {
        header: "Thao Tác",
        headerClassName: "text-center w-24",
        cell: (row) => (
          <div className="flex items-center justify-center gap-1">
            <button
              type="button"
              onClick={() => handleOpenEdit(row)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-emerald-600 hover:bg-emerald-50 shadow-xs transition"
              title="Chỉnh sửa (F4)"
            >
              <i className="ti ti-edit text-sm" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleExportExcel = () => {
    const headers = ["Kanji Hán Tự", "Kana Phiên Âm", "Nghĩa Tiếng Việt", "Trình Độ", "Ví Dụ Nhật", "Ví Dụ Việt", "Trạng Thái"];
    const data = filteredItems.map((row) => [
      row.kanji,
      row.kana,
      row.meaningVi,
      row.levelCode,
      row.exampleText,
      row.exampleMeaningVi,
      row.isActive ? "Hoạt động" : "Tạm khóa",
    ]);
    exportToExcel(data, headers, "TuVung", "DanhSachTuVung");
    showToast("success", "Đã xuất danh sách từ vựng ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Từ Vựng (Kanji / Kana)", "Nghĩa Tiếng Việt", "Trình Độ", "Ví Dụ Minh Họa"];
    const data = filteredItems.map((row) => [
      `${row.kanji} (${row.kana})`,
      row.meaningVi,
      row.levelCode,
      `${row.exampleText}\n(${row.exampleMeaningVi})`,
    ]);
    await exportToPdf("DANH SÁCH TỪ VỰNG TIẾNG NHẬT JLPT", headers, data, "DanhSachTuVung");
    showToast("success", "Đã xuất danh sách từ vựng ra file PDF (.pdf)");
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-slate-900">Quản Lý Kho Từ Vựng JLPT</h1>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Quản lý cơ sở dữ liệu từ vựng tiếng Nhật N5 - N1, Hán tự Kanji, phiên âm Hiragana/Katakana & ví dụ minh họa.
        </p>
      </div>

      {/* Filter Toolbar DaotaoHIS UI */}
      <AdminFilterToolbar
        searchValue={keyword}
        onSearchChange={setKeyword}
        placeholder="Tìm kiếm Kanji, Kana, Nghĩa tiếng Việt..."
        onCreateNew={handleOpenCreate}
        createLabel="Thêm từ mới (F2)"
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
        filters={
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">Tất cả trình độ</option>
            <option value="N5">Trình độ N5</option>
            <option value="N4">Trình độ N4</option>
            <option value="N3">Trình độ N3</option>
            <option value="N2">Trình độ N2</option>
            <option value="N1">Trình độ N1</option>
          </select>
        }
      />

      {/* Main Data Grid Table */}
      <AdminDataGrid
        columns={columns}
        data={filteredItems}
        totalCount={filteredItems.length}
        currentPage={1}
        pageSize={10}
      />

      {/* Modal Add / Edit Vocab */}
      <AdminModal
        isOpen={isCreating || Boolean(editingItem)}
        onClose={() => {
          setIsCreating(false);
          setEditingItem(null);
        }}
        onSave={handleSave}
        title={isCreating ? "Thêm Từ Vựng JLPT Mới" : `Chỉnh Sửa Từ Vựng: ${editingItem?.kanji || ""}`}
        size="lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Hán Tự Kanji <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formState.kanji}
              onChange={(e) => setFormState((s) => ({ ...s, kanji: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">Phiên Âm Kana</label>
            <input
              type="text"
              value={formState.kana}
              onChange={(e) => setFormState((s) => ({ ...s, kana: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">
              Nghĩa Tiếng Việt <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={formState.meaningVi}
              onChange={(e) => setFormState((s) => ({ ...s, meaningVi: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">Cấp Độ JLPT</label>
            <select
              value={formState.levelCode}
              onChange={(e) => setFormState((s) => ({ ...s, levelCode: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold focus:border-emerald-500 focus:outline-none"
            >
              <option value="N5">N5</option>
              <option value="N4">N4</option>
              <option value="N3">N3</option>
              <option value="N2">N2</option>
              <option value="N1">N1</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-700 mb-1">Ví Dụ Tiếng Nhật</label>
            <input
              type="text"
              value={formState.exampleText}
              onChange={(e) => setFormState((s) => ({ ...s, exampleText: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-700 mb-1">Dịch Nghĩa Ví Dụ</label>
            <input
              type="text"
              value={formState.exampleMeaningVi}
              onChange={(e) => setFormState((s) => ({ ...s, exampleMeaningVi: e.target.value }))}
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </AdminModal>
    </div>
  );
}
