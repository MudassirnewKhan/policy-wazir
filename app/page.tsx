'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';

interface PolicyCategory {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: string;
  startingPrice: string;
}

const CATEGORIES: PolicyCategory[] = [
  {
    id: 'health',
    title: 'Health Insurance',
    subtitle: '100% Cashless at 14,000+ Hospitals',
    badge: 'Upto 25% Online Discount',
    icon: '🏥',
    startingPrice: '₹390/month*',
  },
  {
    id: 'term-life',
    title: 'Term Life Insurance',
    subtitle: '₹1 Cr Life Cover + Critical Illness',
    badge: 'Save Tax u/s 80C',
    icon: '🛡️',
    startingPrice: '₹470/month*',
  },
  {
    id: 'car',
    title: 'Car Insurance',
    subtitle: 'Instant Paperless Policy in 2 Mins',
    badge: 'Zero Dep Available',
    icon: '🚗',
    startingPrice: '₹2,094/year*',
  },
  {
    id: 'two-wheeler',
    title: '2 Wheeler Insurance',
    subtitle: 'Third Party & Comprehensive Plans',
    badge: 'Instant Renewal',
    icon: '🛵',
    startingPrice: '₹538/year*',
  },
  {
    id: 'family-floater',
    title: 'Family Health Plan',
    subtitle: 'Cover Parents, Spouse & Kids',
    badge: 'Maternity Cover',
    icon: '👨‍👩‍👧‍👦',
    startingPrice: '₹750/month*',
  },
  {
    id: 'travel',
    title: 'Travel Insurance',
    subtitle: 'Schengen & Worldwide Medical Cover',
    badge: 'Covid-19 Covered',
    icon: '✈️',
    startingPrice: '₹45/day*',
  },
];

