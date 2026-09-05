import type { ReactNode } from "react";
import { DaotaoHISLayout } from "@/features/admin/components/ui/DaotaoHISLayout";

export default function ManagementLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <DaotaoHISLayout>{children}</DaotaoHISLayout>;
}
