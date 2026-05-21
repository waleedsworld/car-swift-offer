
import React, { useState, useEffect } from "react";
import { Shield } from "lucide-react";

interface PageLoaderProps {
  onLoaded: () => void;
}

const PageLoader: React.FC<PageLoaderProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [totalImages, setTotalImages] = useState(0);
  
  // Critical images to preload
  const criticalImages = [
    "/output.png", // Hero background
    "/hero-image.png", // Instant Offer background
    "/uploads/81f60840-ae50-493d-83c5-1fd76ee68afa.png", // Car images
    "/uploads/017bcd51-4a8d-41cf-b0c7-c4ac29688026.png",
    "/uploads/dbfca8c9-20cf-495f-a562-6daf731aa402.png",
    "/uploads/718f76b2-f919-4358-94d5-81148a0d1815.png",
    "/uploads/07920f46-b9e4-4757-9140-0e1f710cc9c8.png",
  ];
  
  useEffect(() => {
    // Set total images count
    setTotalImages(criticalImages.length);
    
    // Preload images
    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        setImagesLoaded(prev => {
          const newCount = prev + 1;
          // Calculate progress percentage
          const newProgress = Math.round((newCount / criticalImages.length) * 100);
          setProgress(newProgress);
          
          // If all images are loaded, wait a moment then call onLoaded
          if (newCount >= criticalImages.length) {
            // Add a slight delay to show 100% progress
            setTimeout(() => {
              onLoaded();
            }, 500);
          }
          return newCount;
        });
      };
      
      // Handle image load errors
      img.onerror = () => {
        console.error(`Failed to load image: ${src}`);
        setImagesLoaded(prev => {
          const newCount = prev + 1;
          const newProgress = Math.round((newCount / criticalImages.length) * 100);
          setProgress(newProgress);
          
          if (newCount >= criticalImages.length) {
            setTimeout(() => {
              onLoaded();
            }, 500);
          }
          return newCount;
        });
      };
    });
    
    // Fallback to ensure the site loads even if images fail
    const fallbackTimer = setTimeout(() => {
      if (progress < 100) {
        console.log("Fallback loader timeout triggered");
        setProgress(100);
        onLoaded();
      }
    }, 8000); // 8 second fallback
    
    return () => clearTimeout(fallbackTimer);
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-mesh-brand text-white">
      {/* Ambient orbs */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-[hsl(var(--brand))]/30 blur-3xl animate-float" />
      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 translate-x-1/2 rounded-full bg-[hsl(var(--brand-accent))]/20 blur-3xl animate-float" style={{ animationDelay: "-3s" }} />

      <div className="relative flex flex-col items-center">
        <div className="mb-8 flex items-center justify-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 backdrop-blur animate-pulse-ring">
            <Shield className="h-9 w-9 text-[hsl(var(--brand-accent))]" />
          </span>
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Snap My Car <span className="text-gradient-brand">AI</span>
          </h1>
        </div>

        {/* Brand gradient progress bar */}
        <div className="mb-4 h-2 w-64 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-brand-gradient transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm text-white/70">
          Loading {imagesLoaded} of {totalImages} assets
          <span className="ml-1 font-semibold text-white">({progress}%)</span>
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
