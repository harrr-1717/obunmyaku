import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "旅のしおり共有アプリ",
  description: "旅のしおり共有アプリ",
};

/** ヘッダーコンポーネント */
const Header = () => {
  return (
    <header className="h-16 w-full bg-blue-300 text-white flex items-center gap-4 p-4">
      <Image
        src="/tabi_no_shiori_logo.svg"
        alt="Logo"
        style={{ width: "50px" }}
        width={10}
        height={10}
        className="rounded-full object-cover h-auto w-auto"
        priority
      />
      <h1 className="text-2xl font-bold">旅のしおり共有アプリ</h1>
    </header>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-hidden`}
    >
      <body>
        <div className="h-screen flex flex-col">
          <Header />
          <div className="w-full flex flex-1 min-h-0 flex-col items-center overflow-y-auto">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
