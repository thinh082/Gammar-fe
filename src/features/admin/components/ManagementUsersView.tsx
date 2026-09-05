"use client";

import { useEffect, useMemo, useState } from "react";
import { getCharacters } from "@/services/api/profile-characters";
import { getAdminUsers, updateAdminUser } from "@/services/api/users";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import type {
  AdminUpdateUserRequest,
  AdminUserListItemResponse,
  ProfileCharacterDto,
  UserManagementFilters,
} from "@/shared/types/api";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

const STATUS_OPTIONS = [
  { label: "-- Tất cả trạng thái --", value: "" },
  { label: "Đang hoạt động", value: "active" },
  { label: "Tạm khóa", value: "inactive" },
  { label: "Bị chặn", value: "blocked" },
];

function formatDate(value?: string | null) {
  if (!value) return "Chưa có";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(parsed);
}

type UserEditFormState = {
  email: string;
  phone: string;
  status: string;
  fullName: string;
  avatarUrl: string;
  gender: string;
  location: string;
  profileCharacterId: string;
};

export function ManagementUsersView() {
  const [users, setUsers] = useState<AdminUserListItemResponse[]>([]);
  const [characters, setCharacters] = useState<ProfileCharacterDto[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState<UserManagementFilters>({
    keyword: "",
    status: "",
    gender: "",
    profileCharacterId: "",
    page: 1,
    pageSize: 10,
  });

  const [editingUser, setEditingUser] = useState<AdminUserListItemResponse | null>(null);
  const [formState, setFormState] = useState<UserEditFormState>({
    email: "",
    phone: "",
    status: "active",
    fullName: "",
    avatarUrl: "",
    gender: "",
    location: "",
    profileCharacterId: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getCharacters()
      .then((data) => setCharacters(data))
      .catch(() => showToast("error", "Không thể tải danh sách nhân vật AI"));
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getAdminUsers(filters);
      setUsers(data);
    } catch (err) {
      showToast("error", "Không thể tải danh sách người dùng");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const handleOpenEdit = (user: AdminUserListItemResponse) => {
    setEditingUser(user);
    setFormState({
      email: user.email || "",
      phone: user.phone || "",
      status: user.status || "active",
      fullName: user.fullName || "",
      avatarUrl: user.avatarUrl || "",
      gender: user.gender || "",
      location: user.location || "",
      profileCharacterId: user.profileCharacterId || "",
    });
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;
    setIsSaving(true);
    try {
      const req: AdminUpdateUserRequest = {
        phone: formState.phone,
        status: formState.status,
        fullName: formState.fullName,
        avatarUrl: formState.avatarUrl,
        gender: formState.gender,
        location: formState.location,
        profileCharacterId: formState.profileCharacterId,
      };
      await updateAdminUser(editingUser.id, req);
      showToast("success", "Cập nhật tài khoản thành công!");
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      showToast("error", "Cập nhật người dùng thất bại");
    } finally {
      setIsSaving(false);
    }
  };

  const columns: ColumnDef<AdminUserListItemResponse>[] = useMemo(
    () => [
      {
        header: "Họ Và Tên",
        cell: (row) => <span className="font-bold text-slate-900">{row.fullName || "Chưa đặt tên"}</span>,
      },
      {
        header: "Email",
        cell: (row) => <span className="font-mono text-slate-700">{row.email}</span>,
      },
      {
        header: "Số Điện Thoại",
        cell: (row) => <span className="font-mono text-slate-700">{row.phone || "Chưa đăng ký"}</span>,
      },
      {
        header: "Nhân Vật AI",
        cell: (row) => (
          <span className="badge bg-info-lt text-[10px] font-bold">
            {row.profileCharacterName || "Mặc định"}
          </span>
        ),
      },
      {
        header: "Ngày Tạo",
        cell: (row) => <span className="text-slate-600">{formatDate(row.createdAt)}</span>,
      },
      {
        header: "Trạng Thái",
        cell: (row) => <DaotaoHISBadge status={row.status} />,
      },
      {
        header: "Thao Tác",
        headerClassName: "text-center w-24",
        cell: (row) => (
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => handleOpenEdit(row)}
              className="btn btn-sm bg-white border border-slate-300 text-emerald-700 hover:bg-emerald-50 p-1 rounded"
              title="Chỉnh sửa (F4)"
            >
              <i className="ti ti-edit text-xs" /> Sửa
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleExportExcel = () => {
    const headers = ["Mã Học Viên", "Họ Và Tên", "Email", "Số Điện Thoại", "Trạng Thái", "Ngày Tham Gia"];
    const data = users.map((row) => [
      row.id,
      row.fullName || "Chưa cập nhật",
      row.email,
      row.phone || "Chưa cập nhật",
      row.status === "active" ? "Hoạt động" : row.status === "inactive" ? "Tạm khóa" : "Bị chặn",
      formatDate(row.createdAt),
    ]);
    exportToExcel(data, headers, "NguoiDung", "DanhSachNguoiDung");
    showToast("success", "Đã xuất danh sách tài khoản người dùng ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Học Viên", "Họ Và Tên", "Email", "Trạng Thái", "Ngày Tham Gia"];
    const data = users.map((row) => [
      row.id,
      row.fullName || "Chưa cập nhật",
      row.email,
      row.status === "active" ? "Hoạt động" : row.status === "inactive" ? "Tạm khóa" : "Bị chặn",
      formatDate(row.createdAt),
    ]);
    await exportToPdf("DANH SÁCH TÀI KHOẢN NGƯỜI DÙNG & HỌC VIÊN", headers, data, "DanhSachNguoiDung");
    showToast("success", "Đã xuất danh sách tài khoản người dùng ra file PDF (.pdf)");
  };

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={filters.keyword}
        onSearchChange={(val) => setFilters((f) => ({ ...f, keyword: val, page: 1 }))}
        searchPlaceholder="Mã, email, họ tên, SĐT..."
        customFields={[
          {
            id: "statusFilter",
            label: "Trạng thái tài khoản",
            type: "select",
            value: filters.status || "",
            onChange: (val) => setFilters((f) => ({ ...f, status: val, page: 1 })),
            options: STATUS_OPTIONS,
          },
        ]}
        onFilterSubmit={fetchUsers}
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-users text-emerald-600 text-base" />
              Quản Lý Người Dùng & Học Viên
            </h1>
            <p className="text-[11px] text-slate-500">Hiển thị {users.length} tài khoản trong cơ sở dữ liệu</p>
          </div>
        </div>

        <DaotaoHISTable
          columns={columns}
          data={users}
          loading={loading}
          totalCount={users.length}
          currentPage={filters.page || 1}
          pageSize={filters.pageSize || 10}
          onPageChange={(p) => setFilters((f) => ({ ...f, page: p }))}
        />
      </div>

      {/* Edit User Modal */}
      <DaotaoHISModal
        isOpen={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
        onSave={handleSaveUser}
        title={`Chỉnh Sửa Học Viên: ${editingUser?.email || ""}`}
        size="md"
        loading={isSaving}
      >
        <div className="row g-2 flex flex-wrap -mx-1">
          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label required mb-1 font-bold text-xs">Họ và tên</label>
            <input
              type="text"
              value={formState.fullName}
              onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2">
            <label className="form-label mb-1 font-bold text-xs">Số điện thoại</label>
            <input
              type="text"
              value={formState.phone}
              onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
              className="form-control form-control-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            />
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Trạng thái</label>
            <select
              value={formState.status}
              onChange={(e) => setFormState((s) => ({ ...s, status: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              <option value="active">Đang hoạt động</option>
              <option value="inactive">Tạm khóa</option>
              <option value="blocked">Bị chặn</option>
            </select>
          </div>

          <div className="col-md-6 px-1 w-1/2 mt-2">
            <label className="form-label mb-1 font-bold text-xs">Nhân vật AI luyện nói</label>
            <select
              value={formState.profileCharacterId}
              onChange={(e) => setFormState((s) => ({ ...s, profileCharacterId: e.target.value }))}
              className="form-select form-select-sm w-full border border-slate-300 p-1.5 rounded text-xs"
            >
              <option value="">-- Mặc định --</option>
              {characters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </DaotaoHISModal>
    </div>
  );
}
