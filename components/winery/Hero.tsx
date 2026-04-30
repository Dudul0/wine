'use client';

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mountainRef = useRef(null)
  const hillLeftRef = useRef(null)
  const hillRightRef = useRef(null)
  const vineyardRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // 1. Создаем основной таймлайн для появления
      const tl = gsap.timeline({
        onComplete: () => {
          // 2. Только когда появление закончилось, активируем ScrollTrigger
          // Это предотвратит конфликт и резкие прыжки
          initScrollAnimations();
        }
      });

      // ВСТУПИТЕЛЬНАЯ АНИМАЦИЯ (настраиваем как тебе нравится)
      tl.fromTo(vineyardRef.current, 
        { opacity: 0, y: 150, scale: 1.1 }, 
        { opacity: 1, y: 50, scale: 1, duration: 1.5, ease: "power2.out" }
      )
      .fromTo([hillLeftRef.current, hillRightRef.current], 
        { opacity: 0, y: 100 }, 
        { opacity: 1, y: 30, duration: 1.2, ease: "power2.out" }, 
        "-=1" // Наложение анимаций
      )
      .fromTo(mountainRef.current, 
        { opacity: 0, y: 80 }, 
        { opacity: 1, y: -30, duration: 1.5, ease: "power2.out" }, 
        "-=1"
      );

      function initScrollAnimations() {
        // ПАРАЛЛАКС ПРИ СКРОЛЛЕ
        // Vineyard
        gsap.to(vineyardRef.current, {
          y: -5, // Небольшой сдвиг вверх при скролле
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            scrub: 1.3
          }
        });

        // Hills
      //   gsap.to(hillLeftRef.current, {
      //     y: -120,
      //     scrollTrigger: { trigger: containerRef.current, scrub: 1 }
      //   });
        
      //   gsap.to(hillRightRef.current, {
      //     y: -160,
      //     scrollTrigger: { trigger: containerRef.current, scrub: 1.2 }
      //   });

      //   // Mountain
      //   gsap.to(mountainRef.current, {
      //     y: -30,
      //     scrollTrigger: { trigger: containerRef.current, scrub: true }
      //   });
      }

    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-[#71a3ff86]">

      {/* Слой Горы */}
      <div ref={mountainRef} className="absolute inset-0 w-full z-10">
        <Image src="/images/paralax/layer-1-mount1.avif" fill className="object-fit" alt="Mountain" priority />
      </div>

      {/* Левый холм */}
      <div ref={hillLeftRef} className="absolute inset-y-0 left-0 z-20 w-1/2">
        <Image src="/images/paralax/layer-3-hill.avif" fill className="object-contain object-bottom-left scale-x-[-1]" alt="Hill Left" />
      </div>

      {/* Правый холм */}
      <div ref={hillRightRef} className="absolute inset-y-0 right-0 w-1/2 z-20">
        <Image src="/images/paralax/layer-3-hill.avif" fill className="object-contain object-bottom-right" alt="Hill Right" />
      </div>

      {/* Виноградники */}
      <div ref={vineyardRef} className="absolute inset-x-0 w-full bottom-0 h-1/2 z-40" style={{ transform: 'translateZ(100px)' }}>
        <Image src="/images/paralax/layer-4-vineyard.avif" fill className="object-fit object-bottom" alt="Vineyard" />
      </div>


      <div className="relative z-[100] h-full flex items-center justify-center pointer-events-none">
        <h1 className="text-white text-9xl font-serif tracking-tighter uppercase">Parahat</h1>
      </div>

    </section>
  )
}