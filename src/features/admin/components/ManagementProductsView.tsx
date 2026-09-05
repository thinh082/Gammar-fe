"use client";

import { useMemo, useState } from "react";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

export type ProductCatModel = {
  id: number;
  code: string;
  name: string;
  description: string;
  sortOrder: number;
  isActive: boolean;
};

const INITIAL_CATEGORIES: ProductCatModel[] = [
  { id: 1, code: "jlpt", name: "Luyện Thi JLPT", description: "Danh mục các khóa học luyện thi JLPT N5 -> N1", sortOrder: 1, isActive: true },
  { id: 2, code: "free", name: "Miễn Phí", description: "Danh mục bài học và tài nguyên học tiếng Nhật miễn phí", sortOrder: 2, isActive: true },
  { id: 3, code: "kaiwa", name: "Giao Tiếp Kaiwa", description: "Các khóa luyện phản xạ giao tiếp nâng cao", sortOrder: 3, isActive: true },
];

export function ManagementProductsView() {
  const [items, setItems] = useState<ProductCatModel[]>(INITIAL_CATEGORIES);
  const [keyword, setKeyword] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductCatModel | null>(null);

  const [createForm, setCreateForm] = useState({
    code: "",
    name: "",
    description: "",
    sortOrder: "1",
    isActive: true,
  });

  const [editForm, setEditForm] = useState({
    code: "",
    name: "",
    description: "",
    sortOrder: "1",
    isActive: true,
  });

  const filtered = useMemo(() => {
    return items.filter(
      (i) =>
        !keyword ||
        i.code.toLowerCase().includes(keyword.toLowerCase()) ||
        i.name.toLowerCase().includes(keyword.toLowerCase())
    );
  }, [items, keyword]);

  const handleOpenCreateModal = () => {
    setCreateForm({
      code: "",
      name: "",
      description: "",
      sortOrder: String(items.length + 1),
      isActive: true,
    });
    setIsCreateOpen(true);
  };

  const handleCreate = () => {
    if (!createForm.code.trim() || !createForm.name.trim()) {
      showToast("error", "Vui lòng nhập Mã và Tên danh mục");
      return;
    }

    const newItem: ProductCatModel = {
      id: Date.now(),
      code: createForm.code.trim().toLowerCase(),
      name: createForm.name.trim(),
      description: createForm.description.trim(),
      sortOrder: Number(createForm.sortOrder) || 1,
      isActive: createForm.isActive,
    };

    setItems((prev) => [...prev, newItem]);
    showToast("success", `Thêm danh mục "${newItem.name}" thành công!`);
    setIsCreateOpen(false);
  };

  const handleOpenEditModal = (item: ProductCatModel) => {
    setEditingItem(item);
    setEditForm({
      code: item.code,
      name: item.name,
      description: item.description,
      sortOrder: String(item.sortOrder),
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
              name: editForm.name.trim(),
              description: editForm.description.trim(),
              sortOrder: Number(editForm.sortOrder) || 1,
              isActive: editForm.isActive,
            }
          : i
      )
    );

    showToast("success", "Cập nhật danh mục sản phẩm thành công!");
    setEditingItem(null);
  };

  const handleDelete = (item: ProductCatModel) => {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa danh mục "${item.name}" (${item.code})?`);
    if (!confirmed) return;

    setItems((prev) => prev.filter((i) => i.id !== item.id));
    showToast("success", `Đã xóa danh mục ${item.name} thành công!`);
  };

  const columns: ColumnDef<ProductCatModel>[] = useMemo(
    () => [
      {
        header: "Mã Danh Mục",
        cell: (r) => <span className="font-mono font-bold text-slate-800">{r.code}</span>,
      },
      {
        header: "Tên Danh Mục",
        cell: (r) => <span className="font-bold text-slate-900">{r.name}</span>,
      },
      {
        header: "Mô Tả",
        cell: (r) => <span className="text-slate-600">{r.description}</span>,
      },
      {
        header: "Thứ Tự",
        cell: (r) => <span className="font-bold text-slate-700">{r.sortOrder}</span>,
      },
      {
        header: "Trạng Thái",
        cell: (r) => <DaotaoHISBadge status={r.isActive ? "active" : "inactive"} />,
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
              title="Chỉnh sửa danh mục"
            >
              <i className="ti ti-pencil text-sm text-emerald-600" />
              <span>Sửa</span>
            </button>

            <button
              type="button"
              onClick={() => handleDelete(r)}
              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 shadow-xs transition hover:bg-red-100 hover:text-red-700 border-red-300"
              title="Xóa danh mục"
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
    const headers = ["Mã Danh Mục", "Tên Danh Mục", "Mô Tả", "Thứ Tự Sắp Xếp", "Trạng Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.name,
      row.description,
      row.sortOrder,
      row.isActive ? "Hoạt động" : "Tạm khóa",
    ]);
    exportToExcel(data, headers, "DanhMuc", "DanhSachDanhMucSanPham");
    showToast("success", "Đã xuất danh mục sản phẩm ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Danh Mục", "Tên Danh Mục", "Mô Tả", "Thứ Tự", "Trạng Thái"];
    const data = filtered.map((row) => [
      row.code,
      row.name,
      row.description,
      row.sortOrder,
      row.isActive ? "Hoạt động" : "Tạm khóa",
    ]);
    await exportToPdf("DANH SÁCH DANH MỤC SẢN PHẨM", headers, data, "DanhSachDanhMucSanPham");
    showToast("success", "Đã xuất danh mục sản phẩm ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="Mã, tên danh mục..."
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-category text-emerald-600 text-base" />
              Quản Lý Danh Mục Sản Phẩm
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị {filtered.length} danh mục phân loại trên hệ thống</p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <i className="ti ti-plus text-sm" />
            <span>Thêm danh mục</span>
          </button>
        </div>

        <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
      </div>

      {/* Create Modal */}
      <DaotaoHISModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSave={handleCreate}
        title="Thêm Danh Mục Sản Phẩm Mới"
        size="md"
      >
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="w-1/2">
              <label className="form-label required font-bold text-xs">Mã danh mục (Code)</label>
              <input
                type="text"
                placeholder="book"
                value={createForm.code}
                onChange={(e) => setCreateForm((f) => ({ ...f, code: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
            <div className="w-1/2">
              <label className="form-label font-bold text-xs">Thứ tự hiển thị</label>
              <input
                type="number"
                value={createForm.sortOrder}
                onChange={(e) => setCreateForm((f) => ({ ...f, sortOrder: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>
          </div>

          <div>
            <label className="form-label required font-bold text-xs">Tên danh mục</label>
            <input
              type="text"
              placeholder="Sách & Giáo Trình"
              value={createForm.name}
              onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div>
            <label className="form-label font-bold text-xs">Mô tả danh mục</label>
            <textarea
              rows={2}
              placeholder="Mô tả danh mục sản phẩm..."
              value={createForm.description}
              onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="pt-1">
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
        title={`Chỉnh Sửa Danh Mục: ${editingItem?.name || ""}`}
        size="md"
      >
        {editingItem && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <div className="w-1/2">
                <label className="form-label required font-bold text-xs">Mã danh mục</label>
                <input
                  type="text"
                  value={editForm.code}
                  onChange={(e) => setEditForm((f) => ({ ...f, code: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
              <div className="w-1/2">
                <label className="form-label font-bold text-xs">Thứ tự hiển thị</label>
                <input
                  type="number"
                  value={editForm.sortOrder}
                  onChange={(e) => setEditForm((f) => ({ ...f, sortOrder: e.target.value }))}
                  className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
                />
              </div>
            </div>

            <div>
              <label className="form-label required font-bold text-xs">Tên danh mục</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div>
              <label className="form-label font-bold text-xs">Mô tả danh mục</label>
              <textarea
                rows={2}
                value={editForm.description}
                onChange={(e) => setEditForm((f) => ({ ...f, description: e.target.value }))}
                className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
              />
            </div>

            <div className="pt-1">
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
