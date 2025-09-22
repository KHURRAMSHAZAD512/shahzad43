import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Super Elegant Portfolio",
  description: "A premium portfolio design built with Next.js 15 + TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-700 to-blue-600 text-white shadow-xl">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-5">
            <h1 className="text-2xl font-extrabold">💎 VIP Portfolio</h1>
            <div className="space-x-6 text-lg font-medium">
              <Link href="/" className="nav-link">Home</Link>
              <Link href="/about" className="nav-link">About</Link>
              <Link href="/contact" className="nav-link">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto p-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center p-6 mt-10 rounded-t-2xl shadow-inner">
          <p className="font-medium">© 2025 Khurram | All Rights Reserved 💻</p>
        </footer>
      </body>
    </html>
  );
}
