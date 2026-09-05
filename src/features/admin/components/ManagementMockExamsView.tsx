"use client";

import { useMemo, useState } from "react";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

export type ExamModel = {
  id: string;
  code: string;
  title: string;
  levelCode: string;
  durationMinutes: number;
  totalQuestions: number;
  isPublished: boolean;
};

const INITIAL_EXAMS: ExamModel[] = [
  { id: "1", code: "EX-N5-001", title: "Đề Thi Thử JLPT N5 Đợt 1", levelCode: "N5", durationMinutes: 90, totalQuestions: 60, isPublished: true },
  { id: "2", code: "EX-N4-001", title: "Đề Thi Thử JLPT N4 Đợt 1", levelCode: "N4", durationMinutes: 105, totalQuestions: 70, isPublished: true },
  { id: "3", code: "EX-N3-001", title: "Đề Thi Thử JLPT N3 Đợt 1", levelCode: "N3", durationMinutes: 140, totalQuestions: 95, isPublished: true },
  { id: "4", code: "EX-N2-001", title: "Đề Thi Thử JLPT N2 Đợt 1", levelCode: "N2", durationMinutes: 155, totalQuestions: 105, isPublished: true },
  { id: "5", code: "EX-N1-001", title: "Đề Thi Thử JLPT N1 Đợt 1", levelCode: "N1", durationMinutes: 170, totalQuestions: 110, isPublished: true },
];

