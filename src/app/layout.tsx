import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "課題：Next.jsでTODOリストをつくる",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <div className="font-sans flex items-center flex-col p-4 md:p-12">
          {children}
        </div>
      </body>
    </html>
  );
}
