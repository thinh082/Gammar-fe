"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import owlMascot from "../../assets/ChatGPT Image 21_47_43 8 thg 6, 2026.png";
import prompt1Image from "../../assets/prompt1.png";
import prompt2Image from "../../assets/prompt2.png";
import studentOneImage from "../../assets/hv1.jpeg";
import studentTwoImage from "../../assets/hv2.jpeg";
import studentThreeImage from "../../assets/hv3.jpeg";
import sec2Image from "../../assets/sec2.png";
import teacherOneImage from "../../assets/gv/gv1.jpg";
import teacherTwoImage from "../../assets/gv/gv2.jpg";
import teacherThreeImage from "../../assets/gv/gv3.jpg";
import teacherFourImage from "../../assets/gv/gv4.jpg";
import teacherFiveImage from "../../assets/gv/gv5.png";
import kg1Image from "../../assets/kg/1.jpg";
import kg2Image from "../../assets/kg/2.jpg";
import kg3Image from "../../assets/kg/3.jpg";
import kg4Image from "../../assets/kg/4.jpg";
import kg5Image from "../../assets/kg/5.jpg";
import kg6Image from "../../assets/kg/6.jpg";
import kg7Image from "../../assets/kg/7.jpg";
import kg8Image from "../../assets/kg/8.jpg";
import testimonials from "@/features/landing/constants/testimonials.json";
import { PublicSiteLayout } from "@/shared/components/layout/PublicSiteLayout";
const heroSlides = [
  { src: prompt1Image, alt: "Gammar learning interface preview one" },
  { src: prompt2Image, alt: "Gammar learning interface preview two" },
];

const kgSlides = [
  { src: kg1Image, alt: "Gammar course gallery 1" },
  { src: kg2Image, alt: "Gammar course gallery 2" },
  { src: kg3Image, alt: "Gammar course gallery 3" },
  { src: kg4Image, alt: "Gammar course gallery 4" },
  { src: kg5Image, alt: "Gammar course gallery 5" },
  { src: kg6Image, alt: "Gammar course gallery 6" },
  { src: kg7Image, alt: "Gammar course gallery 7" },
  { src: kg8Image, alt: "Gammar course gallery 8" },
];
type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  content: string;
  imageKey: string;
};

type TeacherItem = {
  id: string;
  name: string;
  title: string;
  summary: string;
  bullets: string[];
  imageKey: string;
  accent: string;
};

type NewsItem = {
  date: string;
  title: string;
};
const teacherProfiles: TeacherItem[] = [
  {
    id: "nguyen-van-dung",
    name: "Nguyễn Văn Dũng",
    title: "Giám đốc CTCP DUNGMORI",
    summary: "Định hướng chương trình học và chất lượng đào tạo cho hệ thống tiếng Nhật trực tuyến.",
    bullets: [
      "Cử nhân khoa Giáo dục, Đại học Nhật Bản (日本大学).",
      "Đạt học bổng Mitsubishi.",
      "Phụ trách xây dựng lộ trình học từ nền tảng đến luyện thi JLPT.",
    ],
    imageKey: "gv1",
    accent: "Tâm huyết",
  },
  {
    id: "pham-minh-ha",
    name: "Phạm Minh Hà",
    title: "Giảng viên ngữ pháp và đọc hiểu",
    summary: "Đồng hành cùng học viên ở giai đoạn xây nền, giúp học ngữ pháp theo hướng dễ hiểu và dễ áp dụng.",
    bullets: [
      "Thiết kế bài giảng ngắn, dễ theo dõi trên website.",
      "Giải thích ngữ pháp theo ngữ cảnh giao tiếp và đề thi.",
      "Theo sát tiến độ của học viên mới bắt đầu.",
    ],
    imageKey: "gv2",
    accent: "Rõ ràng",
  },
  {
    id: "dan-hoang-nghia",
    name: "Đan Hoàng Nghĩa",
    title: "Phó giám đốc CTCP DUNGMORI",
    summary: "Phụ trách nội dung chuyên sâu và chiến lược học cho nhóm học viên luyện thi JLPT cấp cao.",
    bullets: [
      "Cử nhân Luật Đại học Aomori Chuo.",
      "Đạt học bổng toàn phần của Tập đoàn Tokyo Marine cho hệ thạc sĩ KHTT Đại học Quốc gia Nagoya.",
      "Từng đạt 60/60 Từ vựng, 60/60 Đọc hiểu, 60/60 Nghe hiểu trình độ JLPT N1.",
    ],
    imageKey: "gv3",
    accent: "Đa dạng",
  },
  {
    id: "le-thu-trang",
    name: "Lê Thu Trang",
    title: "Giảng viên giao tiếp và phản xạ",
    summary: "Giúp người học chuyển từ ghi nhớ sang sử dụng được tiếng Nhật trong bối cảnh thật.",
    bullets: [
      "Thiết kế hoạt động luyện nói ngắn, đều và dễ duy trì.",
      "Tập trung chỉnh phát âm và phản xạ hội thoại hàng ngày.",
      "Phù hợp với người học cần tăng sự tự tin khi nói.",
    ],
    imageKey: "gv4",
    accent: "Truyền cảm hứng",
  },
  {
    id: "do-ngoc-linh",
    name: "Đỗ Ngọc Linh",
    title: "Giảng viên từ vựng và kỹ năng học",
    summary: "Xây thói quen học đều, nhớ lâu và biết cách tự tổ chức việc học trên nền tảng.",
    bullets: [
      "Chuyên hướng dẫn kỹ thuật ghi nhớ từ vựng theo chủ đề.",
      "Tư vấn cách học ngắn mỗi ngày nhưng vẫn giữ hiệu quả.",
      "Phù hợp với người học bận rộn cần lộ trình tinh gọn.",
    ],
    imageKey: "gv5",
    accent: "Bền vững",
  },
];

