'use client'

import { useState, useEffect } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@primer/octicons-react'

interface CarouselProps {
  images: Array<{ src: string; alt: string }>
  autoplayInterval?: number
}

export function ImageCarousel({ images, autoplayInterval = 4000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // Autoplay logic
  useEffect(() => {
    if (images.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
      setProgress(0)
    }, autoplayInterval)

    return () => clearInterval(interval)
  }, [images.length, autoplayInterval])

  // Progress bar animation
  useEffect(() => {
    const step = 100 / (autoplayInterval / 50)
    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + step
        return newProgress > 100 ? 100 : newProgress
      })
    }, 50)

    return () => clearInterval(timer)
  }, [autoplayInterval])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    setProgress(0)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length)
    setProgress(0)
  }

  return (
    <div className="relative w-full max-w-sm sm:max-w-xl md:max-w-3xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl border border-slate-200">
      {/* Progress bars (Instagram story style) */}
      <div className="absolute top-0 left-0 right-0 z-10 flex gap-1 p-2 bg-gradient-to-b from-black/30 to-transparent">
        {images.map((_, idx) => (
          <div
            key={idx}
            className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden"
          >
            {idx === currentIndex && (
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{
                  width: `${progress}%`,
                  transitionDuration: '50ms',
                }}
              />
            )}
            {idx < currentIndex && (
              <div className="h-full w-full bg-white" />
            )}
          </div>
        ))}
      </div>

      {/* Image container */}
      <div className="relative aspect-video bg-slate-100 overflow-hidden">
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-slate-900 p-2 rounded-full transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeftIcon size={24} />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-slate-900 p-2 rounded-full transition-colors"
            aria-label="Next image"
          >
            <ChevronRightIcon size={24} />
          </button>
        </>
      )}

      {/* Slide indicator dots */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx)
                setProgress(0)
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? 'bg-white w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to image ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
