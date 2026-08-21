'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const setupScroll = () => {
      // Force video duration initialization
      if (!video.duration) return;

      gsap.to(video, {
        currentTime: video.duration,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scroll-wrapper',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1, // Quick responsiveness on mobile touch
        },
      });
    };

    if (video.readyState >= 1) {
      setupScroll();
    } else {
      video.addEventListener('loadedmetadata', setupScroll);
    }

    return () => {
      video.removeEventListener('loadedmetadata', setupScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 h-screen w-screen overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="/background.mp4"
        playsInline
        muted
        preload="auto"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
