import type { Metadata } from "next";
import "./globals.css";
import { Inter, Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "react-toastify/dist/ReactToastify.css";
import ClientLayout from "./ClientLayout";
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import 'react-loading-skeleton/dist/skeleton.css';

// Load Inter
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Load Plus Jakarta Sans
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmSans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gramathupaal",
  description:
    "Designed to handle all the records for Buffalo,Goat,Cow Records",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} ${dmSans.variable}`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
