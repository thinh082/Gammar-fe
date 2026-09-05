"use client";

import { useMemo, useState } from "react";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import { showToast } from "@/shared/lib/toast-events";
import { AdminDataGrid, ColumnDef } from "./ui/AdminDataGrid";
import { AdminFilterToolbar } from "./ui/AdminFilterToolbar";
import { AdminModal } from "./ui/AdminModal";
import { AdminStatusBadge } from "./ui/AdminStatusBadge";

export type OrderModel = {
  id: string;
  orderCode: string;
  userEmail: string;
  userName: string;
  courseTitle: string;
  amount: number;
  provider: string;
  status: "pending" | "paid" | "failed" | "cancelled";
  createdAt: string;
  vnpTxnRef?: string;
};

const MOCK_ORDERS: OrderModel[] = [
  {
    id: "ord-1",
    orderCode: "CO-20260713-001",
    userEmail: "nguyenvanan@gmail.com",
    userName: "Nguyễn Văn An",
    courseTitle: "Khoá JLPT N5 - Tiếng Nhật Nhập Môn",
    amount: 1290000,
    provider: "VNPAY Sandbox",
    status: "paid",
    createdAt: "13/07/2026 10:15",
    vnpTxnRef: "VNP20260713001",
  },
  {
    id: "ord-2",
    orderCode: "CO-20260713-002",
    userEmail: "phuongthanh@gmail.com",
    userName: "Trần Phương Thanh",
    courseTitle: "Khoá JLPT N4 - Tăng Tốc Sơ Cấp",
    amount: 1890000,
    provider: "VNPAY Sandbox",
    status: "paid",
    createdAt: "13/07/2026 11:30",
    vnpTxnRef: "VNP20260713002",
  },
  {
    id: "ord-3",
    orderCode: "CO-20260713-003",
    userEmail: "leminhcuong@gmail.com",
    userName: "Lê Minh Cường",
    courseTitle: "Khoá JLPT N3 - Bứt Phá Trung Cấp",
    amount: 1650000,
    provider: "VNPAY Sandbox",
    status: "pending",
    createdAt: "13/07/2026 12:05",
    vnpTxnRef: "VNP20260713003",
  },
  {
    id: "ord-4",
    orderCode: "CO-20260712-004",
    userEmail: "phamquocdung@gmail.com",
    userName: "Phạm Quốc Dũng",
    courseTitle: "Khoá JLPT N2 - Luyện Thi Chuyên Sâu",
    amount: 2940000,
    provider: "VNPAY Sandbox",
    status: "failed",
    createdAt: "12/07/2026 16:45",
    vnpTxnRef: "VNP20260712004",
  },
  {
    id: "ord-5",
    orderCode: "CO-20260711-005",
    userEmail: "hoangmai@gmail.com",
    userName: "Hoàng Thị Mai",
    courseTitle: "Khoá JLPT N1 - Chinh Phục Đỉnh Cao",
    amount: 3290000,
    provider: "VNPAY Sandbox",
    status: "paid",
    createdAt: "11/07/2026 09:20",
    vnpTxnRef: "VNP20260711005",
  },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
}

