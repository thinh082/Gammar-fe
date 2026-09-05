"use client";

import { useEffect, useMemo, useState } from "react";
import { createCourse, deleteCourse, getCourses, updateCourse } from "@/lib/api";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { getProductCategories } from "@/services/api/product-categories";
import { showToast } from "@/shared/lib/toast-events";
import type {
  CreateCourseRequest,
  CourseFilters,
  CourseListItemResponse,
  ProductCategoryResponse,
  UpdateCourseRequest,
} from "@/shared/types/api";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

const COURSE_LEVEL_OPTIONS = ["N5", "N4", "N3", "N2", "N1"];

function formatCurrency(value: number, currency: string) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: currency || "VND",
    maximumFractionDigits: 0,
  }).format(value);
}

type CourseFormState = {
  productCategoryId: string;
  code: string;
  slug: string;
  title: string;
  shortDescription: string;
  thumbnailUrl: string;
  levelCode: string;
  durationMonths: string;
  price: string;
  originalPrice: string;
  currency: string;
  isFree: boolean;
  isHot: boolean;
  isPublished: boolean;
  sortOrder: string;
};

const defaultFormState: CourseFormState = {
  productCategoryId: "",
  code: "",
  slug: "",
  title: "",
  shortDescription: "",
  thumbnailUrl: "",
  levelCode: "N5",
  durationMonths: "8",
  price: "0",
  originalPrice: "0",
  currency: "VND",
  isFree: false,
  isHot: false,
  isPublished: true,
  sortOrder: "0",
};

