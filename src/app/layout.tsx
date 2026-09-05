import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { FloatingChatbot } from "@/shared/components/ui/FloatingChatbot";
import { ToastContainer } from "@/shared/components/ui/ToastContainer";

export const metadata: Metadata = {
  title: "Gammar AI - Học tiếng Nhật với AI",
  description: "Nền tảng luyện nghe nói tiếng Nhật bằng AI cho người mới bắt đầu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full antialiased" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-full bg-[#f3f9fa] text-slate-950" suppressHydrationWarning>
        <AuthProvider>
          {children}
          <FloatingChatbot />
          <ToastContainer />
        </AuthProvider>
      </body>
    </html>
  );
}
