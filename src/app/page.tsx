import Link from "next/link";

const levels = [
  { name: "N5", label: "Nhập môn tiếng Nhật", tag: "Starter", desc: "Làm quen chữ cái, từ vựng cơ bản và các mẫu câu giao tiếp đầu tiên." },
  { name: "N4", label: "Củng cố nền tảng", tag: "Core", desc: "Mở rộng ngữ pháp, tăng khả năng đọc hiểu và bắt đầu luyện ngữ cảnh thực tế." },
  { name: "N3", label: "Trung cấp ứng dụng", tag: "Growth", desc: "Tăng cường nghe hiểu, đọc nhanh hơn và xử lý khối lượng kiến thức lớn hơn." },
  { name: "N2", label: "Nâng cao và luyện thi", tag: "Advanced", desc: "Hướng tới đọc hiểu sâu, vốn từ rộng hơn và khả năng xử lý đề ở cấp độ cao." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.10),transparent_26%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.08),transparent_22%),linear-gradient(180deg,#fbfffc_0%,#eef8f1_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">

        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-lime-500 text-sm font-black text-white shadow-md shadow-emerald-500/20">
              G
            </div>
            <span className="text-sm font-black tracking-tight text-slate-950">Gammar</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
            >
              Đăng nhập
            </Link>
            <Link
              href="/auth"
              className="rounded-full bg-gradient-to-r from-emerald-600 to-lime-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5"
            >
              Bắt đầu học
            </Link>
          </div>
        </header>

        <section className="mt-10 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-[42rem]">
            <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-white/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Nền tảng học online có AI hỗ trợ
            </p>
            <h1 className="mt-4 max-w-[14ch] text-3xl font-black leading-[1.05] tracking-tight text-slate-950 sm:text-4xl">
              Học tiếng Nhật bài bản, nâng cấp dần theo mục tiêu của bạn.
            </h1>
            <p className="mt-4 max-w-[40rem] text-sm leading-7 text-slate-600 sm:text-base">
              Gammar tập trung vào đào tạo trực tuyến với lộ trình rõ ràng từ N5 đến N2, kết hợp nội dung học, theo dõi tiến độ và các gói AI để tăng hiệu quả luyện tập.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/auth"
                className="rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5"
              >
                Bắt đầu học ngay
              </Link>
              <a
                href="#courses"
                className="rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Xem lộ trình khóa học
              </a>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-emerald-100/80 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-black text-slate-950">4</p>
                <p className="mt-1 text-xs font-semibold text-emerald-700">Cấp độ đào tạo</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">N5, N4, N3, N2 theo lộ trình liên tục.</p>
              </div>
              <div className="rounded-xl border border-emerald-100/80 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-black text-slate-950">AI</p>
                <p className="mt-1 text-xs font-semibold text-emerald-700">Hỗ trợ luyện tập</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">Tăng cường phản xạ học tập theo gói sử dụng.</p>
              </div>
              <div className="rounded-xl border border-emerald-100/80 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-black text-slate-950">SaaS</p>
                <p className="mt-1 text-xs font-semibold text-emerald-700">Thanh toán linh hoạt</p>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">Từ Free đến Pro và Max theo nhu cầu thực tế.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-10 h-24 w-24 rounded-full bg-emerald-200/60 blur-3xl" />
            <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-lime-200/50 blur-3xl" />
            <div className="rounded-2xl border border-emerald-100/80 bg-white/90 p-5 shadow-2xl shadow-emerald-950/10 backdrop-blur sm:p-6">
              <div className="grid gap-3">
                <div className="rounded-xl border border-emerald-100 bg-[#f4fbf5] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">Giới thiệu web</p>
                  <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950">Một hệ thống học, nhiều cách nâng cấp</h2>
                  <p className="mt-2 text-xs leading-6 text-slate-600">
                    Bắt đầu miễn phí để làm quen bài học, sau đó nâng cấp để mở rộng thời lượng và mức sử dụng AI theo nhịp học của bạn.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-emerald-700">Học trực tuyến</p>
                      <p className="mt-0.5 text-base font-black text-slate-950">Lộ trình rõ ràng từ N5 đến N2</p>
                    </div>
                    <div className="rounded-xl bg-emerald-100 px-2.5 py-1.5 text-xs font-bold text-emerald-800">Online</div>
                  </div>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold text-slate-950">Kiểm tra đầu vào</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">Xác định điểm bắt đầu phù hợp trước khi học.</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold text-slate-950">Theo dõi tiến độ</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">Biết rõ mình đang ở đâu trên lộ trình học.</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold text-slate-950">AI mở rộng theo gói</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">Dùng nhiều hơn ở Pro, tối đa hơn ở Max.</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-semibold text-slate-950">Học mọi lúc</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-600">Phù hợp với lịch học cá nhân và dài hạn.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="courses" className="mt-16">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Khóa học đang có</p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Lộ trình JLPT từ N5 đến N2</h2>
            </div>
            <p className="max-w-lg text-xs leading-5 text-slate-600 sm:text-sm">
              Mỗi cấp độ tập trung vào lượng kiến thức và mục tiêu khác nhau, giúp học viên học theo từng chặng rõ ràng thay vì học dàn trải.
            </p>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {levels.map((lv) => (
              <div key={lv.name} className="rounded-xl border border-emerald-100 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">{lv.name}</p>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">{lv.tag}</span>
                </div>
                <p className="mt-3 text-xl font-black text-slate-950">{lv.label}</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">{lv.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mt-16">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Phí học</p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950">Chọn gói sử dụng phù hợp</h2>
            </div>
            <p className="max-w-lg text-xs leading-5 text-slate-600 sm:text-sm">
              Học miễn phí để bắt đầu, nâng cấp Pro khi cần dùng AI thường xuyên hơn, hoặc Max nếu muốn khai thác AI ở mức tối đa.
            </p>
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Free</p>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-3xl font-black text-slate-950">0đ</span>
                <span className="pb-1 text-xs text-slate-500">/ hiện tại</span>
              </div>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Dành cho người mới bắt đầu muốn trải nghiệm nền tảng, làm quen khóa học và các tính năng cốt lõi.
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Mức dùng luyện học với AI cơ bản
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-[linear-gradient(180deg,#f6fff8_0%,#ebfff2_100%)] p-5 shadow-[0_20px_36px_rgba(16,185,129,0.10)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">Pro</p>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white">Phổ biến</span>
              </div>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-3xl font-black text-slate-950">119k</span>
                <span className="pb-1 text-xs text-slate-500">/ 1 tháng</span>
              </div>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Phù hợp cho học viên học đều mỗi tuần và cần dùng tính năng AI nhiều hơn so với Free.
              </p>
              <p className="mt-2 text-xs leading-5 font-semibold text-emerald-800">
                Mức dùng luyện học với AI cao hơn
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Max</p>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-3xl font-black text-slate-950">559k</span>
                <span className="pb-1 text-xs text-slate-500">/ 1 tháng</span>
              </div>
              <p className="mt-3 text-xs leading-6 text-slate-600">
                Dành cho người học nghiêm túc muốn khai thác AI ở mức cao nhất trong quá trình học tập.
              </p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                Mức dùng luyện với AI cao nhất
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-emerald-100/80 pt-8">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-lime-500 text-[10px] font-black text-white shadow-sm shadow-emerald-500/20">
                  G
                </div>
                <p className="text-xs font-black tracking-tight text-slate-950">Gammar</p>
              </div>
              <p className="mt-2 max-w-sm text-xs leading-6 text-slate-600">
                Website đào tạo trực tuyến tiếng Nhật theo mô hình SaaS, tập trung vào lộ trình học, cấp độ JLPT và hỗ trợ AI.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Khóa học</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                <li>N5 - Nhập môn</li>
                <li>N4 - Cơ bản</li>
                <li>N3 - Trung cấp</li>
                <li>N2 - Nâng cao</li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Tài khoản</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                <li><Link href="/auth" className="transition hover:text-emerald-700">Đăng nhập</Link></li>
                <li><Link href="/auth" className="transition hover:text-emerald-700">Đăng ký</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">Liên hệ</p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                <li>Email: support@gammar.vn</li>
                <li>Hotline: 0900 000 000</li>
                <li>Giờ làm việc: 8:00 - 17:30</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-4 pb-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Gammar Japanese Academy. All rights reserved.</p>
            <p>Đào tạo tiếng Nhật trực tuyến theo mô hình SaaS.</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
