'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 antialiased">
      
      {/* 1. TOP NOTICE / TRUST HEADER */}
      <div className="bg-blue-900 text-white text-xs py-1.5 px-4 text-center tracking-wide font-medium flex justify-center items-center gap-2">
        <span className="bg-emerald-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
          Verified
        </span>
        <span>IRDAI Compliant Aggregator • 99.2% Claim Settlement Ratio • 100% Spam-Free Guarantee</span>
      </div>

      {/* 2. NAVBAR */}
      <header className="bg-white sticky top-0 z-50 border-b border-slate-200/80 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-700 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-700/20">
              PW
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                Policy<span className="text-blue-700">Wazir</span>
              </span>
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-slate-400 -mt-1">
                Insurance Ki Sahi Salah
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-700">
            <Link href="/#insurance-plans" className="hover:text-blue-700 transition">Insurance Plans</Link>
            <Link href="/#claim-support" className="hover:text-blue-700 transition">Claim 24x7</Link>
            <Link href="/about" className="text-blue-700 font-bold transition">About Us</Link>
            <Link href="/contact" className="hover:text-blue-700 transition">Support</Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="tel:+919651725182"
              className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-blue-700 px-3.5 py-2 rounded-lg border border-slate-200 transition"
            >
              📞 <span>+91 96517 25182</span>
            </a>
            <Link
              href="/#get-quotes"
              className="bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl transition shadow-sm shadow-blue-700/30"
            >
              Compare Quotes
            </Link>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
            >
              {isMobileMenuOpen ? (
                <span className="text-2xl leading-none">✕</span>
              ) : (
                <span className="text-2xl leading-none">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-5 space-y-3 shadow-lg">
            <Link
              href="/#insurance-plans"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 transition"
            >
              🏥 Insurance Plans
            </Link>
            <Link
              href="/#claim-support"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 transition"
            >
              🛡️ Claim 24x7 Assistance
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-blue-700 bg-blue-50 font-bold transition"
            >
              ℹ️ About Us
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 transition"
            >
              💬 Support & Helpdesk
            </Link>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href="tel:+919651725182"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 text-slate-800 font-bold text-xs rounded-xl border border-slate-200"
              >
                📞 Call: +91 96517 25182
              </a>
              <a
                href="https://wa.me/919651725182"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-xs"
              >
                💬 WhatsApp 24x7 Claim Support
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="grow">
        {/* HERO BANNER */}
        <section className="bg-linear-to-b from-blue-700 to-indigo-900 text-white py-20 px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              🇮🇳 India&apos;s Transparent Insurance Platform
            </span>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">Democratizing Insurance</h1>
            <p className="text-base sm:text-lg text-blue-100 leading-relaxed">
              We are on a mission to bring total transparency, zero spam, and data-driven simplicity to the Indian insurance market.
            </p>
          </div>
        </section>

        {/* 4 STATS */}
        <section className="py-14 px-4 bg-slate-900 text-white border-y border-slate-800">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-3xl lg:text-4xl font-extrabold text-blue-400">14,200+</div>
              <p className="text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">Cashless Hospitals</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl lg:text-4xl font-extrabold text-emerald-400">99.2%</div>
              <p className="text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">Claim Settlement Ratio</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl lg:text-4xl font-extrabold text-amber-400">30 Mins</div>
              <p className="text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">Cashless Approval</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl lg:text-4xl font-extrabold text-indigo-400">0 Spam</div>
              <p className="text-xs text-slate-400 mt-2 font-medium uppercase tracking-wider">Privacy Guaranteed</p>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="py-16 px-4 max-w-4xl mx-auto space-y-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Buying insurance historically involved aggressive phone calls, confusing jargon, and hidden clauses. Policy Wazir was built as an intelligent layer to sit between you and the providers. We analyze the complex data structures of modern insurance policies and present them to you in a clean, unbiased, and easy-to-understand format.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Why Policy Wazir Stands Out</h2>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Engineering-First Approach</h4>
                  <p className="text-slate-600 text-sm mt-0.5">Built using modern tech stacks to deliver lightning-fast comparisons.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Absolute Privacy & Zero Spam</h4>
                  <p className="text-slate-600 text-sm mt-0.5">We do not sell your data or phone numbers to third-party telecallers.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Unbiased Matching Algorithm</h4>
                  <p className="text-slate-600 text-sm mt-0.5">Our sorting logic prioritizes your requirements, not agent commissions.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-14 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <span className="text-xl font-black text-white">Policy<span className="text-blue-500">Wazir</span></span>
              <p className="text-slate-400 text-xs leading-relaxed">
                India&apos;s transparent digital insurance portal helping families and businesses choose the right coverage without bias.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Popular Products</h4>
              <ul className="space-y-2">
                <li><Link href="/#insurance-plans" className="hover:text-white transition">Health Insurance India</Link></li>
                <li><Link href="/#insurance-plans" className="hover:text-white transition">Term Life Insurance ₹1 Cr</Link></li>
                <li><Link href="/#insurance-plans" className="hover:text-white transition">Comprehensive Motor Cover</Link></li>
                <li><Link href="/#insurance-plans" className="hover:text-white transition">Senior Citizen Plans</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="hover:text-white transition">About Policy Wazir</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact & Help Center</Link></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Registered Office</h4>
              <p className="text-slate-400 leading-relaxed space-y-1">
                <span className="block font-semibold text-slate-200">Policy Wazir Technologies Pvt. Ltd.</span>
                <span className="block">Delhi, India.</span>
                <span className="block">
                  Phone:{' '}
                  <a href="tel:+919651725182" className="text-slate-200 hover:text-blue-400 font-semibold transition">
                    +91 96517 25182
                  </a>
                </span>
                <span className="block">
                  Support:{' '}
                  <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=waquas@policywazir.com&su=Support%20Inquiry%20-%20PolicyWazir" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline font-medium cursor-pointer"
                  >
                    support@policywazir.com
                  </a>
                </span>
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 text-[11px] leading-relaxed text-slate-500 text-center">
            <p>&copy; {new Date().getFullYear()} Policy Wazir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}