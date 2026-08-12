import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SophiLab | 运动模拟平台",
  description: "为高校实验室定制飞行与驾驶运动模拟平台。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
