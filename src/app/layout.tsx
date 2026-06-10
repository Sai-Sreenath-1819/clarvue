import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Clarvue | Clarity before commitment.",
  description: "Clarvue gives you an AI-powered clarity report — what's broken, what's promising, and what to do next with your startup idea.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-navy text-offwhite min-h-screen relative`}
      >
        {/* Ambient background orbs */}
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-navy">
          <div className="absolute top-[-100px] left-[-150px] w-[600px] h-[600px] rounded-full bg-[#0EA5E9] opacity-40 blur-[80px] animate-blob-1" />
          <div className="absolute top-[40%] right-[-100px] w-[500px] h-[500px] rounded-full bg-[#7DD3FC] opacity-40 blur-[80px] animate-blob-2" />
          <div className="absolute bottom-[-200px] left-[20%] w-[700px] h-[700px] rounded-full bg-[#BAE6FD] opacity-40 blur-[80px] animate-blob-3" />
        </div>
        {children}
      </body>
    </html>
  );
}
