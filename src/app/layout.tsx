import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "드까르멜릿 | 프리미엄 하우스 웨딩 & 케이터링",
  description:
    "서울 강동구 300분 단독 대관, Farm-to-Table 유러피안 퀴진. 실시간 잔여 타임 확인 및 견적 계산기로 당신만의 완벽한 행사를 설계하세요.",
  keywords: [
    "드까르멜릿",
    "하우스 웨딩",
    "강동구 웨딩",
    "스몰웨딩",
    "가든 웨딩",
    "아웃케이터링",
    "프리미엄 도시락",
    "중앙보훈병원역 웨딩홀",
  ],
  openGraph: {
    title: "드까르멜릿 | 300분 단독 하우스 웨딩",
    description: "Farm-to-Table 유러피안 퀴진과 300분의 여유로운 하우스 웨딩을 경험하세요.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${newsreader.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-forest antialiased">
        {children}
      </body>
    </html>
  );
}
