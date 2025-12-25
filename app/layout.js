"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const data = {
  title: "Blog Next.js Saya",
  description: "Belajar Next.js App Router",
};

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navLink = (path) =>
    pathname === path
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-gray-700 hover:text-blue-600";

  return (
    <html lang="id">
      <body className="bg-gray-100 text-gray-900 min-h-screen">
        {/* Navbar */}
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex gap-6">
            <Link href="/" className={navLink("/")}>
              Home
            </Link>
            <Link href="/blog" className={navLink("/blog")}>
              Blog
            </Link>
            <Link href="/about" className={navLink("/about")}>
              About
            </Link>
          </div>
        </nav>

        {/* Content */}
        <main className="container mx-auto px-4 py-6">
          {children}
        </main>
      </body>
    </html>
  );
}