import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CompareBar from "@/components/rods/CompareBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "台钓鱼竿百科 - 参数对比与选竿指南",
    template: "%s | 台钓鱼竿百科",
  },
  description:
    "台钓鱼竿参数数据库、知识科普与评测推荐平台。帮助钓友了解鱼竿调性、硬度等参数，对比不同品牌鱼竿，做出明智的选购决策。",
  openGraph: {
    title: "台钓鱼竿百科 - 参数对比与选竿指南",
    description: "收录20+款主流品牌鱼竿参数，支持多条件筛选和对比，帮助钓友选到合适的鱼竿。",
    type: "website",
    locale: "zh_CN",
    siteName: "台钓鱼竿百科",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <CompareBar />
        <Footer />
      </body>
    </html>
  );
}
