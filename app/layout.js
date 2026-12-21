import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import { SITE_URL } from "@/data/portfolio";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Maya Joshi — MERN Stack Developer",
  description:
    "Portfolio of Maya Joshi, a MERN Stack & Next.js Developer building responsive full-stack web applications.",
  openGraph: {
    title: "Maya Joshi — MERN Stack Developer",
    description:
      "Full-stack web applications built with MongoDB, Express.js, React.js, Next.js, Node.js, and SQL.",
    type: "website",
    url: "/",
    siteName: "Maya Joshi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maya Joshi — MERN Stack Developer",
    description:
      "Full-stack web applications built with MongoDB, Express.js, React.js, Next.js, Node.js, and SQL.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <Header />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
