import Footer from "@/components/Footer";
import "./globals.css";
import { Providers } from "./providers";
import NavBar from "@/components/NavBar";

export const metadata = {
  title: "Store",
  description: "Shop with Style",
  icons: {
    icon: "/store.png",
    shortcut: "/store.png",
    apple: "/store.png",
  },
  openGraph: {
    title: "Store",
    description: "Shop with Style",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <NavBar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