export function ManagementMockExamsView() {
  const [items, setItems] = useState<ExamModel[]>(INITIAL_EXAMS);
  const [keyword, setKeyword] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ExamModel | null>(null);

  const [createForm, setCreateForm] = useState({
    code: "",
    title: "",
    levelCode: "N5",
    durationMinutes: "90",
    totalQuestions: "60",
    isPublished: true,
  });

  const [editForm, setEditForm] = useState({
    code: "",
    title: "",
    levelCode: "N5",
    durationMinutes: "90",
    totalQuestions: "60",
    isPublished: true,
  });

  const filtered = useMemo(() => {
    return items.filter(
      (i) =>
        !keyword ||
        i.code.toLowerCase().includes(keyword.toLowerCase()) ||
        i.title.toLowerCase().includes(keyword.toLowerCase()) ||
        i.levelCode.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [items, keyword]);

  const handleOpenCreateModal = () => {
    setCreateForm({
      code: "",
      title: "",
      levelCode: "N5",
      durationMinutes: "90",
      totalQuestions: "60",
      isPublished: true,
    });
    setIsCreateOpen(true);
  };

  const handleCreate = () => {
    if (!createForm.code.trim() || !createForm.title.trim()) {
      showToast("error", "Vui lòng nhập Mã đề và Tên đề thi thử");
      return;
    }

    const newItem: ExamModel = {
      id: String(Date.now()),
      code: createForm.code.trim().toUpperCase(),
      title: createForm.title.trim(),
      levelCode: createForm.levelCode,
      durationMinutes: Number(createForm.durationMinutes) || 90,
      totalQuestions: Number(createForm.totalQuestions) || 60,
      isPublished: createForm.isPublished,
    };

    setItems((prev) => [newItem, ...prev]);
    showToast("success", `Tạo đề thi thử "${newItem.title}" thành công!`);
    setIsCreateOpen(false);
  };

  const handleOpenEditModal = (item: ExamModel) => {
    setEditingItem(item);
    setEditForm({
      code: item.code,
      title: item.title,
      levelCode: item.levelCode,
      durationMinutes: String(item.durationMinutes),
      totalQuestions: String(item.totalQuestions),
      isPublished: item.isPublished,
    });
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;

    setItems((prev) =>
      prev.map((i) =>
        i.id === editingItem.id
          ? {
              ...i,
              code: editForm.code.trim().toUpperCase(),
              title: editForm.title.trim(),
              levelCode: editForm.levelCode,
              durationMinutes: Number(editForm.durationMinutes) || 90,
              totalQuestions: Number(editForm.totalQuestions) || 60,
              isPublished: editForm.isPublished,
            }
          : i
      )
    );

    showToast("success", "Cập nhật đề thi thử thành công!");
    setEditingItem(null);
  };

  const handleDelete = (item: ExamModel) => {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa đề thi thử "${item.title}" (${item.code})?`);
    if (!confirmed) return;

    setItems((prev) => prev.filter((i) => i.id !== item.id));
    showToast("success", `Đã xóa đề thi thử ${item.code} thành công!`);
  };

  const columns: ColumnDef<ExamModel>[] = useMemo(
    () => [
      {
        header: "Mã Đề",
        cell: (r) => <span className="font-mono font-bold text-slate-800">{r.code}</span>,
      },
      {
        header: "Tên Đề Thi Thử",
        cell: (r) => <span className="font-bold text-slate-900">{r.title}</span>,
      },
      {
        header: "Cấp Độ",
        cell: (r) => (
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
            Trình độ {r.levelCode}
          </span>
        ),
      },
      {
        header: "Thời Gian",
        cell: (r) => <span className="font-semibold text-slate-700">{r.durationMinutes} phút</span>,
      },
      {
        header: "Số Câu Hỏi",
        cell: (r) => <span className="font-bold text-slate-900">{r.totalQuestions} câu</span>,
      },
      {
        header: "Trạng Thái",
        cell: (r) => <DaotaoHISBadge status={r.isPublished ? "published" : "draft"} label={r.isPublished ? "Đã phát hành" : "Bản nháp"} />,
      },
      {
        header: "Thao Tác",
        headerClassName: "text-center w-36",
        cell: (r) => (
          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenEditModal(r)}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
              title="Chỉnh sửa đề thi"
            >
              <i className="ti ti-pencil text-sm text-emerald-600" />
              <span>Sửa</span>
            </button>

            <button
              type="button"
              onClick={() => handleDelete(r)}
              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 shadow-xs transition hover:bg-red-100 hover:text-red-700 border-red-300"
              title="Xóa đề thi"
            >
              <i className="ti ti-trash text-sm text-red-600" />
              <span>Xóa</span>
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleExportExcel = () => {
    const headers = ["Mã Đề", "Tên Đề Thi", "Cấp Độ", "Thời Gian (phút)", "Số Câu Hỏi", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.title,
      row.levelCode,
      row.durationMinutes,
      row.totalQuestions,
      row.isPublished ? "Đã xuất bản" : "Bản nháp",
    ]);
    exportToExcel(data, headers, "DeThiThu", "DanhSachDeThiThu");
    showToast("success", "Đã xuất danh sách đề thi thử ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Đề", "Tên Đề Thi", "Cấp Độ", "Thời Gian (phút)", "Số Câu Hỏi", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.title,
      row.levelCode,
      row.durationMinutes,
      row.totalQuestions,
      row.isPublished ? "Đã xuất bản" : "Bản nháp",
    ]);
    await exportToPdf("DANH SÁCH ĐỀ THI THỬ JLPT", headers, data, "DanhSachDeThiThu");
    showToast("success", "Đã xuất danh sách đề thi thử ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="Mã, tên đề thi thử..."
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-notes text-emerald-600 text-base" />
              Quản Lý Đề Thi Thử JLPT
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị {filtered.length} đề thi thử trực tuyến N5-N1</p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <i className="ti ti-plus text-sm" />
            <span>Tạo đề thi thử</span>
          </button>
        </div>

        <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
      </div>

      {/* Create Modal */}
      <DaotaoHISModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSave={handleCreate}
        title="Tạo Đề Thi Thử JLPT Mới"
        size="md"
      >
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="form-label required font-bold text-xs">Mã đề thi (Code)</label>
              <input
                type="text"
                placeholder="EX-N5-002"
                value={createForm.code}
                onChange={(e) => setCreateForm((f) => ({ ...f, code: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
            <div className="w-1/2">
              <label className="form-label font-bold text-xs">Trình độ JLPT</label>
              <select
                value={createForm.levelCode}
                onChange={(e) => setCreateForm((f) => ({ ...f, levelCode: e.target.value }))}
                className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              >
                <option value="N5">Trình độ N5</option>
                <option value="N4">Trình độ N4</option>
                <option value="N3">Trình độ N3</option>
                <option value="N2">Trình độ N2</option>
                <option value="N1">Trình độ N1</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label required font-bold text-xs">Tên đề thi thử</label>
            <input
              type="text"
              placeholder="Đề Thi Thử JLPT N5 Đợt 2"
              value={createForm.title}
              onChange={(e) => setCreateForm((f) => ({ ...f, title: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="form-label font-bold text-xs">Thời gian làm bài (Phút)</label>
              <input
                type="number"
                value={createForm.durationMinutes}
                onChange={(e) => setCreateForm((f) => ({ ...f, durationMinutes: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
            <div className="w-1/2">
              <label className="form-label font-bold text-xs">Tổng số câu hỏi</label>
              <input
                type="number"
                value={createForm.totalQuestions}
                onChange={(e) => setCreateForm((f) => ({ ...f, totalQuestions: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
          </div>

          <div className="pt-1">
            <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={createForm.isPublished}
                onChange={(e) => setCreateForm((f) => ({ ...f, isPublished: e.target.checked }))}
              />
              Phát hành công khai cho học viên (Published)
            </label>
          </div>
        </div>
      </DaotaoHISModal>

      {/* Edit Modal */}
      <DaotaoHISModal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEdit}
        title={`Chỉnh Sửa Đề Thi Thử: ${editingItem?.code || ""}`}
        size="md"
      >
        {editingItem && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="w-1/2">
                <label className="form-label required font-bold text-xs">Mã đề thi</label>
                <input
                  type="text"
                  value={editForm.code}
                  onChange={(e) => setEditForm((f) => ({ ...f, code: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
              <div className="w-1/2">
                <label className="form-label font-bold text-xs">Trình độ JLPT</label>
                <select
                  value={editForm.levelCode}
                  onChange={(e) => setEditForm((f) => ({ ...f, levelCode: e.target.value }))}
                  className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                >
                  <option value="N5">Trình độ N5</option>
                  <option value="N4">Trình độ N4</option>
                  <option value="N3">Trình độ N3</option>
                  <option value="N2">Trình độ N2</option>
                  <option value="N1">Trình độ N1</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label required font-bold text-xs">Tên đề thi thử</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div className="flex gap-2">
              <div className="w-1/2">
                <label className="form-label font-bold text-xs">Thời gian làm bài (Phút)</label>
                <input
                  type="number"
                  value={editForm.durationMinutes}
                  onChange={(e) => setEditForm((f) => ({ ...f, durationMinutes: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
              <div className="w-1/2">
                <label className="form-label font-bold text-xs">Tổng số câu hỏi</label>
                <input
                  type="number"
                  value={editForm.totalQuestions}
                  onChange={(e) => setEditForm((f) => ({ ...f, totalQuestions: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
            </div>

            <div className="pt-1">
              <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editForm.isPublished}
                  onChange={(e) => setEditForm((f) => ({ ...f, isPublished: e.target.checked }))}
                />
                Phát hành công khai cho học viên (Published)
              </label>
            </div>
          </div>
        )}
      </DaotaoHISModal>
    </div>
  );
}
