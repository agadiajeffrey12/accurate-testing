import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Montserrat({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Accurate Testing | Engineering & Technical Services",
  description: "Accurate Testing is an engineering and technical services company based in Lagos, Nigeria. We provide Material Testing, Material Management, Surveying, and Instrumentation services to Oil & Gas, Electrical, Healthcare, and Construction industries.",
  keywords: "engineering services, material testing, surveying, instrumentation, calibration, Nigeria, Lagos, oil and gas, construction",
  openGraph: {
    title: "Accurate Testing | Engineering & Technical Services",
    description: "Precision. Reliability. Excellence in Engineering Testing",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
