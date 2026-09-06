"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function TargoAbout() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const playVideo = () => {
      video.play().catch(() => {});
    };

    playVideo();
    const interval = setInterval(playVideo, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-[linear-gradient(180deg,#020617_0%,#0f172a_100%)] border-b border-slate-800 py-24 font-['Quantico'] overflow-hidden">
      <div className="max-w-7xl mx-auto pl-4 sm:pl-6 lg:pl-8 pr-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Staircase Header Column */}
          <div className="lg:col-span-6 pr-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none uppercase">
              <span className="block">ABOUT</span>
              <span className="block text-[#15BCDF] ml-[min(160px,18vw)]">BYTEOPS</span>
            </h2>

            <p className="max-w-lg mt-8 ml-[min(160px,18vw)] text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              ByteOps builds the cloud testing and deployment infrastructure modern engineering teams rely on. From automated pipelines to full-scale cloud security audits, we make sure your software ships fast and breaks nothing.
            </p>

            <div className="mt-8 ml-[min(160px,18vw)]">
              <Link href="/about" className="btn-targo">
                <span>Learn More</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Video with Cyan Hue Overlay */}
          <div className="lg:col-span-6 flex justify-end">
            <div className="relative w-full max-w-[644px]">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-auto object-cover block"
              >
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-[#15BCDF] mix-blend-hue pointer-events-none z-10" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
