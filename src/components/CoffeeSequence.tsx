"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowDown, Loader2 } from 'lucide-react';

export default function CoffeeSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // useScroll tracks the progress of the scroll container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // useSpring smooths out the scroll interactions, making it jitter-free
  const smoothScrollYProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];
    const totalFrames = 120;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      
      img.onload = () => {
        loadedCount++;
        const progress = Math.floor((loadedCount / totalFrames) * 100);
        setLoadingProgress(progress);
        
        if (loadedCount === totalFrames) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        console.error(`Failed to load frame_${i}.webp`);
        // If an image fails, increment progress anyway to avoid blocking user experience
        loadedCount++;
        const progress = Math.floor((loadedCount / totalFrames) * 100);
        setLoadingProgress(progress);
        
        if (loadedCount === totalFrames) {
          setIsLoaded(true);
        }
      };

      tempImages.push(img);
    }
    imagesRef.current = tempImages;
  }, []);

  // Frame rendering logic
  const drawFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalFrames = 120;
    // Map progress (0 to 1) to frame index (1 to 120)
    const frameIndex = Math.min(totalFrames, Math.max(1, Math.floor(progress * totalFrames) + 1));
    const img = imagesRef.current[frameIndex - 1];
    
    if (!img || !img.complete) return;

    // Aspect-ratio contain scaling logic
    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let drawX = 0;
    let drawY = 0;

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas ratio
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      drawY = (canvas.height - drawHeight) / 2;
    } else {
      // Image is taller than canvas ratio
      drawHeight = canvas.height;
      drawWidth = canvas.height * imgRatio;
      drawX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Handle resizing and initial rendering when loaded
  useEffect(() => {
    if (!isLoaded) return;

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      drawFrame(smoothScrollYProgress.get());
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial sizing and rendering

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded]);

  // Handle real-time scroll updates and redraw
  useMotionValueEvent(smoothScrollYProgress, "change", (latest) => {
    if (isLoaded) {
      drawFrame(latest);
    }
  });

  // Scrollytelling overlay animations (Opacity and translate-Y)
  const opacityA = useTransform(smoothScrollYProgress, [0.0, 0.1, 0.1, 0.2], [0, 1, 1, 0]);
  const yA = useTransform(smoothScrollYProgress, [0.0, 0.1, 0.1, 0.2], [20, 0, 0, -20]);

  const opacityB = useTransform(smoothScrollYProgress, [0.25, 0.35, 0.35, 0.45], [0, 1, 1, 0]);
  const yB = useTransform(smoothScrollYProgress, [0.25, 0.35, 0.35, 0.45], [20, 0, 0, -20]);

  const opacityC = useTransform(smoothScrollYProgress, [0.5, 0.6, 0.6, 0.7], [0, 1, 1, 0]);
  const yC = useTransform(smoothScrollYProgress, [0.5, 0.6, 0.6, 0.7], [20, 0, 0, -20]);

  const opacityD = useTransform(smoothScrollYProgress, [0.75, 0.85, 0.85, 0.95], [0, 1, 1, 0]);
  const yD = useTransform(smoothScrollYProgress, [0.75, 0.85, 0.85, 0.95], [20, 0, 0, -20]);

  // Fades out the "Scroll to Explore" indicator
  const scrollIndicatorOpacity = useTransform(smoothScrollYProgress, [0.0, 0.1], [1, 0]);
  const scrollIndicatorY = useTransform(smoothScrollYProgress, [0.0, 0.1], [0, -10]);

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-[#050505]">
      {/* Preloader Screen */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center px-4"
            >
              <div className="flex justify-center mb-6">
                <Loader2 className="w-8 h-8 text-lime-400 animate-spin" />
              </div>
              <h1 className="text-xs font-semibold tracking-[0.4em] text-white/90 uppercase mb-4">
                Artisan Matcha Espresso
              </h1>
              <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
                <motion.div
                  className="h-full bg-lime-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <span className="block mt-3 text-[10px] tracking-[0.2em] text-white/40 tabular-nums">
                {loadingProgress}% LOADED
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Viewport Canvas Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Subtle Ambient Glowing Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(132,204,22,0.035)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,53,4,0.02)_0%,rgba(0,0,0,0)_60%)] pointer-events-none" />

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full max-w-full max-h-full block z-10 select-none pointer-events-none"
        />

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: scrollIndicatorOpacity, y: scrollIndicatorY }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
        >
          <span className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-2">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </motion.div>

        {/* Scrollytelling Beats Text Overlays */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          {/* Beat A: 0-20% */}
          <motion.div
            style={{ opacity: opacityA, y: yA }}
            className="absolute flex flex-col items-center text-center px-6 max-w-2xl"
          >
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.5em] text-lime-400 uppercase mb-3">
              01 / ORIGIN
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white/90 uppercase leading-none">
              PURE PERFECTION
            </h2>
            <p className="text-sm md:text-base font-light text-white/60 mt-4 max-w-md">
              The balance of premium matcha and bold espresso.
            </p>
          </motion.div>

          {/* Beat B: 25-45% */}
          <motion.div
            style={{ opacity: opacityB, y: yB }}
            className="absolute flex flex-col items-center text-center px-6 max-w-2xl"
          >
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.5em] text-lime-400 uppercase mb-3">
              02 / COMPOSITION
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white/90 uppercase leading-none">
              CRYSTALLINE PRECISION
            </h2>
            <p className="text-sm md:text-base font-light text-white/60 mt-4 max-w-md">
              Hand-cut ice, suspended in time.
            </p>
          </motion.div>

          {/* Beat C: 50-70% */}
          <motion.div
            style={{ opacity: opacityC, y: yC }}
            className="absolute flex flex-col items-center text-center px-6 max-w-2xl"
          >
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.5em] text-lime-400 uppercase mb-3">
              03 / FUSION
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white/90 uppercase leading-none">
              FLUID DYNAMICS
            </h2>
            <p className="text-sm md:text-base font-light text-white/60 mt-4 max-w-md">
              Espresso crema meets creamy matcha infusion.
            </p>
          </motion.div>

          {/* Beat D: 75-95% */}
          <motion.div
            style={{ opacity: opacityD, y: yD }}
            className="absolute flex flex-col items-center text-center px-6 max-w-2xl pointer-events-auto"
          >
            <span className="text-[10px] md:text-xs font-semibold tracking-[0.5em] text-lime-400 uppercase mb-3">
              04 / ELEVATION
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white/90 uppercase leading-none">
              TASTE THE CRAFT
            </h2>
            <p className="text-sm md:text-base font-light text-white/60 mt-4 max-w-md mb-8">
              Order your artisan infusion now.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-black text-xs font-bold tracking-[0.25em] uppercase rounded-full hover:bg-lime-400 hover:text-black transition-colors duration-300 shadow-[0_0_30px_rgba(255,255,255,0.08)] hover:shadow-[0_0_30px_rgba(163,230,53,0.3)] cursor-pointer"
            >
              Order Now
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