const featuredNews: { heading: string; items: NewsItem[] }[] = [
  {
    heading: "Kinh nghiệm học tiếng Nhật",
    items: [
      {
        date: "28.01.24",
        title: "Lộ trình học tiếng Nhật chuẩn cho người mới bắt đầu từ nền tảng đến N5.",
      },
      {
        date: "05.05.24",
        title: "Tuyệt chiêu học tiếng Nhật cho người mới bắt đầu dễ dàng và nhanh chóng hơn mỗi ngày.",
      },
    ],
  },
  {
    heading: "Thông tin kỳ thi JLPT",
    items: [
      {
        date: "30.04.24",
        title: "Cách tính điểm JLPT từ N5 đến N1 theo cấu trúc đề mới nhất dành cho người ôn thi.",
      },
      {
        date: "05.06.24",
        title: "Tìm hiểu cách tính điểm thi độc lập của kỳ thi JLPT và những lưu ý quan trọng.",
      },
    ],
  },
];

function LandingPageContent() {
  const [activeHero, setActiveHero] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeTeacher, setActiveTeacher] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHero((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  const testimonialImages: Record<string, typeof studentOneImage> = {
    hv1: studentOneImage,
    hv2: studentTwoImage,
    hv3: studentThreeImage,
  };

  const teacherImages: Record<string, typeof teacherOneImage> = {
    gv1: teacherOneImage,
    gv2: teacherTwoImage,
    gv3: teacherThreeImage,
    gv4: teacherFourImage,
    gv5: teacherFiveImage,
  };

  const selectedTeacher = teacherProfiles[activeTeacher] ?? teacherProfiles[0];
  const selectedTeacherImage = teacherImages[selectedTeacher.imageKey] ?? teacherOneImage;
  const teachersBeforeSelected = teacherProfiles.slice(0, activeTeacher);
  const teachersAfterSelected = teacherProfiles.slice(activeTeacher + 1);

  return (
    <PublicSiteLayout>
      <main className="min-h-screen bg-[#f3f9fa] pb-28">
      <section className="relative isolate overflow-hidden">
        <div className="relative h-[38vw] min-h-[260px] max-h-[620px] w-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.alt}
              className={`absolute inset-0 transition-opacity duration-700 ease-out will-change-[opacity] ${
                index === activeHero ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={index !== activeHero}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}

          <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.alt + "-dot"}
                type="button"
                onClick={() => setActiveHero(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeHero ? "w-8 bg-white shadow-sm" : "w-2.5 bg-white/55"
                }`}
                aria-label={`Chuyển sang ảnh ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="jlpt" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end gap-3">
          <h2 className="text-[30px] font-black tracking-tight text-[#22385d] sm:text-[40px]">
            Luyện thi JLPT online
          </h2>
          <p className="pb-1 text-[26px] font-bold tracking-tight text-slate-300 sm:text-[34px]">
            Học qua nền tảng Website
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-[26px] bg-white p-5 shadow-[0_16px_36px_rgba(15,23,42,0.10)] sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[270px_1fr]">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#63d458] via-[#7ae246] to-[#d6f86e] p-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.36),_transparent_48%)]" />
              <div className="relative flex h-full min-h-[250px] items-center justify-center">
                <Image src={owlMascot} alt="Gammar mascot" width={220} height={220} className="h-auto w-[84%] object-contain drop-shadow-[0_18px_30px_rgba(34,56,93,0.18)]" />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h3 className="text-[30px] font-black uppercase leading-none tracking-tight text-[#59d25d] sm:text-[42px]">
                    Online JLPT
                  </h3>
                </div>

                <p className="mt-5 max-w-3xl text-[16px] leading-8 text-slate-500">
                  Khóa học phù hợp cho người học cần một hệ thống luyện thi trực tuyến gọn gàng, dễ theo dõi và có thể học
                  liên tục trên website. Nội dung được chia theo từng chặng kiến thức, kết hợp bài học, từ vựng, ngữ pháp
                  và luyện phản xạ để chuẩn bị cho JLPT hiệu quả hơn.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["N1", "N2", "N3", "N4", "N5"].map((level) => (
                  <div
                    key={level}
                    className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#59d25d] bg-white text-[16px] font-black text-[#22385d]"
                  >
                    {level}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-support" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0f5450_0%,#0d6b5e_48%,#18a36b_100%)] px-5 py-8 text-white shadow-[0_16px_36px_rgba(15,23,42,0.14)] sm:px-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#baf7d6]">
                {"AI h\u1ed7 tr\u1ee3 vi\u1ec7c h\u1ecdc"}
              </p>
              <h3 className="mt-3 text-[30px] font-black tracking-tight sm:text-[40px]">
                {"AI h\u1ed7 tr\u1ee3 giao ti\u1ebfp, AI h\u1ed7 tr\u1ee3 gi\u1ea3i th\u00edch trong t\u00e0i li\u1ec7u h\u1ecdc t\u1eadp."}
              </h3>
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-white/90 sm:text-[15px]">
                {"Ngo\u00e0i luy\u1ec7n thi JLPT online qua n\u1ec1n t\u1ea3ng website, Gammar c\u00f2n t\u00edch h\u1ee3p AI \u0111\u1ec3 b\u1ea1n c\u00f3 th\u1ec3 luy\u1ec7n giao ti\u1ebfp ti\u1ebfng Nh\u1eadt th\u01b0\u1eddng xuy\u00ean v\u00e0 nh\u1eadn gi\u1ea3i th\u00edch ngay khi g\u1eb7p ph\u1ea7n ng\u1eef ph\u00e1p, t\u1eeb v\u1ef1ng ho\u1eb7c \u0111o\u1ea1n t\u00e0i li\u1ec7u ch\u01b0a hi\u1ec3u."}
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4.75 18.25L4 20l2.25-.75H17.5a2.75 2.75 0 002.75-2.75v-8A2.75 2.75 0 0017.5 5.75h-11A2.75 2.75 0 003.75 8.5v7a2.75 2.75 0 001 2.25z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 10.5h8M8 14h5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">{"AI h\u1ed7 tr\u1ee3 giao ti\u1ebfp"}</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      {"B\u1ea1n c\u00f3 th\u1ec3 luy\u1ec7n h\u1ed9i tho\u1ea1i, h\u1ecfi c\u00e1ch d\u00f9ng c\u00e2u, c\u00e1ch di\u1ec5n \u0111\u1ea1t v\u00e0 nh\u1eadn ph\u1ea3n h\u1ed3i ngay \u0111\u1ec3 t\u0103ng ph\u1ea3n x\u1ea1 ti\u1ebfng Nh\u1eadt m\u1ed7i ng\u00e0y."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9.25 9.75a2.75 2.75 0 015.5 0c0 1.75-1.75 2.25-1.75 3.5M12 16.75h.01" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">{"AI gi\u1ea3i th\u00edch t\u00e0i li\u1ec7u"}</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      {"Khi \u0111\u1ecdc b\u00e0i h\u1ecdc m\u00e0 ch\u01b0a hi\u1ec3u, AI c\u00f3 th\u1ec3 gi\u1ea3i th\u00edch l\u1ea1i ng\u1eef ph\u00e1p, t\u1eeb v\u1ef1ng ho\u1eb7c n\u1ed9i dung theo c\u00e1ch ng\u1eafn g\u1ecdn, r\u00f5 r\u00e0ng v\u00e0 d\u1ec5 n\u1eafm b\u1eaft h\u01a1n."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#d8ffe9] px-5 py-4 text-[#0f5450]">
                <p className="text-[14px] font-black">
                  {"Gammar gi\u00fap b\u1ea1n h\u1ecdc ti\u1ebfng Nh\u1eadt li\u1ec1n m\u1ea1ch h\u01a1n: h\u1ecdc tr\u00ean web, luy\u1ec7n v\u1edbi AI v\u00e0 hi\u1ec3u b\u00e0i ngay trong qu\u00e1 tr\u00ecnh h\u1ecdc."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-support-broken" className="hidden">
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0f5450_0%,#0d6b5e_48%,#18a36b_100%)] px-5 py-8 text-white shadow-[0_16px_36px_rgba(15,23,42,0.14)] sm:px-8 sm:py-10">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#baf7d6]">AI há»— trá»£ viá»‡c há»c</p>
              <h3 className="mt-3 text-[30px] font-black tracking-tight sm:text-[40px]">
                AI há»— trá»£ giao tiáº¿p, AI há»— trá»£ giáº£i thÃ­ch trong tÃ i liá»‡u há»c táº­p.
              </h3>
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-white/90 sm:text-[15px]">
                NgoÃ i luyá»‡n thi JLPT online qua ná»n táº£ng website, Gammar cÃ²n tÃ­ch há»£p AI Ä‘á»ƒ báº¡n cÃ³ thá»ƒ luyá»‡n giao tiáº¿p
                tiáº¿ng Nháº­t thÆ°á»ng xuyÃªn vÃ  nháº­n giáº£i thÃ­ch ngay khi gáº·p pháº§n ngá»¯ phÃ¡p, tá»« vá»±ng hoáº·c Ä‘oáº¡n tÃ i liá»‡u
                chÆ°a hiá»ƒu.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4.75 18.25L4 20l2.25-.75H17.5a2.75 2.75 0 002.75-2.75v-8A2.75 2.75 0 0017.5 5.75h-11A2.75 2.75 0 003.75 8.5v7a2.75 2.75 0 001 2.25z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 10.5h8M8 14h5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">AI há»— trá»£ giao tiáº¿p</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Báº¡n cÃ³ thá»ƒ luyá»‡n há»™i thoáº¡i, há»i cÃ¡ch dÃ¹ng cÃ¢u, cÃ¡ch diá»…n Ä‘áº¡t vÃ  nháº­n pháº£n há»“i ngay Ä‘á»ƒ tÄƒng pháº£n
                      xáº¡ tiáº¿ng Nháº­t má»—i ngÃ y.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9.25 9.75a2.75 2.75 0 015.5 0c0 1.75-1.75 2.25-1.75 3.5M12 16.75h.01" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">AI giáº£i thÃ­ch tÃ i liá»‡u</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Khi Ä‘á»c bÃ i há»c mÃ  chÆ°a hiá»ƒu, AI cÃ³ thá»ƒ giáº£i thÃ­ch láº¡i ngá»¯ phÃ¡p, tá»« vá»±ng hoáº·c ná»™i dung theo cÃ¡ch
                      ngáº¯n gá»n, rá»— rÃ ng vÃ  dá»… náº¯m báº¯t hÆ¡n.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#d8ffe9] px-5 py-4 text-[#0f5450]">
                <p className="text-[14px] font-black">
                  Gammar giÃºp báº¡n há»c tiáº¿ng Nháº­t liá»n máº¡ch hÆ¡n: há»c trÃªn web, luyá»‡n vá»›i AI vÃ  hiá»ƒu bÃ i ngay trong quÃ¡ trÃ¬nh há»c.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ai-support-legacy" className="hidden">
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0f5450_0%,#0d6b5e_48%,#18a36b_100%)] px-5 py-8 text-white shadow-[0_16px_36px_rgba(15,23,42,0.14)] sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#baf7d6]">AI hỗ trợ học tập</p>
              <h3 className="mt-3 text-[30px] font-black tracking-tight sm:text-[40px]">
                Học cùng AI ngay trong quá trình đọc tài liệu và luyện tiếng Nhật.
              </h3>
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-white/90">
                Gammar tích hợp AI để người học không bị ngắt quãng khi đang học. Bạn có thể trò chuyện với AI để luyện phản xạ,
                hoặc hỏi ngay khi gặp từ vựng, ngữ pháp hay đoạn tài liệu chưa hiểu.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4.75 18.25L4 20l2.25-.75H17.5a2.75 2.75 0 002.75-2.75v-8A2.75 2.75 0 0017.5 5.75h-11A2.75 2.75 0 003.75 8.5v7a2.75 2.75 0 001 2.25z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 10.5h8M8 14h5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">Trò chuyện với AI</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Luyện hội thoại, đặt câu, hỏi cách dùng từ và nhận phản hồi ngay để tăng phản xạ tiếng Nhật mỗi ngày.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9.25 9.75a2.75 2.75 0 015.5 0c0 1.75-1.75 2.25-1.75 3.5M12 16.75h.01" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">Hỏi đáp khi chưa hiểu tài liệu</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Khi đọc bài học mà chưa hiểu, bạn có thể hỏi AI giải thích lại ngữ pháp, từ vựng hoặc nội dung theo cách dễ hiểu hơn.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#d8ffe9] px-5 py-4 text-[#0f5450]">
                <p className="text-[14px] font-black">
                  AI tại Gammar tập trung vào việc giúp bạn học liền mạch hơn, hiểu bài nhanh hơn và duy trì nhịp học mỗi ngày.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-[26px] bg-white px-5 py-6 shadow-[0_16px_36px_rgba(15,23,42,0.10)] sm:px-7 sm:py-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#59d25d]">Cảm nhận học viên</p>
              <h3 className="mt-2 text-[28px] font-black tracking-tight text-[#22385d] sm:text-[34px]">
                Người học nói gì về khóa JLPT tại Gammar
              </h3>
            </div>
          </div>

          <div className="relative mt-6 min-h-[310px] overflow-hidden rounded-[24px]">
            {testimonials.map((item, index) => {
              const testimonial = item as TestimonialItem;
              const imageSrc = testimonialImages[testimonial.imageKey] ?? studentOneImage;

              return (
                <article
                  key={testimonial.id}
                  className={`absolute inset-0 rounded-[24px] p-5 transition-all duration-700 ease-out ${
                    index === activeTestimonial
                      ? "translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-6 opacity-0"
                  } ${index % 2 === 0 ? "bg-[#f6fbf8] ring-1 ring-emerald-100" : "bg-[#f8fafc] ring-1 ring-slate-200"}`}
                  aria-hidden={index !== activeTestimonial}
                >
                  <div className="grid h-full gap-6 md:grid-cols-[110px_1fr] md:items-center">
                    <div className="flex justify-center md:justify-start">
                      <div className="overflow-hidden rounded-[24px] bg-white shadow-sm">
                        <Image src={imageSrc} alt={testimonial.name} width={110} height={110} className="h-[110px] w-[110px] object-cover" />
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[24px] font-black tracking-tight text-[#22385d]">{testimonial.name}</h4>
                      <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#59d25d]">
                        {testimonial.role}
                      </p>
                      <p className="mt-5 text-[15px] leading-8 text-slate-600">“{testimonial.content}”</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTestimonial(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeTestimonial ? "w-8 bg-[#59d25d]" : "w-2.5 bg-[#cce9cf]"
                }`}
                aria-label={`Chuyển sang học viên ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden pb-14">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[28px] bg-white px-0 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.10)]">
            <div className="kg-marquee-track flex w-max items-center gap-4 px-4">
              {[...kgSlides, ...kgSlides].map((slide, index) => (
                <div
                  key={`${slide.alt}-${index}`}
                  className="relative h-[190px] w-[280px] shrink-0 overflow-hidden rounded-[22px] bg-slate-100 sm:h-[220px] sm:w-[320px] lg:h-[240px] lg:w-[360px]"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 360px"
                    className="object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="w-full overflow-hidden bg-white shadow-[0_16px_36px_rgba(15,23,42,0.10)]">
          <Image
            src={sec2Image}
            alt="Gammar learning ecosystem overview"
            className="h-auto w-full object-contain"
            sizes="100vw"
          />
        </div>
      </section>

      <section id="teachers" className="mx-auto max-w-[1560px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white px-4 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.10)] sm:px-6">
          <div className="space-y-5 lg:hidden">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col justify-center">
                <h3 className="text-[28px] font-black uppercase tracking-tight text-[#2f415c]">
                  {selectedTeacher.name}
                </h3>
                <ul className="mt-4 space-y-1 text-[14px] leading-8 text-[#344054]">
                  <li>{selectedTeacher.title}</li>
                  {selectedTeacher.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="relative mt-5 inline-flex w-fit items-center rounded-[12px] bg-[#f97316] px-5 py-3 text-[16px] font-black uppercase tracking-[0.04em] text-white">
                  {selectedTeacher.accent}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[24px]">
                <Image
                  src={selectedTeacherImage}
                  alt={selectedTeacher.name}
                  className="h-[360px] w-full object-cover object-top"
                  sizes="100vw"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {teacherProfiles.map((teacher, index) => {
                const teacherImage = teacherImages[teacher.imageKey] ?? teacherOneImage;
                const isActive = index === activeTeacher;

                return (
                  <button
                    key={teacher.id}
                    type="button"
                    onClick={() => setActiveTeacher(index)}
                    className={`overflow-hidden rounded-[20px] transition ${
                      isActive ? "ring-4 ring-[#f97316]/20" : "hover:-translate-y-0.5"
                    }`}
                  >
                    <Image
                      src={teacherImage}
                      alt={teacher.name}
                      className="h-[220px] w-full object-cover object-top"
                      sizes="50vw"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden items-stretch justify-center gap-3 overflow-hidden lg:flex">
            {teachersBeforeSelected.map((teacher, index) => {
              const teacherImage = teacherImages[teacher.imageKey] ?? teacherOneImage;

              return (
                <button
                  key={teacher.id}
                  type="button"
                  onClick={() => setActiveTeacher(index)}
                  className="shrink-0 overflow-hidden rounded-[14px] transition hover:-translate-y-1"
                >
                  <Image
                    src={teacherImage}
                    alt={teacher.name}
                    width={150}
                    height={420}
                    className="h-[420px] w-[150px] object-cover object-top"
                    sizes="150px"
                  />
                </button>
              );
            })}

            <div className="flex w-[250px] shrink-0 flex-col justify-center">
              <h3 className="text-[32px] font-black uppercase leading-[1.15] tracking-tight text-[#2f415c]">
                {selectedTeacher.name}
              </h3>
              <ul className="mt-4 space-y-1 text-[14px] leading-8 text-[#344054]">
                <li>{selectedTeacher.title}</li>
                {selectedTeacher.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="relative mt-8 inline-flex w-fit items-center rounded-[10px] bg-[#f97316] px-7 py-3 text-[18px] font-black uppercase tracking-[0.04em] text-white">
                {selectedTeacher.accent}
                <span className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rotate-45 bg-[#f97316]" />
              </div>
            </div>

            <div className="relative shrink-0 overflow-hidden rounded-[14px]">
              <Image
                src={selectedTeacherImage}
                alt={selectedTeacher.name}
                width={340}
                height={420}
                className="h-[420px] w-[340px] object-cover object-top"
                sizes="340px"
              />
            </div>

            {teachersAfterSelected.map((teacher, offset) => {
              const teacherImage = teacherImages[teacher.imageKey] ?? teacherOneImage;
              const teacherIndex = activeTeacher + offset + 1;

              return (
                <button
                  key={teacher.id}
                  type="button"
                  onClick={() => setActiveTeacher(teacherIndex)}
                  className="shrink-0 overflow-hidden rounded-[14px] transition hover:-translate-y-1"
                >
                  <Image
                    src={teacherImage}
                    alt={teacher.name}
                    width={150}
                    height={420}
                    className="h-[420px] w-[150px] object-cover object-top"
                    sizes="150px"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="news" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white px-5 py-8 shadow-[0_16px_36px_rgba(15,23,42,0.10)] sm:px-8">
          <h3 className="text-center text-[34px] font-black tracking-tight text-[#0f5c66] sm:text-[48px]">
            Tin tức nổi bật
          </h3>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {featuredNews.map((group) => (
              <div key={group.heading}>
                <h4 className="text-[24px] font-black tracking-tight text-[#0f5c66] sm:text-[30px]">
                  {group.heading}
                </h4>

                <div className="mt-4 divide-y divide-[#0f5c66]/30 border-y border-[#0f5c66]/30">
                  {group.items.map((item) => (
                    <article
                      key={`${group.heading}-${item.date}-${item.title}`}
                      className="grid gap-3 py-5 sm:grid-cols-[92px_1fr] sm:items-start"
                    >
                      <p className="text-[14px] font-black text-[#111827]">{item.date}</p>
                      <p className="text-[14px] leading-7 text-[#111827]">{item.title}</p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-support-legacy" className="hidden">
        <div className="overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#0f5450_0%,#0d6b5e_48%,#18a36b_100%)] px-5 py-8 text-white shadow-[0_16px_36px_rgba(15,23,42,0.14)] sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.2em] text-[#baf7d6]">AI hỗ trợ học tập</p>
              <h3 className="mt-3 text-[30px] font-black tracking-tight sm:text-[40px]">
                Học cùng AI ngay trong quá trình đọc tài liệu và luyện tiếng Nhật.
              </h3>
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-white/90">
                Gammar tích hợp AI để người học không bị ngắt quãng khi đang học. Bạn có thể trò chuyện với AI để luyện phản xạ,
                hoặc hỏi ngay khi gặp từ vựng, ngữ pháp hay đoạn tài liệu chưa hiểu.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4.75 18.25L4 20l2.25-.75H17.5a2.75 2.75 0 002.75-2.75v-8A2.75 2.75 0 0017.5 5.75h-11A2.75 2.75 0 003.75 8.5v7a2.75 2.75 0 001 2.25z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8 10.5h8M8 14h5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">Trò chuyện với AI</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Luyện hội thoại, đặt câu, hỏi cách dùng từ và nhận phản hồi ngay để tăng phản xạ tiếng Nhật mỗi ngày.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#0f5450]">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3.75a7.25 7.25 0 00-7.25 7.25c0 2.05.86 3.9 2.23 5.22V20l3.1-1.7c.62.14 1.27.2 1.92.2A7.25 7.25 0 1012 3.75z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M9.25 9.75a2.75 2.75 0 015.5 0c0 1.75-1.75 2.25-1.75 3.5M12 16.75h.01" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[18px] font-black">Hỏi đáp khi chưa hiểu tài liệu</h4>
                    <p className="mt-2 text-[14px] leading-7 text-white/88">
                      Khi đọc bài học mà chưa hiểu, bạn có thể hỏi AI giải thích lại ngữ pháp, từ vựng hoặc nội dung theo cách dễ hiểu hơn.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] bg-[#d8ffe9] px-5 py-4 text-[#0f5450]">
                <p className="text-[14px] font-black">
                  AI tại Gammar tập trung vào việc giúp bạn học liền mạch hơn, hiểu bài nhanh hơn và duy trì nhịp học mỗi ngày.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#3fd648] bg-[#63e11f] shadow-[0_-10px_30px_rgba(15,23,42,0.16)]">
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[radial-gradient(circle_at_20px_20px,_rgba(255,255,255,0.26)_0,_rgba(255,255,255,0.26)_5px,_transparent_6px)] bg-[length:72px_72px]" />
        </div>
        <div className="relative mx-auto flex min-h-[84px] max-w-[1920px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <button
            type="button"
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-[#7edc78] bg-[#33a569] text-white shadow-[0_8px_18px_rgba(15,23,42,0.15)] md:flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4.75 18.25L4 20l2.25-.75H17.5a2.75 2.75 0 002.75-2.75v-8A2.75 2.75 0 0017.5 5.75h-11A2.75 2.75 0 003.75 8.5v7a2.75 2.75 0 001 2.25z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 10.5h8M8 14h5" strokeLinecap="round" />
            </svg>
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center">
            <p className="text-center text-[26px] font-black uppercase leading-none tracking-[0.04em] text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.16)] sm:text-[34px] lg:text-[48px]">
              Thi thử JLPT miễn phí
            </p>
          </div>

          <button
            type="button"
            className="shrink-0 rounded-full border-[3px] border-[#222] bg-[#ff1d14] px-5 py-3 text-[15px] font-black uppercase tracking-[0.03em] text-white shadow-[0_8px_0_rgba(0,0,0,0.16)] transition hover:brightness-105 sm:px-8 sm:text-[18px]"
          >
            Tham gia ngay
          </button>
        </div>
      </div>
      <style jsx global>{`
        @keyframes kg-marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .kg-marquee-track {
          animation: kg-marquee 40s linear infinite;
          will-change: transform;
        }
      `}</style>
      </main>
    </PublicSiteLayout>
  );
}

export default function LandingPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f3f9fa]" />}>
      <LandingPageContent />
    </Suspense>
  );
}