export function ManagementOrdersView() {
  const [orders, setOrders] = useState<OrderModel[]>(MOCK_ORDERS);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderModel | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      const matchKey =
        !keyword ||
        ord.orderCode.toLowerCase().includes(keyword.toLowerCase()) ||
        ord.userEmail.toLowerCase().includes(keyword.toLowerCase()) ||
        ord.userName.toLowerCase().includes(keyword.toLowerCase());
      const matchStatus = !statusFilter || ord.status === statusFilter;
      return matchKey && matchStatus;
    });
  }, [orders, keyword, statusFilter]);

  const columns: ColumnDef<OrderModel>[] = useMemo(
    () => [
      {
        header: "Mã Đơn Hàng",
        cell: (row) => (
          <div>
            <span className="font-mono font-bold text-slate-900">{row.orderCode}</span>
            <p className="text-[10px] text-slate-500 font-mono">TxnRef: {row.vnpTxnRef || "N/A"}</p>
          </div>
        ),
      },
      {
        header: "Học Viên",
        cell: (row) => (
          <div>
            <p className="font-bold text-slate-900">{row.userName}</p>
            <p className="text-[11px] text-slate-500">{row.userEmail}</p>
          </div>
        ),
      },
      {
        header: "Khóa Học Regist",
        cell: (row) => <span className="font-semibold text-slate-700">{row.courseTitle}</span>,
      },
      {
        header: "Số Tiền",
        cell: (row) => <span className="font-black text-slate-900">{formatCurrency(row.amount)}</span>,
      },
      {
        header: "Cổng Thanh Toán",
        cell: (row) => (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
            <i className="ti ti-credit-card text-xs" /> {row.provider}
          </span>
        ),
      },
      {
        header: "Trạng Thái",
        cell: (row) => <AdminStatusBadge status={row.status} />,
      },
      {
        header: "Thao Tác",
        headerClassName: "text-center w-24",
        cell: (row) => (
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => setSelectedOrder(row)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-emerald-600 hover:bg-emerald-50 shadow-xs transition"
              title="Xem chi tiết đơn hàng"
            >
              <i className="ti ti-eye text-sm" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const handleExportExcel = () => {
    const headers = ["Mã Đơn Hàng", "Mã GD VNPAY", "Người Mua", "Email", "Khóa Học", "Số Tiền", "Cổng Thanh Toán", "Trạng Thái", "Ngày Tạo"];
    const data = filteredOrders.map((row) => [
      row.orderCode,
      row.vnpTxnRef || "",
      row.userName,
      row.userEmail,
      row.courseTitle,
      formatCurrency(row.amount),
      row.provider,
      row.status.toUpperCase(),
      row.createdAt,
    ]);
    exportToExcel(data, headers, "DonHang", "DanhSachDonHang");
    showToast("success", "Đã xuất báo cáo đơn hàng ra file Excel (.xlsx)");
  };

  const handleExportPdf = async () => {
    const headers = ["Mã Đơn", "Người Mua", "Khóa Học", "Số Tiền", "Trạng Thái", "Ngày Tạo"];
    const data = filteredOrders.map((row) => [
      row.orderCode,
      row.userName,
      row.courseTitle,
      formatCurrency(row.amount),
      row.status.toUpperCase(),
      row.createdAt,
    ]);
    await exportToPdf("BÁO CÁO ĐƠN HÀNG VÀ GIAO DỊCH VNPAY", headers, data, "DanhSachDonHang");
    showToast("success", "Đã xuất báo cáo đơn hàng ra file PDF (.pdf)");
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h1 className="text-xl font-black text-slate-900">Quản Lý Đơn Hàng & VNPAY Transactions</h1>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Theo dõi đơn hàng mua khóa học, trạng thái giao dịch VNPAY Sandbox, IPN callback & lịch sử thanh toán.
        </p>
      </div>

      {/* Filter Toolbar DaotaoHIS UI */}
      <AdminFilterToolbar
        searchValue={keyword}
        onSearchChange={setKeyword}
        placeholder="Tìm kiếm Mã đơn hàng, Email, Tên học viên..."
        onExportExcel={handleExportExcel}
        onExportPdf={handleExportPdf}
        filters={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-800 shadow-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="paid">Đã thanh toán (Paid)</option>
            <option value="pending">Chờ xử lý (Pending)</option>
            <option value="failed">Thất bại (Failed)</option>
          </select>
        }
      />

      {/* Main Data Grid Table */}
      <AdminDataGrid
        columns={columns}
        data={filteredOrders}
        totalCount={filteredOrders.length}
        currentPage={1}
        pageSize={10}
      />

      {/* Order Detail Modal Form */}
      <AdminModal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Chi Tiết Đơn Hàng VNPAY: ${selectedOrder?.orderCode || ""}`}
        size="md"
      >
        {selectedOrder && (
          <div className="space-y-3">
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200 space-y-1.5">
              <p className="flex justify-between">
                <span className="text-slate-500">Mã Đơn Hàng:</span>
                <strong className="font-mono text-slate-900">{selectedOrder.orderCode}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Mã Giao Dịch VNPAY:</span>
                <strong className="font-mono text-slate-900">{selectedOrder.vnpTxnRef}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Học Viên:</span>
                <strong className="text-slate-900">{selectedOrder.userName} ({selectedOrder.userEmail})</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Khóa Học:</span>
                <strong className="text-emerald-700">{selectedOrder.courseTitle}</strong>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-500">Số Tiền Thanh Toán:</span>
                <strong className="text-slate-900 text-sm font-black">{formatCurrency(selectedOrder.amount)}</strong>
              </p>
              <p className="flex justify-between items-center pt-2 border-t border-slate-200">
                <span className="text-slate-500">Trạng Thái Đơn:</span>
                <AdminStatusBadge status={selectedOrder.status} />
              </p>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
