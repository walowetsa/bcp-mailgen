import type { Metadata } from "next";
import "./globals.css";
import localFont from 'next/font/local';



const gilroyRegular = localFont({
  src: '../assets/fonts/Gilroy-Regular.ttf',
  variable: '--font-gilroy-regular',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Email List Generator",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${gilroyRegular.className} flex min-h-screen antialiased`}
        >
        {children}
      </body>
    </html>
  );
}
