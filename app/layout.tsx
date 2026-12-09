import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import NavBar from "@/src/components/websitepages/NavBar";
import Footer from "@/src/components/websitepages/Footer";
import QueryProvider from "@/src/providers/QueryProvider";

const monaSans = Mona_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mona-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karnali Mart | Organic Himalayan Staples & Heritage Grains",
    template: "%s | Karnali Mart",
  },
  description:
    "Pure high-altitude organic grains, Jumli Marsi rice, Kodo millet flour, raw honey, and traditional Himalayan staples sourced directly from Karnali.",
  keywords: [
    "Karnali Mart",
    "Jumli Marsi rice",
    "Kodo millet flour",
    "organic Himalayan staples",
    "Karnali organic products",
    "Nepal organic grocery",
  ],
  openGraph: {
    title: "Karnali Mart | Organic Himalayan Staples",
    description:
      "Pure high-altitude staples from Karnali — Jumli Marsi rice, Kodo millet flour, raw honey, and more.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${monaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <QueryProvider>
          <NavBar />
          {children}

          <Footer />
        </QueryProvider>
      </body>
    </html>
  );
}
