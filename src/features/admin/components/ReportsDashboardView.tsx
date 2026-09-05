"use client";

import { useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { getAdminReportsOverview } from "@/services/api/admin";
import { showToast } from "@/shared/lib/toast-events";
import { exportToExcel, exportToPdf } from "@/shared/lib/export";
import type { AdminReportsOverviewResponse } from "@/shared/types/api";
import { ColumnDef, DaotaoHISTable } from "./ui/DaotaoHISTable";
import { DaotaoHISBadge } from "./ui/DaotaoHISBadge";
import { DaotaoHISModal } from "./ui/DaotaoHISModal";
import { DaotaoHISSideFilter } from "./ui/DaotaoHISSideFilter";

export type ReportItem = {
  id: string;
  code: string;
  title: string;
  category: string;
  tabKey: string;
  targetUnit: string;
  updatedAt: string;
  status: string;
  description: string;
};

const OFFICIAL_REPORTS: ReportItem[] = [
  {
    id: "rep-01",
    code: "MAU-01",
    title: "Báo cáo Thống kê Học viên & Kết quả Đào tạo",
    category: "Sở GD&ĐT",
    tabKey: "so-gddt",
    targetUnit: "Phòng Giáo dục Thường xuyên - Sở GD&ĐT",
    updatedAt: "14/07/2026",
    status: "published",
    description: "Thống kê danh sách học viên theo trình độ N5-N1, kết quả đánh giá xếp loại nộp Sở GD&ĐT 6 tháng/năm.",
  },
  {
    id: "rep-02",
    code: "MAU-02",
    title: "Báo cáo Doanh thu Đào tạo & Thu Học phí VNPAY",
    category: "Tài Chính",
    tabKey: "doanh-thu",
    targetUnit: "Bộ phận Kế toán / Thuế / Ban Giám Đốc",
    updatedAt: "13/07/2026",
    status: "published",
    description: "Tổng hợp mã giao dịch VNPAY, mã đơn hàng, học phí đã thanh toán và lịch sử đối soát ngân hàng.",
  },
  {
    id: "rep-03",
    code: "MAU-03",
    title: "Báo cáo Tiến độ Học tập & Chuyên cần Chi tiết",
    category: "Học Viên",
    tabKey: "tien-do",
    targetUnit: "Giáo viên Chủ nhiệm / Phụ huynh học viên",
    updatedAt: "12/07/2026",
    status: "published",
    description: "Chi tiết % hoàn thành bài học, lượt tương tác với AI Speaking và điểm thi thử JLPT gần nhất của học viên.",
  },
  {
    id: "rep-04",
    code: "MAU-04",
    title: "Báo cáo Thống kê Chất lượng & Đánh giá Khóa học",
    category: "Chất Lượng",
    tabKey: "chat-luong",
    targetUnit: "Ban Giám đốc & Hội đồng Học thuật",
    updatedAt: "10/07/2026",
    status: "published",
    description: "Đánh giá xếp hạng 5 sao từ học viên, tỷ lệ hoàn thành trung bình và hiệu quả tuyển sinh các khóa JLPT.",
  },
];

export function ReportsDashboardView() {
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "";

  const [keyword, setKeyword] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [previewingReport, setPreviewingReport] = useState<ReportItem | null>(null);
  const [beOverview, setBeOverview] = useState<AdminReportsOverviewResponse | null>(null);

  useEffect(() => {
    getAdminReportsOverview()
      .then((data) => setBeOverview(data))
      .catch(() => null);
  }, []);

  useEffect(() => {
    if (currentTab === "so-gddt") setCategoryFilter("Sở GD&ĐT");
    else if (currentTab === "doanh-thu") setCategoryFilter("Tài Chính");
    else if (currentTab === "tien-do") setCategoryFilter("Học Viên");
    else if (currentTab === "chat-luong") setCategoryFilter("Chất Lượng");
    else setCategoryFilter("");
  }, [currentTab]);

  const filtered = useMemo(() => {
    return OFFICIAL_REPORTS.filter((r) => {
      const matchKey =
        !keyword ||
        r.code.toLowerCase().includes(keyword.toLowerCase()) ||
        r.title.toLowerCase().includes(keyword.toLowerCase()) ||
        r.targetUnit.toLowerCase().includes(keyword.toLowerCase());
      const matchCat = !categoryFilter || r.category === categoryFilter;
      return matchKey && matchCat;
    });
  }, [keyword, categoryFilter]);

  const getReportData = (reportTitleOrCode?: string) => {
    let title = "Báo cáo Tổng hợp Biểu mẫu";
    let headers: string[] = [];
    let data: any[][] = [];
    let fileName = "BaoCaoTongHopBieuMau";

    const targetCode = OFFICIAL_REPORTS.find(
      (r) => r.title === reportTitleOrCode || r.code === reportTitleOrCode
    )?.code || "";

    if (targetCode === "MAU-01") {
      title = "Báo cáo Thống kê Học viên & Kết quả Đào tạo";
      headers = ["STT", "Mã Học Viên", "Họ Và Tên", "Ngày Sinh", "Khóa Học Đăng Ký", "Giờ Thực Học", "Xếp Loại Đánh Giá"];
      data = [
        ["1", "HV-2026-001", "Nguyễn Văn An", "15/04/2002", "Khóa JLPT N5", "120 giờ", "Đạt - Cấp chứng chỉ N5"],
        ["2", "HV-2026-002", "Trần Phương Thanh", "20/09/2001", "Khóa JLPT N4", "140 giờ", "Đạt - Cấp chứng chỉ N4"],
        ["3", "HV-2026-003", "Lê Minh Cường", "10/12/2003", "Khóa JLPT N3", "110 giờ", "Đạt - Cấp chứng chỉ N3"]
      ];
      fileName = "BaoCaoHocVien_MAU01";
    } else if (targetCode === "MAU-02") {
      title = "Báo cáo Doanh thu Đào tạo & Thu Học phí VNPAY";
      headers = ["STT", "Mã Giao Dịch VNPAY", "Khách Hàng", "Nội Dung Thanh Toán", "Số Tiền", "Trạng Thái Đối Soát"];
      data = [
        ["1", "VNP-84729102", "Nguyễn Văn An", "Học phí Khóa JLPT N5", "1.290.000 đ", "Thành công (Paid)"],
        ["2", "VNP-84729103", "Trần Thị Bình", "Học phí Khóa JLPT N4", "1.890.000 đ", "Thành công (Paid)"],
        ["3", "VNP-84729104", "Lê Minh Cường", "Học phí Khóa JLPT N3", "1.650.000 đ", "Thành công (Paid)"]
      ];
      fileName = "BaoCaoDoanhThuVNPAY_MAU02";
    } else if (targetCode === "MAU-03") {
      title = "Báo cáo Tiến độ học tập của Học viên";
      headers = ["STT", "Mã Học Viên", "Họ Và Tên", "Bài Học Hiện Tại", "Tiến Độ", "Điểm Thi Thử Gần Nhất"];
      data = [
        ["1", "HV-2026-001", "Nguyễn Văn An", "Bài 1 - Giới thiệu mẫu câu cơ bản", "45.5%", "165/180 điểm (Đạt N5)"],
        ["2", "HV-2026-002", "Trần Phương Thanh", "Bài 15 - Ngữ pháp N4 nâng cao", "100.0%", "172/180 điểm (Đạt N4)"]
      ];
      fileName = "BaoCaoTienDoHocVien_MAU03";
    } else if (targetCode === "MAU-04") {
      title = "Báo cáo Đánh giá Chất lượng Đào tạo";
      headers = ["STT", "Tên Khóa Học", "Số Lượt Đánh Giá", "Điểm Trung Bình", "Tỷ Lệ Học Hoàn Thành"];
      data = [
        ["1", "Khóa JLPT N5", "5,999 lượt", "4.9 / 5.0", "92.4%"],
        ["2", "Khóa JLPT N4", "4,280 lượt", "4.8 / 5.0", "88.6%"]
      ];
      fileName = "BaoCaoChatLuongDaoTao_MAU04";
    } else {
      title = "Danh sách Biểu mẫu Báo cáo Chuyên môn";
      headers = ["Mã Mẫu", "Tên Báo Cáo Chuyên Môn", "Phân Loại", "Nơi Nhận Báo Cáo", "Ngày Cập Nhật", "Trạng Thái"];
      data = filtered.map((r) => [
        r.code,
        r.title,
        r.category,
        r.targetUnit,
        r.updatedAt,
        r.status === "published" ? "Đã xuất bản" : "Bản nháp",
      ]);
      fileName = "DanhSachBieuMauBaoCao";
    }

    return { title, headers, data, fileName };
  };

  const handleExportExcel = (reportTitleOrCode?: string) => {
    const { title, headers, data, fileName } = getReportData(reportTitleOrCode);
    exportToExcel(data, headers, "BaoCao", fileName);
    showToast("success", `Đã xuất ${title} ra file Excel (.xlsx) thành công!`);
  };

  const handleExportPdf = async (reportTitleOrCode?: string) => {
    const { title, headers, data, fileName } = getReportData(reportTitleOrCode);
    await exportToPdf(title.toUpperCase(), headers, data, fileName);
    showToast("success", `Đã xuất ${title} ra file PDF (.pdf) thành công!`);
  };

  const columns: ColumnDef<ReportItem>[] = useMemo(
    () => [
      {
        header: "Mã Mẫu",
        cell: (r) => <span className="font-mono font-bold text-slate-800">{r.code}</span>,
      },
      {
        header: "Tên Báo Cáo Chuyên Môn",
        cell: (r) => (
          <div>
            <p className="font-bold text-slate-900">{r.title}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">{r.description}</p>
            <p className="text-[10px] font-semibold text-emerald-700 mt-0.5">Nơi nhận: {r.targetUnit}</p>
          </div>
        ),
      },
      {
        header: "Phân Loại",
        cell: (r) => (
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
            {r.category}
          </span>
        ),
      },
      {
        header: "Cập Nhật",
        cell: (r) => <span className="font-semibold text-slate-600">{r.updatedAt}</span>,
      },
      {
        header: "Trạng Thái",
        cell: (r) => <DaotaoHISBadge status={r.status === "published" ? "published" : "draft"} label="Sẵn sàng xuất" />,
      },
      {
        header: "Thao Tác File",
        headerClassName: "text-center w-56",
        cell: (r) => (
          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setPreviewingReport(r)}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-100"
              title="Xem trước dữ liệu báo cáo"
            >
              <i className="ti ti-eye text-sm text-slate-600" />
              <span>Xem thử</span>
            </button>

            <button
              type="button"
              onClick={() => handleExportExcel(r.title)}
              className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-1 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700"
              title="Xuất file Excel (.xlsx)"
            >
              <i className="ti ti-file-spreadsheet text-sm" />
              <span>Excel</span>
            </button>

            <button
              type="button"
              onClick={() => handleExportPdf(r.title)}
              className="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-1 text-xs font-bold text-white shadow-xs transition hover:bg-red-700"
              title="Xuất file PDF (.pdf)"
            >
              <i className="ti ti-file-type-pdf text-sm" />
              <span>PDF</span>
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="flex flex-col lg:flex-row items-start gap-4">
      {/* Left Filter Sidebar */}
      <DaotaoHISSideFilter
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="Tên báo cáo, mã mẫu..."
        showDateFilter={true}
        fromDate={fromDate}
        onFromDateChange={setFromDate}
        toDate={toDate}
        onToDateChange={setToDate}
        customFields={[
          {
            id: "categoryFilter",
            label: "Phân loại báo cáo",
            type: "select",
            value: categoryFilter,
            onChange: setCategoryFilter,
            options: [
              { label: "-- Tất cả phân loại --", value: "" },
              { label: "Sở GD&ĐT", value: "Sở GD&ĐT" },
              { label: "Tài Chính", value: "Tài Chính" },
              { label: "Học Viên", value: "Học Viên" },
              { label: "Chất Lượng", value: "Chất Lượng" },
            ],
          },
        ]}
        onFilterSubmit={() => showToast("success", "Đã cập nhật bộ lọc báo cáo")}
        onExportExcel={() => handleExportExcel()}
        onExportPdf={() => handleExportPdf()}
      />

      {/* Right Data Grid Panel */}
      <div className="flex-1 min-w-0 space-y-3 w-full">
        {/* Title Header Card */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
          <div>
            <h1 className="text-sm font-black tracking-tight text-slate-900 flex items-center gap-2">
              <i className="ti ti-chart-bar text-emerald-600 text-base" />
              Trung Tâm Xuất Báo Cáo Chuyên Nghiệp (Gammar Report Center)
            </h1>
            <p className="text-[11px] text-slate-500">
              Tổng hợp biểu mẫu báo cáo nộp Sở GD&ĐT và quản lý vận hành trung tâm ngoại ngữ
              {beOverview ? ` • Đã kết nối CSDL Backend (${beOverview.sections.length} mục dữ liệu)` : ""}
            </p>
          </div>
        </div>

        {/* Tab Category Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs text-xs font-bold text-slate-700">
          <button
            type="button"
            onClick={() => setCategoryFilter("")}
            className={`rounded-lg px-3 py-1.5 transition ${
              categoryFilter === "" ? "bg-[#005bb5] text-white shadow-xs" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            Tất cả mẫu báo cáo ({OFFICIAL_REPORTS.length})
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter("Sở GD&ĐT")}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 transition ${
              categoryFilter === "Sở GD&ĐT" ? "bg-[#005bb5] text-white shadow-xs" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <span>🏛️ Báo cáo nộp Sở GD&ĐT</span>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter("Tài Chính")}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 transition ${
              categoryFilter === "Tài Chính" ? "bg-[#005bb5] text-white shadow-xs" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <span>💳 Báo cáo Doanh thu VNPAY</span>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter("Học Viên")}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 transition ${
              categoryFilter === "Học Viên" ? "bg-[#005bb5] text-white shadow-xs" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <span>🎓 Tiến độ & Chuyên cần</span>
          </button>

          <button
            type="button"
            onClick={() => setCategoryFilter("Chất Lượng")}
            className={`flex items-center gap-1 rounded-lg px-3 py-1.5 transition ${
              categoryFilter === "Chất Lượng" ? "bg-[#005bb5] text-white shadow-xs" : "hover:bg-slate-100 text-slate-600"
            }`}
          >
            <span>🌟 Đánh giá Chất lượng</span>
          </button>
        </div>

        {/* Data Table */}
        <DaotaoHISTable columns={columns} data={filtered} totalCount={filtered.length} />
      </div>

      {/* Preview Modal for Reports */}
      <DaotaoHISModal
        isOpen={Boolean(previewingReport)}
        onClose={() => setPreviewingReport(null)}
        onSave={() => {
          if (previewingReport) handleExportExcel(previewingReport.title);
          setPreviewingReport(null);
        }}
        saveLabel="Tải xuống Excel (.xlsx)"
        title={`Xem Trước Dữ Liệu: ${previewingReport?.code} - ${previewingReport?.title}`}
        size="lg"
      >
        {previewingReport && (
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs text-slate-700 gap-3">
              <div className="space-y-1">
                <p>
                  <span className="font-bold text-slate-900">Mã biểu mẫu:</span> {previewingReport.code}
                </p>
                <p>
                  <span className="font-bold text-slate-900">Nơi nhận báo cáo:</span> {previewingReport.targetUnit}
                </p>
                <p>
                  <span className="font-bold text-slate-900">Thời gian chốt dữ liệu:</span> {fromDate || "01/01/2026"} ➔ {toDate || "14/07/2026"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => handleExportExcel(previewingReport.title)}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
                >
                  <i className="ti ti-file-spreadsheet text-sm" />
                  <span>Excel (.xlsx)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExportPdf(previewingReport.title)}
                  className="flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-red-700 transition"
                >
                  <i className="ti ti-file-type-pdf text-sm" />
                  <span>PDF (.pdf)</span>
                </button>
              </div>
            </div>

            {/* Customized Table Preview Data per Report Code */}
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              {previewingReport.code === "MAU-01" ? (
                /* Mẫu 01: Nộp Sở GD&ĐT */
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="p-2 border-r text-center">STT</th>
                      <th className="p-2 border-r">Mã Học Viên</th>
                      <th className="p-2 border-r">Họ Và Tên</th>
                      <th className="p-2 border-r">Ngày Sinh</th>
                      <th className="p-2 border-r">Khóa Học Đăng Ký</th>
                      <th className="p-2 border-r text-center">Giờ Thực Học</th>
                      <th className="p-2">Xếp Loại Đánh Giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-2 border-r text-center font-bold">1</td>
                      <td className="p-2 border-r font-mono">HV-2026-001</td>
                      <td className="p-2 border-r font-bold">Nguyễn Văn An</td>
                      <td className="p-2 border-r">15/04/2002</td>
                      <td className="p-2 border-r font-medium">Khóa JLPT N5</td>
                      <td className="p-2 border-r text-center font-bold">120 giờ</td>
                      <td className="p-2 text-emerald-700 font-bold">Đạt - Cấp chứng chỉ N5</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">2</td>
                      <td className="p-2 border-r font-mono">HV-2026-002</td>
                      <td className="p-2 border-r font-bold">Trần Phương Thanh</td>
                      <td className="p-2 border-r">20/09/2001</td>
                      <td className="p-2 border-r font-medium">Khóa JLPT N4</td>
                      <td className="p-2 border-r text-center font-bold">140 giờ</td>
                      <td className="p-2 text-emerald-700 font-bold">Đạt - Cấp chứng chỉ N4</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">3</td>
                      <td className="p-2 border-r font-mono">HV-2026-003</td>
                      <td className="p-2 border-r font-bold">Lê Minh Cường</td>
                      <td className="p-2 border-r">10/12/2003</td>
                      <td className="p-2 border-r font-medium">Khóa JLPT N3</td>
                      <td className="p-2 border-r text-center font-bold">110 giờ</td>
                      <td className="p-2 text-emerald-700 font-bold">Đạt - Cấp chứng chỉ N3</td>
                    </tr>
                  </tbody>
                </table>
              ) : previewingReport.code === "MAU-02" ? (
                /* Mẫu 02: Doanh thu VNPAY */
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="p-2 border-r text-center">STT</th>
                      <th className="p-2 border-r">Mã Giao Dịch VNPAY</th>
                      <th className="p-2 border-r">Khách Hàng</th>
                      <th className="p-2 border-r">Nội Dung Thanh Toán</th>
                      <th className="p-2 border-r text-right">Số Tiền (VND)</th>
                      <th className="p-2 text-center">Trạng Thái Đối Soát</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-2 border-r text-center font-bold">1</td>
                      <td className="p-2 border-r font-mono font-bold">VNP-84729102</td>
                      <td className="p-2 border-r font-bold">Nguyễn Văn An</td>
                      <td className="p-2 border-r">Học phí Khóa JLPT N5</td>
                      <td className="p-2 border-r text-right font-bold text-slate-900">1.290.000 đ</td>
                      <td className="p-2 text-center text-emerald-700 font-bold">Thành công (Paid)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">2</td>
                      <td className="p-2 border-r font-mono font-bold">VNP-84729103</td>
                      <td className="p-2 border-r font-bold">Trần Thị Bình</td>
                      <td className="p-2 border-r">Học phí Khóa JLPT N4</td>
                      <td className="p-2 border-r text-right font-bold text-slate-900">1.890.000 đ</td>
                      <td className="p-2 text-center text-emerald-700 font-bold">Thành công (Paid)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">3</td>
                      <td className="p-2 border-r font-mono font-bold">VNP-84729104</td>
                      <td className="p-2 border-r font-bold">Lê Minh Cường</td>
                      <td className="p-2 border-r">Học phí Khóa JLPT N3</td>
                      <td className="p-2 border-r text-right font-bold text-slate-900">1.650.000 đ</td>
                      <td className="p-2 text-center text-emerald-700 font-bold">Thành công (Paid)</td>
                    </tr>
                  </tbody>
                </table>
              ) : previewingReport.code === "MAU-03" ? (
                /* Mẫu 03: Tiến độ học viên */
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="p-2 border-r text-center">STT</th>
                      <th className="p-2 border-r">Mã Học Viên</th>
                      <th className="p-2 border-r">Họ Và Tên</th>
                      <th className="p-2 border-r">Bài Học Hiện Tại</th>
                      <th className="p-2 border-r text-center">% Tiến Độ</th>
                      <th className="p-2 text-center">Điểm Thi Thử Gần Nhất</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-2 border-r text-center font-bold">1</td>
                      <td className="p-2 border-r font-mono">HV-2026-001</td>
                      <td className="p-2 border-r font-bold">Nguyễn Văn An</td>
                      <td className="p-2 border-r">Bài 1 - Giới thiệu mẫu câu cơ bản</td>
                      <td className="p-2 border-r text-center font-bold text-emerald-700">45.5%</td>
                      <td className="p-2 text-center font-bold text-slate-900">165/180 điểm (Đạt N5)</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">2</td>
                      <td className="p-2 border-r font-mono">HV-2026-002</td>
                      <td className="p-2 border-r font-bold">Trần Phương Thanh</td>
                      <td className="p-2 border-r">Bài 15 - Ngữ pháp N4 nâng cao</td>
                      <td className="p-2 border-r text-center font-bold text-emerald-700">100.0%</td>
                      <td className="p-2 text-center font-bold text-slate-900">172/180 điểm (Đạt N4)</td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                /* Mẫu 04: Đánh giá chất lượng */
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-200">
                    <tr>
                      <th className="p-2 border-r text-center">STT</th>
                      <th className="p-2 border-r">Tên Khóa Học</th>
                      <th className="p-2 border-r text-center">Số Lượt Đánh Giá</th>
                      <th className="p-2 border-r text-center">Điểm Trung Bình (Rating)</th>
                      <th className="p-2 text-center">Tỷ Lệ Học Hoàn Thành</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="p-2 border-r text-center font-bold">1</td>
                      <td className="p-2 border-r font-bold text-slate-900">Khóa JLPT N5</td>
                      <td className="p-2 border-r text-center font-bold">5,999 lượt</td>
                      <td className="p-2 border-r text-center font-bold text-amber-600">⭐ 4.9 / 5.0</td>
                      <td className="p-2 text-center font-bold text-emerald-700">92.4%</td>
                    </tr>
                    <tr>
                      <td className="p-2 border-r text-center font-bold">2</td>
                      <td className="p-2 border-r font-bold text-slate-900">Khóa JLPT N4</td>
                      <td className="p-2 border-r text-center font-bold">4,280 lượt</td>
                      <td className="p-2 border-r text-center font-bold text-amber-600">⭐ 4.8 / 5.0</td>
                      <td className="p-2 text-center font-bold text-emerald-700">88.6%</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </DaotaoHISModal>
    </div>
  );
}
