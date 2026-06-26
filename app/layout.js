import "./globals.css";
import { Ubuntu, Poppins } from "next/font/google";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "HonestPicks — Tested, Compared, Decided",
    template: "%s | HonestPicks",
  },
  description: "Hands-on product reviews and honest comparisons across mobiles, laptops, audio, and more — so you buy right the first time.",
  keywords: ["product reviews india", "best mobiles india", "honest reviews", "affiliate picks"],
  openGraph: {
    siteName: "HonestPicks",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ubuntu.variable} ${poppins.variable}`}>
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <a href="/" className="logo">
              <img src="/honestpicks_logo.png" alt="HonestPicks" />
            </a>
            <nav>
              <a href="/products">Products</a>
              <a href="/blog">Guides</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>
              As an Amazon Associate / Flipkart affiliate, we earn from qualifying purchases.
              Prices and availability are subject to change.
            </p>
            <p className="footer-links">
              <a href="/disclosure">Affiliate Disclosure</a> · <a href="/privacy">Privacy Policy</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
