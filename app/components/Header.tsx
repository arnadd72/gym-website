"use client"; // Komponen ini interaktif (menggunakan state)

import { useState } from 'react';
import Image from 'next/image'; // Gunakan Next/Image untuk optimasi
import Link from 'next/link';   // Gunakan Next/Link untuk navigasi

// Komponen Ikon Panah (untuk menu)
const ArrowIcon = () => (
  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
  </svg>
);

export default function Header() {
  // State menu SEKARANG tinggal di dalam komponen Header
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Daftar link menu
  const menuLinks = [
    { href: "#about", text: "Tentang KN Fitness" },
    { href: "#facilities", text: "Fasilitas", withArrow: true },
    { href: "#training", text: "Latihan", withArrow: true },
    { href: "#membership", text: "Paket Membership" },
    { href: "#blog", text: "Blog" },
    { href: "#trainer", text: "Personal Trainer" },
    { href: "#faq", text: "FAQ" },
    { href: "#contact", text: "Kontak" },
  ];

  return (
    <>
      {/* ===== HEADER / NAVIGASI (Background Putih Solid) ===== */}
      <header className="bg-white p-4 relative z-30 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/logo-kn.jpg" 
              alt="Logo KN Fitness" 
              width={48} // Tentukan width
              height={48} // Tentukan height
              className="h-10 md:h-12 w-auto" // w-auto untuk menjaga rasio
            />
            <span className="text-xl md:text-2xl font-bold text-gray-900 tracking-wide font-oswald">
              KN FITNESS
            </span>
          </Link>

          {/* Menu Navigasi (Desktop) */}
          <nav className="hidden md:flex items-center space-x-5 text-lg text-gray-900 font-oswald tracking-wide">
            {menuLinks.map((link) => (
              <Link key={link.text} href={link.href} className="flex items-center hover:text-emerald-600 transition-colors duration-200">
                {link.text}
                {link.withArrow && <ArrowIcon />}
              </Link>
            ))}
          </nav>

          {/* Tombol Join Now (Desktop) - Animasi Glow saat Hover */}
          <a href="#" className="bg-emerald-600 px-6 py-2 rounded-full font-bold text-white
             hover:bg-emerald-700 transition-all duration-300 ease-in-out 
             hover:scale-105 hover:shadow-[0_0_20px_theme(colors.emerald.500)] hidden md:block">
            Join Now
          </a>

          {/* Tombol Hamburger (Mobile) */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-gray-900 focus:outline-none p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </header>

      {/* ===== LATAR BELAKANG DIM (BACKDROP) ===== */}
      <div 
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        } duration-500 ease-in-out md:hidden`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* ===== MENU POPUP MOBILE (SIDEBAR) ===== */}
      <div 
        className={`fixed top-0 bottom-0 right-0 w-4/5 max-w-sm bg-white text-gray-900 z-50 transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-500 ease-in-out md:hidden shadow-lg`}
      >
        <div className="p-5">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200 mb-4">
            <div className="flex items-center space-x-2">
              <Image src="/logo-kn.jpg" alt="Logo KN Fitness" width={32} height={32} />
              <span className="text-lg font-bold text-gray-900 font-oswald">KN FITNESS</span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-500 hover:text-gray-900"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <ul className="flex flex-col space-y-5 text-lg font-oswald">
            {menuLinks.map((link) => (
              <li key={link.text}>
                <Link href={link.href} className="flex items-center justify-between hover:text-emerald-600" onClick={() => setIsMenuOpen(false)}>
                  {link.text}
                  {link.withArrow && <ArrowIcon />}
                </Link>
              </li>
            ))}
          </ul>

          <a href="#" className="bg-emerald-600 text-white px-6 py-3 mt-6 rounded-full font-bold text-base w-full block text-center
            hover:bg-emerald-700 transition-all duration-300 ease-in-out 
            hover:scale-105 hover:shadow-[0_0_20px_theme(colors.emerald.500)]" 
            onClick={() => setIsMenuOpen(false)}>
            Join Now
          </a>
        </div>
      </div>
    </>
  );
}