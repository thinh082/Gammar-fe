"use client";

import { useMemo, useState } from "react";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

export type UserCourseModel = {
  id: string;
  userEmail: string;
  userName: string;
  courseTitle: string;
  progressPercent: number;
  status: string;
  startedAt: string;
};

const INITIAL_USER_COURSES: UserCourseModel[] = [
  { id: "uc-1", userEmail: "nguyenvanan@gmail.com", userName: "Nguyễn Văn An", courseTitle: "Khoá JLPT N5", progressPercent: 45.5, status: "active", startedAt: "01/06/2026" },
  { id: "uc-2", userEmail: "phuongthanh@gmail.com", userName: "Trần Phương Thanh", courseTitle: "Khoá JLPT N4", progressPercent: 100, status: "completed", startedAt: "15/05/2026" },
  { id: "uc-3", userEmail: "leminhcuong@gmail.com", userName: "Lê Minh Cường", courseTitle: "Khoá JLPT N3", progressPercent: 12.0, status: "active", startedAt: "10/07/2026" },
];

export function ManagementUserCoursesView() {
  const [items, setItems] = useState<UserCourseModel[]>(INITIAL_USER_COURSES);
  const [keyword, setKeyword] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<UserCourseModel | null>(null);

  const [createForm, setCreateForm] = useState({
    userEmail: "",
    userName: "",
    courseTitle: "Khoá JLPT N5",
    status: "active",
  });

  const [editForm, setEditForm] = useState({
    userName: "",
    courseTitle: "",
    progressPercent: "0",
    status: "active",
  });

  const filtered = useMemo(() => {
    return items.filter(
      (i) =>
        !keyword ||
        i.userEmail.toLowerCase().includes(keyword.toLowerCase()) ||
        i.userName.toLowerCase().includes(keyword.toLowerCase()) ||
        i.courseTitle.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [items, keyword]);

  const handleOpenCreateModal = () => {
    setCreateForm({
      userEmail: "",
      userName: "",
      courseTitle: "Khoá JLPT N5",
      status: "active",
    });
    setIsCreateOpen(true);
  };

  const handleCreate = () => {
    if (!createForm.userEmail.trim() || !createForm.userName.trim()) {
      showToast("error", "Vui lòng nhập Email và Họ tên học viên");
      return;
    }

    const newItem: UserCourseModel = {
      id: `uc-${Date.now()}`,
      userEmail: createForm.userEmail.trim(),
      userName: createForm.userName.trim(),
      courseTitle: createForm.courseTitle,
      progressPercent: 0,
      status: createForm.status,
      startedAt: new Date().toLocaleDateString("vi-VN"),
    };

    setItems((prev) => [newItem, ...prev]);
    showToast("success", "Thêm mới đăng ký khóa học thành công!");
    setIsCreateOpen(false);
  };

  const handleOpenEditModal = (item: UserCourseModel) => {
    setEditingItem(item);
    setEditForm({
      userName: item.userName,
      courseTitle: item.courseTitle,
      progressPercent: String(item.progressPercent),
      status: item.status,
    });
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;
    setItems((prev) =>
      prev.map((i) =>
        i.id === editingItem.id
          ? {
              ...i,
              userName: editForm.userName.trim(),
              courseTitle: editForm.courseTitle.trim(),
              progressPercent: Number(editForm.progressPercent) || 0,
              status: editForm.status,
            }
          : i
      )
    );
    showToast("success", "Cập nhật học viên đăng ký khóa học thành công!");
    setEditingItem(null);
  };

  const handleDelete = (item: UserCourseModel) => {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn hủy đăng ký khóa "${item.courseTitle}" của học viên ${item.userName}?`);
    if (!confirmed) return;

    setItems((prev) => prev.filter((i) => i.id !== item.id));
    showToast("success", `Đã xóa đăng ký của học viên ${item.userName} thành công!`);
  };

  const columns: ColumnDef<UserCourseModel>[] = useMemo(
    () => [
      {
        header: "Học Viên",
        cell: (r) => (
          <div>
            <span className="font-bold text-slate-900">{r.userName}</span>
            <p className="text-[11px] text-slate-500">{r.userEmail}</p>
          </div>
        ),
      },
      {
        header: "Khóa Học Regist",
        cell: (r) => <span className="font-semibold text-emerald-700">{r.courseTitle}</span>,
      },
      {
        header: "Tiến Độ",
        cell: (r) => <span className="font-bold text-slate-900">{r.progressPercent}%</span>,
      },
      {
        header: "Ngày Bắt Đầu",
        cell: (r) => <span className="text-slate-600">{r.startedAt}</span>,
      },
      {
        header: "Trạng Thái",
        cell: (r) => (
          <DaotaoHISBadge
            status={r.status}
            label={r.status === "completed" ? "Hoàn thành" : "Đang học"}
          />
        ),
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
              title="Chỉnh sửa thông tin"
            >
              <i className="ti ti-pencil text-sm text-emerald-600" />
              <span>Sửa</span>
            </button>

            <button
              type="button"
              onClick={() => handleDelete(r)}
              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 shadow-xs transition hover:bg-red-100 hover:text-red-700 border-red-300"
              title="Xóa đăng ký"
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

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleExportExcel = () => {
    const headers = ["Tên Học Viên", "Email", "Khóa Học", "Tiến Độ (%)", "Ngày Bắt Đầu", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.userName,
      row.userEmail,
      row.courseTitle,
      row.progressPercent.toFixed(1),
      row.startedAt,
      row.status === "active" ? "Đang học" : "Hoàn thành",
    ]);
    exportToExcel(data, headers, "HocVienKhoaHoc", "DanhSachHocVienKhoaHoc");
    showToast("success", "Đã xuất danh sách học viên khóa học ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Tên Học Viên", "Email", "Khóa Học", "Tiến Độ", "Ngày Học", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.userName,
      row.userEmail,
      row.courseTitle,
      `${row.progressPercent.toFixed(1)}%`,
      row.startedAt,
      row.status === "active" ? "Đang học" : "Hoàn thành",
    ]);
    await exportToPdf("DANH SÁCH HỌC VIÊN ĐĂNG KÝ KHÓA HỌC", headers, data, "DanhSachHocVienKhoaHoc");
    showToast("success", "Đã xuất danh sách học viên khóa học ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="Email, họ tên học viên..."
        showDateFilter={true}
        fromDate={fromDate}
        onFromDateChange={setFromDate}
        toDate={toDate}
        onToDateChange={setToDate}
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-school text-emerald-600 text-base" />
              Quản Lý Học Viên Khóa Học
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị {filtered.length} lượt phân quyền đăng ký khóa học</p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <i className="ti ti-plus text-sm" />
            <span>Thêm học viên khóa học</span>
          </button>
        </div>

        <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
      </div>

      {/* Create Modal */}
      <DaotaoHISModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSave={handleCreate}
        title="Thêm Học Viên Đăng Ký Khóa Học Mới"
        size="md"
      >
        <div className="space-y-3">
          <div>
            <label className="form-label required font-bold text-xs">Email học viên</label>
            <input
              type="email"
              placeholder="vivi@example.com"
              value={createForm.userEmail}
              onChange={(e) => setCreateForm((f) => ({ ...f, userEmail: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div>
            <label className="form-label required font-bold text-xs">Họ và tên học viên</label>
            <input
              type="text"
              placeholder="Nguyễn Văn An"
              value={createForm.userName}
              onChange={(e) => setCreateForm((f) => ({ ...f, userName: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div>
            <label className="form-label font-bold text-xs">Khóa học đăng ký</label>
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
        </div>
      </DaotaoHISModal>

      {/* Edit Modal */}
      <DaotaoHISModal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        onSave={handleSaveEdit}
        title={`Chỉnh Sửa Tiến Độ Học Viên: ${editingItem?.userName || ""}`}
        size="md"
      >
        {editingItem && (
          <div className="space-y-3">
            <div>
              <label className="form-label font-bold text-xs">Họ và tên học viên</label>
              <input
                type="text"
                value={editForm.userName}
                onChange={(e) => setEditForm((f) => ({ ...f, userName: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div>
              <label className="form-label font-bold text-xs">Tiến độ (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={editForm.progressPercent}
                onChange={(e) => setEditForm((f) => ({ ...f, progressPercent: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div>
              <label className="form-label font-bold text-xs">Trạng thái</label>
              <select
                value={editForm.status}
                onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value }))}
                className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              >
                <option value="active">Đang học (Active)</option>
                <option value="completed">Hoàn thành (Completed)</option>
              </select>
            </div>
          </div>
        )}
      </DaotaoHISModal>
    </div>
  );
}
