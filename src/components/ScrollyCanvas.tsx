'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 4;
const FALLBACK_GRADIENTS = [
  ['#0052D4', '#4364F7', '#6FB1FC'],
  ['#0D0221', '#0F5257', '#0B2545'],
  ['#1A1A1D', '#3B1C32', '#6A1B4D'],
  ['#021526', '#03346E', '#6EACDA'],
];

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Direct width/height setup
    const setDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setDimensions();

    const sequence = { frame: 0 };
    const images: HTMLImageElement[] = [];

    // Instant Draw Function
    const render = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      const img = images[sequence.frame];

      if (img && img.complete && img.naturalWidth !== 0) {
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        context.drawImage(
          img,
          0,
          0,
          img.width,
          img.height,
          centerShift_x,
          centerShift_y,
          img.width * ratio,
          img.height * ratio
        );
      } else {
        // Instant Fallback Gradient Rendering
        const colors = FALLBACK_GRADIENTS[sequence.frame] || FALLBACK_GRADIENTS[0];
        const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(0.5, colors[1]);
        gradient.addColorStop(1, colors[2]);
        context.fillStyle = gradient;
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    // 1. Force immediate render before any async loads
    render();

    // 2. Preload frame assets
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frame_${i}.jpg`;
      img.onload = render;
      images.push(img);
    }

    // 3. GSAP Scroll Binding
    const trigger = gsap.to(sequence, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: '#scroll-wrapper',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1,
        onUpdate: render,
      },
    });

    const handleResize = () => {
      setDimensions();
      render();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      trigger.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 h-screen w-screen object-cover pointer-events-none"
    />
  );
}
