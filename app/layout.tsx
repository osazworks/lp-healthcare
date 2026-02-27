import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediAI Care - AIで変わる、健康管理の未来",
  description:
    "AIを活用した次世代ヘルスケアプラットフォーム。健康データの自動分析、パーソナライズされた健康アドバイス、医療機関との連携をワンストップで。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
