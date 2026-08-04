'use client'

import React, { useState, useEffect } from 'react'
import {
  PhoneCall,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle,
  Car,
  FileText,
  Scale,
  ChevronRight,
  Award,
  ArrowRight,
} from 'lucide-react'

export default function Page() {
  const slides = [
    {
      title: 'Präzise Schadensaufnahme vor Ort',
      desc: 'Unsere Gutachter sind innerhalb kürzester Zeit bei Ihnen in Ulm, Neu-Ulm & Umgebung.',
      img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: '100% Unabhängig & Objektiv',
      desc: 'Wir vertreten ausschließlich Ihre Interessen gegenüber der gegnerischen Versicherung.',
      img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: 'Lückenlose Beweissicherung',
      desc: 'Gerichtsfeste Gutachten für die vollständige Regulierung Ihres Schadens.',
      img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=1200',
    },
  ]

  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-slate-900 text-slate-300 text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-medium text-white">24/7 Unfall-Hotline:</span>
            <span>Direkte Hilfe ohne Wartezeit</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-slate-400">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400" /> Region Ulm & Neu-Ulm
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-blue-400" /> DGD Partner
            </span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-slate-900 leading-none">
                SZS<span className="text-blue-600">.</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-0.5">
                Schadenzentrum Süd
              </span>
            </div>

            <div className="h-7 w-[1px] bg-slate-200"></div>

            <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200/60 px-2.5 py-1 rounded-md text-xs font-semibold text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>DGD Partner</span>
            </div>
          </div>

          {/* Call CTA */}
          <a
            href="tel:017663242234"
            className="group flex items-center gap-2.5 bg-slate-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-md transition-all duration-300 text-sm"
          >
            <PhoneCall className="w-4 h-4 text-blue-400 group-hover:text-white transition-colors" />
            <span>0176 63242234</span>
          </a>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative bg-white pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/80 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Text Left */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 tracking-wide">
                  <span>UNABHÄNGIG & SCHNELL</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
                  Unverschuldet im Unfall? <br />
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Wir sichern Ihr Recht.
                  </span>
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Lassen Sie die Schadensabwicklung nicht von der gegnerischen Versicherung diktieren. Als qualifizierte Kfz-Gutachter erstellen wir ein lückenloses Gutachten – für Sie als Geschädigten komplett kostenfrei.
                </p>

                {/* Primary Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <a
                    href="tel:017663242234"
                    className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all text-base"
                  >
                    <PhoneCall className="w-5 h-5" />
                    <span>Jetzt Gutachten anfordern</span>
                  </a>

                  <a
                    href="#kontakt"
                    className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-7 py-4 rounded-xl border border-slate-200 transition-all text-base"
                  >
                    <span>Rückruf vereinbaren</span>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  </a>
                </div>

                {/* USPs */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Kostenlos für Geschädigte</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Vor-Ort Service in 60 Min</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Gerichtsfeste Dokumente</span>
                  </div>
                </div>
              </div>

              {/* Slider Right */}
              <div className="lg:col-span-5">
                <div className="relative bg-slate-900 rounded-3xl p-2 shadow-2xl border border-slate-200">
                  <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden">
                    <img
                      src={slides[activeSlide].img}
                      alt={slides[activeSlide].title}
                      className="w-full h-full object-cover transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent flex flex-col justify-end p-6">
                      <h3 className="text-white font-bold text-lg sm:text-xl">{slides[activeSlide].title}</h3>
                      <p className="text-slate-300 text-xs sm:text-sm mt-1">{slides[activeSlide].desc}</p>
                    </div>
                  </div>

                  {/* Slide Indicators */}
                  <div className="flex gap-2 p-3 justify-center">
                    {slides.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveSlide(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === activeSlide ? 'w-8 bg-blue-500' : 'w-2 bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THREE CORE SERVICES */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">Leistungsspektrum</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Professionelle Kfz-Expertise aus einer Hand
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Unfallgutachten</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Ausführliche Schadensaufnahme inklusive Beweissicherung, Reparaturkostenkalkulation und Wertminderungsberechnung.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Wertgutachten</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Exakte Ermittlung des Fahrzeugwertes für Oldtimer, Gewerbefahrzeuge oder Sonderumbauten vor dem Verkauf oder Import.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Schadenmanagement</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Wir unterstützen Sie bei der direkten Kommunikation mit Fachanwälten und Werkstätten für eine reibungslose Abwicklung.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & CALLBACK FORM */}
        <section id="kontakt" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-900 rounded-3xl p-8 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Schnellkontakt</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Wir helfen sofort. <br />
                  Nehmen Sie Kontakt mit uns auf.
                </h2>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Nach einem Unfall steht Ihnen unser Expertenteam rund um die Uhr zur Verfügung. Rufen Sie direkt an oder hinterlassen Sie eine Nachricht für einen kostenlosen Rückruf.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Telefonische Hotline</div>
                      <div className="font-bold text-lg text-white">0176 63242234</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Einsatzgebiet</div>
                      <div className="font-bold text-white">Ulm, Neu-Ulm & gesamte Region Süd</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Card */}
              <div className="lg:col-span-5 bg-white text-slate-900 p-8 rounded-2xl shadow-xl">
                <h3 className="text-xl font-bold mb-2">Rückruf anfordern</h3>
                <p className="text-xs text-slate-500 mb-6">Wir melden uns innerhalb von 15 Minuten bei Ihnen.</p>

                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                      placeholder="Max Mustermann"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                      Telefonnummer
                    </label>
                    <input
                      type="tel"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                      placeholder="0176 12345678"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all text-sm"
                  >
                    Jetzt Rückruf senden
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-white font-bold text-base">SZS Schadenzentrum Süd</div>
            <div className="text-xs text-slate-500 mt-1">Ihr verlässlicher Kfz-Gutachter in Süddeutschland</div>
          </div>

          <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>24/7 Notfall-Service:</strong> Rund um die Uhr erreichbar nach Verkehrsunfällen
            </span>
          </div>

          <div className="text-xs text-slate-600">
            © {new Date().getFullYear()} SZS Schadenzentrum Süd. Alle Rechte vorbehalten.
          </div>
        </div>
      </footer>
    </div>
  )
}
