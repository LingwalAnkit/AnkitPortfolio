"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-4 md:px-24 py-8 text-[#969696] md:ml-16">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-sm text-center md:text-left">
          © 2025 Ankit Lingwal. All rights reserved.
        </span>
        <div className="flex gap-4 md:gap-8">
          <span className="text-sm text-center md:text-left">
            Design & Code by -{" "}
            <Link href="/" className="hover:text-[#fefeff] transition-colors">
              Ankit Lingwal
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
