"use client"

import React, { useState, useEffect } from 'react'
import { Phone, Calendar, CheckCircle2, ShieldCheck, Clock, ChevronLeft, ChevronRight } from 'lucide-react'

// Hier kannst du später deine eigenen Unfall-Bilder eintragen
const images = [
  "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800", // Bild 1
  "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=800", // Bild 2
  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800"  // Bild 3
]

const SLIDE_DURATION = 5000; // 5 Sekunden pro Bild
const UPDATE_INTERVAL = 50;  // Animations-Geschwindigkeit

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // Logik für den Insta-Story Balken
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
          return 0
        }
        return prev + (100 / (SLIDE_DURATION / UPDATE_INTERVAL))
      })
    }, UPDATE_INTERVAL)

    return () => clearInterval(timer)
  }, [currentIndex])

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    setProgress(0)
  }

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
    setProgress(0)
  }

  return (
    <section className="bg-slate-50 text-slate-900 py-12 lg:py-20 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Linke Spalte: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-950 px-3 py-1 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-800" />
              Unabhängig & Zertifiziert · Region Ulm & Süddeutschland
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Unfall gehabt? <br />
              <span className="text-blue-900">Wir dokumentieren Ihren Schaden.</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Als geschädigter Autofahrer müssen Sie nicht auf das Gutachten der gegnerischen Versicherung warten. Wir erstellen Ihr unabhängiges Kfz-Gutachten – schnell, präzise und für Sie als Unschuldigen komplett kostenlos.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a href="tel:017663242234" className="inline-flex items-center justify-center gap-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold px-6 py-3.5 rounded-lg text-base shadow-md transition-all">
                <Phone className="w-5 h-5" />
                0176 63242234
              </a>
              <a href="mailto:info@sz-sued.de" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold px-6 py-3.5 rounded-lg text-base border border-slate-300 shadow-sm transition-all">
                <Calendar className="w-5 h-5 text-slate-500" />
                Termin vereinbaren
              </a>
            </div>
          </div>

          {/* Rechte Spalte: Insta-Story Slider */}
          <div className="lg:col-span-5">
            {/* Hier sind die abgerundeten Ecken (rounded-2xl) */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xl group aspect-[4/3] w-full">
              
              {/* Insta-Story Fortschrittsbalken */}
              <div className="absolute top-0 left-0 right-0 z-20 flex gap-1.5 p-4 bg-gradient-to-b from-black/60 to-transparent">
                {images.map((_, idx) => (
                  <div key={idx} className="h-1.5 flex-1 bg-white/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-[50ms] ease-linear"
                      style={{
                        width: idx < currentIndex ? '100%' : idx === currentIndex ? `${progress}%` : '0%'
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Das eigentliche Bild */}
              <img
                src={images[currentIndex]} 
                alt="Kfz Schadensaufnahme"
                className="w-full h-full object-cover"
              />

              {/* Pfeile zum manuellen Weiterklicken (erscheinen beim drüberfahren) */}
              <button onClick={goToPrev} className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={goToNext} className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Kleiner Text unter dem Bild */}
            <div className="mt-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
              <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Vor-Ort-Service</p>
              <p className="text-sm font-semibold text-slate-800 mt-0.5">
                Fotodokumentation & Schadensanalyse direkt am Unfallort.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}