export function ManagementCoursesView() {
  const [categories, setCategories] = useState<ProductCategoryResponse[]>([]);
  const [courses, setCourses] = useState<CourseListItemResponse[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<CourseFilters>({
    keyword: "",
    categoryCode: "",
    levelCode: "",
    isPublished: null,
    page: 1,
    pageSize: 10,
  });

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseListItemResponse | null>(null);
  const [formState, setFormState] = useState<CourseFormState>(defaultFormState);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getProductCategories()
      .then((data) => {
        setCategories(data);
        if (data.length > 0 && !formState.productCategoryId) {
          setFormState((s) => ({ ...s, productCategoryId: data[0].id }));
        }
      })
      .catch(() => showToast("error", "Không thể tải danh mục sản phẩm"));
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const data = await getCourses(filters);
      setCourses(data);
    } catch {
      showToast("error", "Không thể tải danh sách khóa học");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const handleOpenCreateModal = () => {
    const firstCatId = categories.length > 0 ? categories[0].id : "";
    setFormState({
      ...defaultFormState,
      productCategoryId: firstCatId,
    });
    setIsCreateModalOpen(true);
  };

  const handleOpenEditModal = (course: CourseListItemResponse) => {
    setEditingCourse(course);
    setFormState({
      productCategoryId: String(course.productCategoryId),
      code: course.code,
      slug: course.slug,
      title: course.title,
      shortDescription: course.shortDescription || "",
      thumbnailUrl: course.thumbnailUrl || "",
      levelCode: course.levelCode || "N5",
      durationMonths: String(course.durationMonths || 8),
      price: String(course.price),
      originalPrice: String(course.originalPrice || 0),
      currency: course.currency || "VND",
      isFree: course.isFree,
      isHot: course.isHot,
      isPublished: course.isPublished,
      sortOrder: String(course.sortOrder || 0),
    });
  };

  const handleCreateCourse = async () => {
    if (!formState.code.trim() || !formState.title.trim()) {
      showToast("error", "Vui lòng nhập đầy đủ Mã và Tên khóa học");
      return;
    }

    setIsSaving(true);
    try {
      const generatedSlug = formState.slug.trim() || formState.code.toLowerCase().replace(/\s+/g, "-");
      const req: CreateCourseRequest = {
        productCategoryId: formState.productCategoryId || (categories[0]?.id ?? "1"),
        code: formState.code.trim(),
        slug: generatedSlug,
        title: formState.title.trim(),
        shortDescription: formState.shortDescription.trim(),
        thumbnailUrl: formState.thumbnailUrl.trim(),
        levelCode: formState.levelCode,
        durationMonths: Number(formState.durationMonths) || 8,
        price: Number(formState.price) || 0,
        originalPrice: Number(formState.originalPrice) || 0,
        currency: formState.currency || "VND",
        isFree: formState.isFree,
        isHot: formState.isHot,
        isPublished: formState.isPublished,
        sortOrder: Number(formState.sortOrder) || 0,
      };

      await createCourse(req);
      showToast("success", "Thêm mới khóa học thành công!");
      setIsCreateModalOpen(false);
      fetchCourses();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Thêm mới khóa học thất bại");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveCourse = async () => {
    if (!editingCourse) return;
    setIsSaving(true);
    try {
      const req: UpdateCourseRequest = {
        productCategoryId: formState.productCategoryId,
        code: formState.code,
        slug: formState.slug || formState.code.toLowerCase().replace(/\s+/g, "-"),
        title: formState.title,
        shortDescription: formState.shortDescription,
        thumbnailUrl: formState.thumbnailUrl,
        levelCode: formState.levelCode,
        durationMonths: Number(formState.durationMonths),
        price: Number(formState.price),
        originalPrice: Number(formState.originalPrice),
        currency: formState.currency,
        isFree: formState.isFree,
        isHot: formState.isHot,
        isPublished: formState.isPublished,
        sortOrder: Number(formState.sortOrder),
      };
      await updateCourse(editingCourse.id, req);
      showToast("success", "Cập nhật khóa học thành công!");
      setEditingCourse(null);
      fetchCourses();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Cập nhật khóa học thất bại");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteCourse = async (course: CourseListItemResponse) => {
    const confirmed = window.confirm(`Bạn có chắc chắn muốn xóa khóa học "${course.title}" (${course.code})?`);
    if (!confirmed) return;

    try {
      await deleteCourse(course.id);
      showToast("success", `Đã xóa khóa học ${course.code} thành công!`);
      fetchCourses();
    } catch (err) {
      showToast("error", err instanceof Error ? err.message : "Không thể xóa khóa học này.");
    }
  };

  const columns: ColumnDef<CourseListItemResponse>[] = useMemo(
    () => [
      {
        header: "Mã Khóa",
        cell: (row) => <span className="font-mono font-bold text-slate-800">{row.code}</span>,
      },
      {
        header: "Tên Khóa Học",
        cell: (row) => (
          <div>
            <span className="font-bold text-slate-900">{row.title}</span>
            {row.isHot && <span className="badge bg-danger-lt ms-1 text-[10px]">HOT</span>}
          </div>
        ),
      },
      {
        header: "Cấp Độ",
        cell: (row) => (
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
            {row.levelCode || "JLPT"}
          </span>
        ),
      },
      {
        header: "Danh Mục",
        cell: (row) => <span className="text-slate-700">{row.productCategoryName}</span>,
      },
      {
        header: "Giá Bán",
        cell: (row) => (
          <span className="font-bold text-slate-900">
            {row.isFree ? "Miễn Phí" : formatCurrency(row.price, row.currency)}
          </span>
        ),
      },
      {
        header: "Trạng Thái",
        cell: (row) => (
          <DaotaoHISBadge
            status={row.isPublished ? "published" : "draft"}
            label={row.isPublished ? "Đã xuất bản" : "Bản nháp"}
          />
        ),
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
              title="Chỉnh sửa khóa học"
            >
              <i className="ti ti-pencil text-sm text-emerald-600" />
              <span>Sửa</span>
            </button>

            <button
              type="button"
              onClick={() => handleDeleteCourse(row)}
              className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-1 text-xs font-semibold text-red-600 shadow-xs transition hover:bg-red-100 hover:text-red-700 border-red-300"
              title="Xóa khóa học"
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
    const headers = ["Mã Khóa", "Tên Khóa Học", "Cấp Độ", "Danh Mục", "Giá Bán", "Trạng Thái"];
    const data = courses.map((row) => [
      row.code,
      row.title,
      row.levelCode || "JLPT",
      row.productCategoryName || "",
      row.isFree ? "Miễn Phí" : formatCurrency(row.price, row.currency),
      row.isPublished ? "Đã xuất bản" : "Bản nháp",
    ]);
    exportToExcel(data, headers, "KhoaHoc", "DanhSachKhoaHoc");
    showToast("success", "Đã xuất danh sách khóa học ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Khóa", "Tên Khóa Học", "Cấp Độ", "Danh Mục", "Giá Bán", "Trạng Thái"];
    const data = courses.map((row) => [
      row.code,
      row.title,
      row.levelCode || "JLPT",
      row.productCategoryName || "",
      row.isFree ? "Miễn Phí" : formatCurrency(row.price, row.currency),
      row.isPublished ? "Đã xuất bản" : "Bản nháp",
    ]);
    await exportToPdf("DANH SÁCH KHÓA HỌC JLPT", headers, data, "DanhSachKhoaHoc");
    showToast("success", "Đã xuất danh sách khóa học ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={filters.keyword}
        onSearchChange={(val) => setFilters((f) => ({ ...f, keyword: val, page: 1 }))}
        searchPlaceholder="Mã, tên khóa học..."
        customFields={[
          {
            id: "levelCode",
            label: "Trình độ JLPT",
            type: "select",
            value: filters.levelCode || "",
            onChange: (val) => setFilters((f) => ({ ...f, levelCode: val, page: 1 })),
            options: [
              { label: "-- Tất cả trình độ --", value: "" },
              ...COURSE_LEVEL_OPTIONS.map((lvl) => ({ label: `Trình độ ${lvl}`, value: lvl })),
            ],
          },
          {
            id: "isPublished",
            label: "Trạng thái xuất bản",
            type: "select",
            value:
              filters.isPublished === true
                ? "published"
                : filters.isPublished === false
                ? "draft"
                : "",
            onChange: (val) =>
              setFilters((f) => ({
                ...f,
                isPublished: val === "published" ? true : val === "draft" ? false : null,
                page: 1,
              })),
            options: [
              { label: "-- Tất cả trạng thái --", value: "" },
              { label: "Đã xuất bản", value: "published" },
              { label: "Bản nháp", value: "draft" },
            ],
          },
        ]}
        onFilterSubmit={fetchCourses}
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-books text-emerald-600 text-base" />
              Quản Lý Khóa Học JLPT
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị danh sách {courses.length} khóa học trên hệ thống</p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            <i className="ti ti-plus text-sm" />
            <span>Thêm khóa học</span>
          </button>
        </div>

        <DaotaoHISTable
          columns={columns}
          data={courses}
          loading={loading}
          totalCount={courses.length}
          currentPage={filters.page || 1}
          pageSize={filters.pageSize || 10}
          onPageChange={(p) => setFilters((f) => ({ ...f, page: p }))}
        />
      </div>

      {/* Create Course Modal */}
      <DaotaoHISModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={handleCreateCourse}
        title="Thêm Khóa Học Mới"
        size="lg"
        loading={isSaving}
      >
        <div className="row g-2 flex flex-wrap -mx-1">
          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label required mb-1 font-bold text-xs">Mã khóa học (Code)</label>
            <input
              type="text"
              placeholder="Ví dụ: JLPT-N5-002"
              value={formState.code}
              onChange={(e) => setFormState((s) => ({ ...s, code: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label required mb-1 font-bold text-xs">Tên khóa học</label>
            <input
              type="text"
              placeholder="Ví dụ: Khóa JLPT N5 Chuyên Sâu"
              value={formState.title}
              onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Danh mục sản phẩm</label>
            <select
              value={formState.productCategoryId}
              onChange={(e) => setFormState((s) => ({ ...s, productCategoryId: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.code})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Cấp độ JLPT</label>
            <select
              value={formState.levelCode}
              onChange={(e) => setFormState((s) => ({ ...s, levelCode: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              {COURSE_LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  Trình độ {lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Giá bán (VND)</label>
            <input
              type="number"
              value={formState.price}
              onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Giá gốc (VND)</label>
            <input
              type="number"
              value={formState.originalPrice}
              onChange={(e) => setFormState((s) => ({ ...s, originalPrice: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-12 px-1 w-full mt-2">
            <label className="form-label mb-1 font-bold text-xs">Mô tả ngắn</label>
            <textarea
              rows={2}
              value={formState.shortDescription}
              onChange={(e) => setFormState((s) => ({ ...s, shortDescription: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-12 px-1 w-full mt-2">
            <label className="form-label mb-1 font-bold text-xs">Trạng thái xuất bản</label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isPublished}
                  onChange={(e) => setFormState((s) => ({ ...s, isPublished: e.target.checked }))}
                />
                Đã xuất bản (Published)
              </label>

              <label className="flex items-center gap-1 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isHot}
                  onChange={(e) => setFormState((s) => ({ ...s, isHot: e.target.checked }))}
                />
                Khóa học Hot
              </label>
            </div>
          </div>
        </div>
      </DaotaoHISModal>

      {/* Edit Course Modal */}
      <DaotaoHISModal
        isOpen={Boolean(editingCourse)}
        onClose={() => setEditingCourse(null)}
        onSave={handleSaveCourse}
        title={`Cập Nhật Khóa Học: ${editingCourse?.code || ""}`}
        size="lg"
        loading={isSaving}
      >
        <div className="row g-2 flex flex-wrap -mx-1">
          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label required mb-1 font-bold text-xs">Mã khóa học</label>
            <input
              type="text"
              value={formState.code}
              onChange={(e) => setFormState((s) => ({ ...s, code: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label required mb-1 font-bold text-xs">Tên khóa học</label>
            <input
              type="text"
              value={formState.title}
              onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Danh mục sản phẩm</label>
            <select
              value={formState.productCategoryId}
              onChange={(e) => setFormState((s) => ({ ...s, productCategoryId: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.code})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Cấp độ JLPT</label>
            <select
              value={formState.levelCode}
              onChange={(e) => setFormState((s) => ({ ...s, levelCode: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              {COURSE_LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  Trình độ {lvl}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Giá bán (VND)</label>
            <input
              type="number"
              value={formState.price}
              onChange={(e) => setFormState((s) => ({ ...s, price: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Giá gốc (VND)</label>
            <input
              type="number"
              value={formState.originalPrice}
              onChange={(e) => setFormState((s) => ({ ...s, originalPrice: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-12 px-1 w-full mt-2">
            <label className="form-label mb-1 font-bold text-xs">Trạng thái xuất bản</label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isPublished}
                  onChange={(e) => setFormState((s) => ({ ...s, isPublished: e.target.checked }))}
                />
                Đã xuất bản (Published)
              </label>

              <label className="flex items-center gap-1 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isHot}
                  onChange={(e) => setFormState((s) => ({ ...s, isHot: e.target.checked }))}
                />
                Khóa học Hot
              </label>
            </div>
          </div>
        </div>
      </DaotaoHISModal>
    </div>
  );
}