export default function PolicyWazirLanding() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Health Insurance');
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const handleCategorySelect = (categoryTitle: string) => {
    setSelectedCategory(categoryTitle);
    const contactSection = document.getElementById('get-quotes');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFormStatus(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      policyType: selectedCategory,
      city: formData.get('city') as string,
      sumInsured: formData.get('sumInsured') as string,
      message: (formData.get('message') as string) || `Interested in ${selectedCategory}`,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setFormStatus('SUCCESS');
        form.reset();
      } else {
        setFormStatus('ERROR');
      }
    } catch {
      setFormStatus('ERROR');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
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
            <Link href="/#insurance-plans" className="hover:text-blue-700 transition cursor-pointer">Insurance Plans</Link>
            <Link href="/#claim-support" className="hover:text-blue-700 transition cursor-pointer">Claim 24x7</Link>
            <Link href="/about" className="hover:text-blue-700 transition cursor-pointer">About Us</Link>
            <Link href="/contact" className="hover:text-blue-700 transition cursor-pointer">Support</Link>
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
              className="bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl transition shadow-sm shadow-blue-700/30 cursor-pointer"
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
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 transition"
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

      <main>
        {/* 3. HERO & SEARCH SECTION */}
        <section className="bg-linear-to-b from-blue-50 via-white to-slate-50 pt-14 pb-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100/80 border border-blue-200 text-blue-800 px-4 py-1.5 rounded-full text-xs font-bold mb-6">
              🇮🇳 India&apos;s Trusted Insurance Comparison Portal
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Compare 50+ Insurers. <br />
              <span className="text-blue-700">Save up to 40%</span> on Premium.
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto mt-4 mb-12">
              Unbiased algorithms, zero telemarketer harassment, and 1-on-1 dedicated claim settlement assistance across India.
            </p>

            {/* 4. PRODUCT CARDS GRID */}
            <div id="insurance-plans" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto text-left">
              {CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  onClick={() => handleCategorySelect(category.title)}
                  className={`group relative p-6 bg-white rounded-2xl border-2 transition-all cursor-pointer shadow-xs hover:shadow-xl hover:-translate-y-1 ${
                    selectedCategory === category.title
                      ? 'border-blue-600 ring-2 ring-blue-600/20 shadow-lg'
                      : 'border-slate-100 hover:border-blue-200'
                  }`}
                >
                  {category.badge && (
                    <span className="absolute -top-3 right-5 bg-amber-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                      {category.badge}
                    </span>
                  )}

                  <div className="flex items-start justify-between">
                    <div className="text-4xl bg-slate-50 group-hover:bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center transition border border-slate-100">
                      {category.icon}
                    </div>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-md">
                      Starts @ {category.startingPrice}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mt-5 group-hover:text-blue-700 transition">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {category.subtitle}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
                    <span>View Instant Quotes</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRUSTED INSURER MARQUEE */}
        <section className="bg-white py-12 border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
              Quotes compared across top Indian IRDAI-registered insurers
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
              <span className="font-black text-xl text-slate-700 tracking-tight">HDFC ERGO</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">ICICI Lombard</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">Star Health</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">Tata AIG</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">Care Insurance</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">Niva Bupa</span>
              <span className="font-black text-xl text-slate-700 tracking-tight">Bajaj Allianz</span>
            </div>
          </div>
        </section>

        {/* 6. 4 CORE METRICS */}
        <section id="claim-support" className="py-20 px-4 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            <div className="pt-4 md:pt-0">
              <div className="text-4xl font-extrabold text-blue-400">14,200+</div>
              <p className="text-sm text-slate-400 mt-2 font-medium">Cashless Hospital Network</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl font-extrabold text-emerald-400">99.2%</div>
              <p className="text-sm text-slate-400 mt-2 font-medium">Claim Settlement Ratio</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl font-extrabold text-amber-400">30 Mins</div>
              <p className="text-sm text-slate-400 mt-2 font-medium">Emergency Cashless Approval</p>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-4xl font-extrabold text-indigo-400">0 Spam</div>
              <p className="text-sm text-slate-400 mt-2 font-medium">100% Privacy Protected Numbers</p>
            </div>
          </div>
        </section>

        {/* 7. QUOTE & CRM SYNC FORM */}
        <section id="get-quotes" className="py-20 px-4 bg-slate-100">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-linear-to-r from-blue-700 to-indigo-800 px-8 py-8 text-white">
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Instant Best Rate Finder
              </span>
              <h2 className="text-2xl sm:text-3xl font-black mt-3">
                Get Customized Plans for {selectedCategory}
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                Enter your details to generate real-time comparisons directly synced with certified advisors.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Selected Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Sum Insured Preference
                  </label>
                  <select
                    name="sumInsured"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  >
                    <option value="5 Lakhs">₹5 Lakhs (Standard)</option>
                    <option value="10 Lakhs">₹10 Lakhs (Popular)</option>
                    <option value="25 Lakhs">₹25 Lakhs (Comprehensive)</option>
                    <option value="50 Lakhs - 1 Crore">₹50 Lakhs - ₹1 Crore (Super Saver)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-sm font-bold text-slate-400">+91</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      placeholder="9876543210"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-13 pr-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    City of Residence *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Delhi / Mumbai / Lucknow"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-2 pt-2">
                <input
                  type="checkbox"
                  id="consent"
                  defaultChecked
                  required
                  className="mt-1 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
                />
                <label htmlFor="consent" className="text-xs text-slate-500 leading-relaxed">
                  I agree to receive quotes and updates over WhatsApp/Email. PolicyWazir maintains strict zero-spam adherence.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base py-4 rounded-xl transition duration-200 shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <span>Checking Available Insurers...</span>
                ) : (
                  <span>⚡ Get Instant Quotes & Compare</span>
                )}
              </button>

              {formStatus === 'SUCCESS' && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-3">
                  <span className="text-xl">✅</span>
                  <div>
                    <strong className="block">Quote Request Submitted!</strong>
                    Our licensed insurance specialist is compiling your comparison sheet.
                  </div>
                </div>
              )}

              {formStatus === 'ERROR' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-sm font-medium flex items-center gap-3">
                  <span className="text-xl">❌</span>
                  <div>
                    <strong className="block">Submission Failed</strong>
                    Please check your network and contact details and try again.
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-14 border-t border-slate-800">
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

          <div className="border-t border-slate-800 pt-6 text-[11px] leading-relaxed text-slate-500">
            <p>
              *Disclaimer: Insurance is the subject matter of solicitation. Standard terms and conditions apply as per IRDAI guidelines. Premiums shown are illustrative and depend on age, health history, city tier, and coverage selected.
            </p>
            <p className="mt-2 text-center text-slate-600">
              &copy; {new Date().getFullYear()} Policy Wazir. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}