'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const WINES = [
  {
    id: 'red',
    name: 'Cabernet Sauvignon',
    type: 'Estate Reserve',
    year: '2019',
    description: 'A bold, full-bodied red with notes of dark cherry, toasted oak, and a velvety finish.',
    bgColor: '#160a0d', 
    accent: 'Ruby',
  },
  {
    id: 'white',
    name: 'Chardonnay',
    type: 'Grand Cru',
    year: '2021',
    description: 'Crisp and elegant, featuring bright citrus, pear, and a smooth vanilla undertone.',
    bgColor: '#2a261c', 
    accent: 'Gold',
  },
  {
    id: 'rose',
    name: 'Provence Rosé',
    type: 'Summer Edition',
    year: '2022',
    description: 'Light, refreshing, with delicate hints of summer strawberry and a crisp floral breeze.',
    bgColor: '#362126', 
    accent: 'Blush',
  }
];

export function WineShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bottlesRef = useRef<(HTMLDivElement | null)[]>([]);
  const textsRef = useRef<(HTMLDivElement | null)[]>([]);
  const floatersRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Initial setup
      gsap.set(bgRef.current, { backgroundColor: WINES[0].bgColor });
      
      // Hide all items except the first one initially
      bottlesRef.current.forEach((el, i) => {
        if (i !== 0) gsap.set(el, { scale: 1.2, opacity: 0, y: 150, rotation: 10 });
      });
      textsRef.current.forEach((el, i) => {
        if (i !== 0) gsap.set(el, { opacity: 0, y: 80 });
      });

      // 2. Main ScrollTrigger Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2, // Smooth scrubbing
        }
      });

      // 3. Build transitions between each wine
      WINES.forEach((wine, i) => {
        if (i === 0) return; // Skip the first one

        const prevBottle = bottlesRef.current[i - 1];
        const currentBottle = bottlesRef.current[i];
        const prevText = textsRef.current[i - 1];
        const currentText = textsRef.current[i];

        // We use absolute time on the timeline based on index (i - 1)
        const startTime = i - 1;

        // Background morph
        tl.to(bgRef.current, { backgroundColor: wine.bgColor, duration: 1, ease: 'none' }, startTime);

        // Previous elements out
        tl.to(prevBottle, { scale: 0.8, opacity: 0, y: -150, rotation: -10, duration: 1, ease: 'power2.inOut' }, startTime);
        tl.to(prevText, { opacity: 0, y: -80, duration: 0.8, ease: 'power2.inOut' }, startTime);

        // Current elements in
        tl.to(currentBottle, { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 1, ease: 'power2.inOut' }, startTime);
        tl.to(currentText, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, startTime + 0.2);
      });

      // 4. Add infinite floating "liquid" animation to inner bottle wrappers
      const innerBottles = gsap.utils.toArray('.bottle-inner');
      innerBottles.forEach((bottle: any, i) => {
        gsap.to(bottle, {
          y: '+=15',
          rotation: '+=1',
          duration: 2.5 + i * 0.2,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut'
        });
      });

      // 5. Floating abstract parallax particles
      floatersRef.current.forEach((floater, i) => {
        // Continuous organic float
        gsap.to(floater, {
          y: '+=30',
          x: '+=20',
          rotation: '+=45',
          duration: 4 + i,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut'
        });
        
        // Scroll-linked parallax
        gsap.to(floater, {
          y: '-=400',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.5 + i * 0.3
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    // Outer container provides scroll height
    <div ref={containerRef} className="relative w-full" style={{ height: `${WINES.length * 100}vh` }}>
      
      {/* Sticky wrapper stays pinned */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Morphing Background */}
        <div ref={bgRef} className="absolute inset-0 z-0 transition-colors duration-100" />
        
        {/* Premium Noise Overlay */}
        <div className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Abstract Parallax Particles */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              ref={el => { floatersRef.current[i] = el; }}
              className="absolute rounded-full blur-3xl mix-blend-screen opacity-20"
              style={{
                width: `${200 + i * 150}px`,
                height: `${200 + i * 150}px`,
                background: i % 2 === 0 
                  ? 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)' 
                  : 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(0,0,0,0) 70%)',
                top: `${5 + i * 15}%`,
                left: `${-10 + i * 20}%`,
              }}
            />
          ))}
        </div>

        {/* Bottles Layer */}
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
          {WINES.map((wine, i) => (
            <div 
              key={`bottle-${wine.id}`} 
              ref={el => { bottlesRef.current[i] = el; }}
              // Responsive positioning: center bottom on mobile, right center on desktop
              className="absolute w-full h-full flex items-end justify-center pb-[5vh] lg:pb-0 lg:items-center lg:justify-end lg:pr-[15%]"
            >
              <div className="bottle-inner relative flex items-center justify-center drop-shadow-2xl">
                {/* 
                  GLASSMORPHISM PLACEHOLDER BOTTLE
                  Replace this wrapper with your actual transparent PNG using Next/Image
                  e.g., <Image src={wine.bottleImg} width={300} height={800} alt={wine.name} />
                */}
                <div className="w-[100px] md:w-[160px] lg:w-[200px] h-[320px] md:h-[500px] lg:h-[600px] rounded-t-full rounded-b-[20px] lg:rounded-b-[40px] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col items-center">
                  <div className="absolute top-0 w-[35px] md:w-[45px] lg:w-[55px] h-[100px] md:h-[150px] lg:h-[180px] bg-gradient-to-b from-black/80 via-black/40 to-transparent z-10" />
                  <div className="absolute top-[-20px] w-full h-full shadow-[inset_0_0_50px_rgba(255,255,255,0.15)] rounded-t-full" />
                  
                  {/* Fake Wine Label */}
                  <div className="mt-[130px] md:mt-[220px] lg:mt-[260px] w-[85%] h-[110px] md:h-[160px] lg:h-[200px] bg-[#fdfbf7] rounded-sm shadow-inner flex flex-col items-center justify-center p-2 lg:p-4 text-center z-20 relative">
                    <div className="w-full h-full border border-black/10 flex flex-col items-center justify-center">
                      <p className="text-[8px] md:text-[10px] lg:text-xs tracking-[0.2em] text-black/60 uppercase">{wine.type}</p>
                      <h3 className="font-serif text-sm md:text-lg lg:text-xl text-black/90 mt-1 lg:mt-2 leading-tight px-1">{wine.name}</h3>
                      <div className="w-4 h-[1px] bg-black/30 my-1 lg:my-3" />
                      <p className="text-[10px] lg:text-xs text-black/80 font-serif italic">{wine.year}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Text / Content Layer */}
        <div className="absolute inset-0 z-40 pointer-events-none">
          <div className="w-full h-full relative mx-auto max-w-[1600px]">
            {WINES.map((wine, i) => (
              <div 
                key={`text-${wine.id}`} 
                ref={el => { textsRef.current[i] = el; }}
                // Responsive positioning: top on mobile, left on desktop
                className="absolute top-0 left-0 w-full h-full flex flex-col justify-start pt-[12vh] lg:justify-center lg:pt-0 lg:w-1/2 px-6 md:px-16 lg:px-24"
              >
                <div className="overflow-hidden mb-2 lg:mb-4">
                  <p className="text-white/60 tracking-[0.3em] text-xs md:text-sm uppercase font-light">
                    {wine.type}
                  </p>
                </div>
                <div className="overflow-hidden mb-4 lg:mb-8">
                  <h2 className="text-white text-5xl md:text-7xl lg:text-8xl font-serif tracking-tighter leading-[1.05] drop-shadow-lg">
                    {wine.name}
                  </h2>
                </div>
                <div className="overflow-hidden mb-8 lg:mb-12">
                  <p className="text-white/80 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-sm lg:max-w-md drop-shadow-md">
                    {wine.description}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <button className="px-6 py-3 lg:px-8 lg:py-4 border border-white/30 text-white hover:bg-white hover:text-black transition-colors duration-500 tracking-[0.15em] text-xs lg:text-sm uppercase pointer-events-auto backdrop-blur-sm">
                    Discover More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
