k"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* ByteOps Official Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="ByteOps - Multi-Cloud & Security"
            width={160}
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
          <Link href="/#services" className="hover:text-cyan-400 transition-colors">Services</Link>
          <Link href="/work" className="hover:text-cyan-400 transition-colors">Engineering Work</Link>
          <Link href="/#process" className="hover:text-cyan-400 transition-colors">Process</Link>
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact</Link>
        </nav>

        {/* Header CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-lg shadow-lg shadow-cyan-500/20 transition-all"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white rounded-md"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950 px-4 pt-2 pb-6 space-y-3">
          <Link href="/#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-slate-200">Services</Link>
          <Link href="/work" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-slate-200">Engineering Work</Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-slate-200">About</Link>
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-base font-semibold text-slate-200">Contact</Link>
          <div className="pt-2">
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg">
              Book Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
