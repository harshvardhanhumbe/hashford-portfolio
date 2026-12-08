"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Total frames in the new .png sequence (000 to 119)
  const FRAME_COUNT = 120;

  // Track scroll progress across the 500vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll 0 -> 1 to frame 0 -> 119
  const currentFrame = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // 1. Preload all images
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        const frameIndex = i.toString().padStart(3, "0");
        img.src = `/sequence/frame_${frameIndex}_delay-0.066s.png`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            if (loadedCount === FRAME_COUNT) {
              setImagesLoaded(true);
            }
            resolve(null);
          };
          // Fail gracefully if an image is missing
          img.onerror = () => resolve(null);
        });
        
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    loadImages();
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img) return;

    // Handle high-DPI displays
    const dpr = window.devicePixelRatio || 1;
    // Set actual size in memory (scaled to account for extra pixel density)
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    // Normalize coordinate system to use css pixels
    // Save to reset scale after
    ctx.save();
    ctx.scale(dpr, dpr);

    // Object-fit: cover logic
    const hRatio = window.innerWidth / img.width;
    const vRatio = window.innerHeight / img.height;
    const ratio = Math.max(hRatio, vRatio);
    
    const centerShift_x = (window.innerWidth - img.width * ratio) / 2;
    const centerShift_y = (window.innerHeight - img.height * ratio) / 2;

    // Clear previous frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw centered and covered
    ctx.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
    
    ctx.restore();
  }, [images]);

  // 2. Draw the initial frame once loaded
  useEffect(() => {
    if (imagesLoaded && images.length > 0 && canvasRef.current) {
      drawFrame(0);
    }
  }, [imagesLoaded, images, drawFrame]);

  // 3. Reactively draw frames based on scroll
  useMotionValueEvent(currentFrame, "change", (latest) => {
    if (imagesLoaded) {
      drawFrame(Math.round(latest));
    }
  });

  // 4. Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (imagesLoaded) {
        drawFrame(Math.round(currentFrame.get()));
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded, currentFrame, drawFrame]);

  return (
    <div ref={containerRef} className="h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          // Set display size (css pixels)
          style={{ width: "100%", height: "100%" }}
        />
        
        {/* Loading state indicator */}
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212]">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 rounded-full border-2 border-zinc-800 border-t-white animate-spin" />
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Loading Canvas Sequence...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
