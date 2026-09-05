"use client";

import { useMemo, useState } from "react";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

export type LessonModel = {
  id: string;
  code: string;
  title: string;
  courseTitle: string;
  lessonKind: string;
  isPreview: boolean;
  isActive: boolean;
};

const INITIAL_LESSONS: LessonModel[] = [
  { id: "1", code: "N5-L01", title: "Bài 1 - Giới thiệu mẫu câu cơ bản", courseTitle: "Khoá JLPT N5", lessonKind: "mixed", isPreview: true, isActive: true },
  { id: "2", code: "N5-L02", title: "Bài 2 - Từ vựng 1B và hội thoại ngắn", courseTitle: "Khoá JLPT N5", lessonKind: "video", isPreview: false, isActive: true },
  { id: "3", code: "N5-L03", title: "Bài 3 - Mẫu câu phủ định Dewa Arimasen", courseTitle: "Khoá JLPT N5", lessonKind: "text", isPreview: false, isActive: true },
  { id: "4", code: "N4-L01", title: "Bài 1 - Kế hoạch sinh hoạt cuối tuần", courseTitle: "Khoá JLPT N4", lessonKind: "mixed", isPreview: true, isActive: true },
  { id: "5", code: "N3-L01", title: "Bài 1 - Mẫu câu môi trường công sở", courseTitle: "Khoá JLPT N3", lessonKind: "mixed", isPreview: true, isActive: true },
];

