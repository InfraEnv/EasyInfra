import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "EasyInfra — AI Infra 与 HPC 交互式学习入口", template: "%s · EasyInfra" },
  description: "结构化学习路径、交互式知识地图、软件生态图鉴与可执行案例，帮助你理解 AI Infra、HPC 和并行计算。",
  applicationName: "EasyInfra",
  openGraph: { title: "EasyInfra — Learn AI Infrastructure & HPC", description: "把 AI Infra 与 HPC 学习，变成一条看得见、跑得通的路径。", type: "website", locale: "zh_CN", images: [{ url: "/og.png", width: 1728, height: 910, alt: "EasyInfra AI Infra、HPC 与并行计算学习地图" }] },
  twitter: { card: "summary_large_image", title: "EasyInfra", description: "Learn AI Infrastructure & HPC.", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">跳到主要内容</a>
        <SiteHeader />{children}<SiteFooter />
      </body>
    </html>
  );
}
