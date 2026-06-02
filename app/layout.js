import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Analytics } from "@vercel/analytics/react";

export const metadata = {
  title: "Huntsville Area Chamber of Commerce | Heart of the Arkansas Ozarks",
  description:
    "A volunteer organization of individuals and businesses working together to grow the business community of Madison County, Arkansas. Discover Huntsville — where small-town charm meets big opportunity.",
  openGraph: {
    title: "Huntsville Area Chamber of Commerce",
    description:
      "Supporting our community, growing our future in the heart of the Arkansas Ozarks.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