export function ManagementLessonsView() {
  const [items, setItems] = useState<LessonModel[]>(INITIAL_LESSONS);
  const [keyword, setKeyword] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LessonModel | null>(null);

  const [createForm, setCreateForm] = useState({
    code: "",
    title: "",
    courseTitle: "Khoá JLPT N5",
    lessonKind: "mixed",
    isPreview: false,
    isActive: true,
  });

  const [editForm, setEditForm] = useState({
    code: "",
    title: "",
    courseTitle: "",
    lessonKind: "mixed",
    isPreview: false,
    isActive: true,
  });

  const filtered = useMemo(() => {
    return items.filter(
      (i) =>
        !keyword ||
        i.code.toLowerCase().includes(keyword.toLowerCase()) ||
        i.title.toLowerCase().includes(keyword.toLowerCase()) ||
        i.courseTitle.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [items, keyword]);

  const handleOpenCreateModal = () => {
    setCreateForm({
      code: "",
      title: "",
      courseTitle: "Khoá JLPT N5",
      lessonKind: "mixed",
      isPreview: false,
      isActive: true,
    });
    setIsCreateOpen(true);
  };

  const handleCreate = () => {
    if (!createForm.code.trim() || !createForm.title.trim()) {
      showToast("error", "Vui lòng nhập Mã và Tên bài học");
      return;
    }

    const newItem: LessonModel = {
      id: String(Date.now()),
      code: createForm.code.trim(),
      title: createForm.title.trim(),
      courseTitle: createForm.courseTitle,
      lessonKind: createForm.lessonKind,
      isPreview: createForm.isPreview,
      isActive: createForm.isActive,
    };

    setItems((prev) => [newItem, ...prev]);
    showToast("success", `Thêm mới bài học "${newItem.title}" thành công!`);
    setIsCreateOpen(false);
  };

  const handleOpenEditModal = (item: LessonModel) => {
    setEditingItem(item);
    setEditForm({
      code: item.code,
      title: item.title,
      courseTitle: item.courseTitle,
      lessonKind: item.lessonKind,
      isPreview: item.isPreview,
      isActive: item.isActive,
    });
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;

    setItems((prev) =>
      prev.map((i) =>
        i.id === editingItem.id
          ? {
              ...i,
              code: editForm.code.trim(),
              title: editForm.title.trim(),
              courseTitle: editForm.courseTitle,
              lessonKind: editForm.lessonKind,
              isPreview: editForm.isPreview,
              isActive: editForm.isActive,
            }
          : i
      )
    );

    showToast("success", "Cập nhật bài học thành công!");
    setEditingItem(null);
  };

  const handleDelete = (item: LessonModel) => {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa bài học "${item.title}" (${item.code})?`);
    if (!confirmed) return;

    setItems((prev) => prev.filter((i) => i.id !== item.id));
    showToast("success", `Đã xóa bài học ${item.code} thành công!`);
  };

  const columns: ColumnDef<LessonModel>[] = useMemo(
    () => [
      {
        header: "Mã Bài Học",
        cell: (row) => <span className="font-mono font-bold text-slate-800">{row.code}</span>,
      },
      {
        header: "Tên Bài Học",
        cell: (row) => <span className="font-bold text-slate-900">{row.title}</span>,
      },
      {
        header: "Khóa Học",
        cell: (row) => <span className="text-emerald-700 font-semibold">{row.courseTitle}</span>,
      },
      {
        header: "Loại Bài",
        cell: (row) => (
          <span className="badge bg-info-lt uppercase text-[10px] font-bold">
            {row.lessonKind}
          </span>
        ),
      },
      {
        header: "Học Thử",
        cell: (row) => (
          <span className={`badge ${row.isPreview ? "bg-success-lt" : "bg-secondary-lt"}`}>
            {row.isPreview ? "Cho xem thử" : "Khóa"}
          </span>
        ),
      },
      {
        header: "Trạng Thái",
        cell: (row) => <DaotaoHISBadge status={row.isActive ? "active" : "inactive"} />,
      },
      {
        header: "Thao Tác",
        headerClassName: "text-center w-36",
        cell: (row) => (
          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => handleOpenEditModal(row)}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300"
              title="Chỉnh sửa bài học"
            >
              <i className="ti ti-pencil text-sm text-emerald-600" />
              <span>Sửa</span>
            </button>

            <button
              type="button"
              onClick={() => handleDelete(row)}
              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 shadow-xs transition hover:bg-red-100 hover:text-red-700 border-red-300"
              title="Xóa bài học"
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
    const headers = ["Mã Bài Học", "Tên Bài Học", "Khóa Học", "Loại Bài", "Học Thử", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.title,
      row.courseTitle,
      row.lessonKind.toUpperCase(),
      row.isPreview ? "Cho xem thử" : "Khóa",
      row.isActive ? "Hoạt động" : "Tạm khóa",
    ]);
    exportToExcel(data, headers, "BaiHoc", "DanhSachBaiHoc");
    showToast("success", "Đã xuất danh sách bài học ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Bài Học", "Tên Bài Học", "Khóa Học", "Loại Bài", "Học Thử", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.title,
      row.courseTitle,
      row.lessonKind.toUpperCase(),
      row.isPreview ? "Cho xem thử" : "Khóa",
      row.isActive ? "Hoạt động" : "Tạm khóa",
    ]);
    await exportToPdf("DANH SÁCH BÀI HỌC HỆ THỐNG", headers, data, "DanhSachBaiHoc");
    showToast("success", "Đã xuất danh sách bài học ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="Mã, tên bài học..."
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-file-text text-emerald-600 text-base" />
              Quản Lý Chương & Bài Học
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị {filtered.length} bài học nội dung hệ thống</p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <i className="ti ti-plus text-sm" />
            <span>Thêm bài học</span>
          </button>
        </div>

        <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
      </div>   {/* Create Modal */}
      <DaotaoHISModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSave={handleCreate}
        title="Thêm Bài Học Mới"
        size="md"
      >
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="form-label required font-bold text-xs">Mã bài học</label>
              <input
                type="text"
                placeholder="Ví dụ: N5-L04"
                value={createForm.code}
                onChange={(e) => setCreateForm((f) => ({ ...f, code: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
            <div className="w-1/2">
              <label className="form-label font-bold text-xs">Loại bài học</label>
              <select
                value={createForm.lessonKind}
                onChange={(e) => setCreateForm((f) => ({ ...f, lessonKind: e.target.value }))}
                className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              >
                <option value="mixed">Tổng hợp (Mixed)</option>
                <option value="video">Bài giảng Video</option>
                <option value="text">Bài đọc Chữ/HTML</option>
                <option value="exam">Kiểm tra Quiz</option>
              </select>
            </div>
          </div>

          <div>
            <label className="form-label required font-bold text-xs">Tên bài học</label>
            <input
              type="text"
              placeholder="Bài 4 - Ngữ pháp và từ vựng mở rộng"
              value={createForm.title}
              onChange={(e) => setCreateForm((f) => ({ ...f, title: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div>
            <label className="form-label font-bold text-xs">Thuộc khóa học</label>
            <select
              value={createForm.courseTitle}
              onChange={(e) => setCreateForm((f) => ({ ...f, courseTitle: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              <option value="Khoá JLPT N5">Khoá JLPT N5</option>
              <option value="Khoá JLPT N4">Khoá JLPT N4</option>
              <option value="Khoá JLPT N3">Khoá JLPT N3</option>
              <option value="Khoá JLPT N2">Khoá JLPT N2</option>
              <option value="Khoá JLPT N1">Khoá JLPT N1</option>
            </select>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={createForm.isPreview}
                onChange={(e) => setCreateForm((f) => ({ ...f, isPreview: e.target.checked }))}
              />
              Cho phép học thử (Preview)
            </label>

            <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={createForm.isActive}
                onChange={(e) => setCreateForm((f) => ({ ...f, isActive: e.target.checked }))}
              />
              Hoạt động (Active)
            </label>
          </div>
        </div>
      </DaotaoHISModal>

      {/* Edit Modal */}
      <DaotaoHISModal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEdit}
        title={`Chỉnh Sửa Bài Học: ${editingItem?.code || ""}`}
        size="md"
      >
        {editingItem && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="w-1/2">
                <label className="form-label required font-bold text-xs">Mã bài học</label>
                <input
                  type="text"
                  value={editForm.code}
                  onChange={(e) => setEditForm((f) => ({ ...f, code: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
              <div className="w-1/2">
                <label className="form-label font-bold text-xs">Loại bài học</label>
                <select
                  value={editForm.lessonKind}
                  onChange={(e) => setEditForm((f) => ({ ...f, lessonKind: e.target.value }))}
                  className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                >
                  <option value="mixed">Tổng hợp (Mixed)</option>
                  <option value="video">Bài giảng Video</option>
                  <option value="text">Bài đọc Chữ/HTML</option>
                  <option value="exam">Kiểm tra Quiz</option>
                </select>
              </div>
            </div>

            <div>
              <label className="form-label required font-bold text-xs">Tên bài học</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div className="flex items-center gap-4 pt-1">
              <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editForm.isPreview}
                  onChange={(e) => setEditForm((f) => ({ ...f, isPreview: e.target.checked }))}
                />
                Cho phép học thử (Preview)
              </label>

              <label className="flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={editForm.isActive}
                  onChange={(e) => setEditForm((f) => ({ ...f, isActive: e.target.checked }))}
                />
                Hoạt động (Active)
              </label>
            </div>
          </div>
        )}
      </DaotaoHISModal>
    </div>
  );
}
