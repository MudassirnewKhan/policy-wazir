'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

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
      policyType: formData.get('policyType') as string,
      message: formData.get('message') as string,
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
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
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
            <Link href="/#insurance-plans" className="hover:text-blue-700 transition cursor-pointer">
              Insurance Plans
            </Link>
            <Link href="/#claim-support" className="hover:text-blue-700 transition cursor-pointer">
              Claim 24x7
            </Link>
            <Link href="/about" className="hover:text-blue-700 transition cursor-pointer">
              About Us
            </Link>
            <Link href="/contact" className="text-blue-700 font-bold transition cursor-pointer">
              Support
            </Link>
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
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-blue-700 bg-blue-50 font-bold transition"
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

      {/* 3. MAIN CONTACT & SUPPORT SECTION */}
      <main className="grow py-16 px-4">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-14">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Customer Support & Policy Helpdesk
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              How Can Our Advisory Team Help You?
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you need claim assistance, policy comparison advice, or corporate cover solutions, our certified specialists are here for you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
            
            {/* LEFT CARD: DIRECT CONTACT CHANNELS */}
            <div className="lg:col-span-5 bg-linear-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-3">Get in Touch</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  Fill out the form and our team will get back to you within 24 hours. We are dedicated to finding the best insurance solutions for your unique needs.
                </p>

                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-600/30 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-lg">
                      ✉️
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Email Us</p>
                      <a 
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=waquas@policywazir.com&su=Support%20Inquiry%20-%20PolicyWazir" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-100 hover:text-blue-300 font-medium underline"
                      >
                        support@policywazir.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-600/30 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-lg">
                      📞
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Helpline</p>
                      <a href="tel:+919651725182" className="text-slate-100 hover:text-blue-300 font-medium">
                        +91 96517 25182 (Mon - Sat, 9 AM - 8 PM)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-emerald-600/30 border border-emerald-500/40 rounded-xl flex items-center justify-center shrink-0 text-lg">
                      💬
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">WhatsApp Claim Support</p>
                      <a 
                        href="https://wa.me/919651725182" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-slate-100 hover:text-emerald-300 font-medium"
                      >
                        +91 96517 25182 (24x7 Emergency)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-600/30 border border-blue-500/40 rounded-xl flex items-center justify-center shrink-0 text-lg">
                      📍
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Registered Office</p>
                      <p className="text-slate-100 font-medium">Policy Wazir Technologies Pvt. Ltd., Delhi, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/80 p-4 rounded-2xl">
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  🔒 <strong className="text-white">Strict Zero-Spam Policy:</strong> Your information is securely stored and never shared with telemarketing call centers.
                </p>
              </div>
            </div>

            {/* RIGHT CARD: INQUIRY FORM */}
            <div className="lg:col-span-7 p-8 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                    />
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
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-13 pr-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Inquiry Category
                    </label>
                    <select
                      name="policyType"
                      defaultValue="Health Insurance"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm font-semibold focus:ring-2 focus:ring-blue-600 focus:outline-none transition"
                    >
                      <option value="Health Insurance">Health Insurance (Family/Individual)</option>
                      <option value="Term Life Insurance">Term Life Cover (₹1 Cr+)</option>
                      <option value="Car & Motor Insurance">Car / 2-Wheeler Insurance</option>
                      <option value="Claim Assistance">Claim Settlement Assistance</option>
                      <option value="Corporate / Group Cover">Corporate / Group Health Cover</option>
                      <option value="General Inquiry">General Query</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    How can our advisory team assist you? *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us what you are looking for (sum insured preferences, pre-existing conditions, claim queries)..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-base py-4 rounded-xl transition duration-200 shadow-md shadow-blue-700/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {loading ? 'Submitting to CRM...' : 'Send Inquiry to Advisors'}
                </button>

                {formStatus === 'SUCCESS' && (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm font-medium flex items-center gap-3">
                    <span className="text-xl">✅</span>
                    <div>
                      <strong className="block">Message Received Successfully!</strong>
                      Your inquiry has been logged into our support queue. An advisor will contact you within 24 hours.
                    </div>
                  </div>
                )}

                {formStatus === 'ERROR' && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-sm font-medium flex items-center gap-3">
                    <span className="text-xl">❌</span>
                    <div>
                      <strong className="block">Submission Failed</strong>
                      Please verify your details and network connection, then try again.
                    </div>
                  </div>
                )}
              </form>
            </div>

          </div>
        </div>
      </main>

      {/* 4. FOOTER */}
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