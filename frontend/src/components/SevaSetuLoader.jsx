import React, { useState, useEffect } from 'react';

/**
 * SevaSetuLoader — Official Branded Loading & Motion Animation
 * 
 * Features:
 * - Seva Setu brand logo with smooth floating & breathing motion
 * - Concentric digital blue and saffron ripple waves
 * - Ambient radial glowing gradient blur
 * - Shimmering multi-color progress indicator bar
 * - Supports full-screen mode or embedded section mode
 */
const SevaSetuLoader = ({
  message = 'Loading verified services...',
  submessage = 'Connecting Citizens with Government Services • West Bengal',
  fullScreen = false,
  size = 'md', // 'sm' | 'md' | 'lg'
  showProgress = true,
  className = '',
}) => {
  const [logoLoaded, setLogoLoaded] = useState(true);

  // Logo dimensions by size variant
  const sizeConfig = {
    sm: {
      logoHeight: 'h-9',
      haloSize: 'w-24 h-24',
      glowSize: 'w-28 h-28',
      barWidth: 'w-36',
      titleSize: 'text-xs',
      subSize: 'text-[10px]',
      padding: 'py-6 px-4',
    },
    md: {
      logoHeight: 'h-14 sm:h-16',
      haloSize: 'w-36 h-36',
      glowSize: 'w-44 h-44',
      barWidth: 'w-48 sm:w-56',
      titleSize: 'text-sm sm:text-base',
      subSize: 'text-xs',
      padding: 'py-12 px-6',
    },
    lg: {
      logoHeight: 'h-16 sm:h-20',
      haloSize: 'w-44 h-44 sm:w-52 sm:h-52',
      glowSize: 'w-52 h-52 sm:w-64 h-64',
      barWidth: 'w-56 sm:w-72',
      titleSize: 'text-base sm:text-lg',
      subSize: 'text-xs sm:text-sm',
      padding: 'py-16 px-6',
    },
  }[size] || {
    logoHeight: 'h-14 sm:h-16',
    haloSize: 'w-36 h-36',
    glowSize: 'w-44 h-44',
    barWidth: 'w-48 sm:w-56',
    titleSize: 'text-sm sm:text-base',
    subSize: 'text-xs',
    padding: 'py-12 px-6',
  };

  const content = (
    <div className={`flex flex-col items-center justify-center text-center select-none ${sizeConfig.padding} ${className}`}>
      {/* Motion Stage Container */}
      <div className="relative flex items-center justify-center mb-6">
        {/* Layer 1: Ambient Glowing Radial Gradient Blur */}
        <div
          className={`absolute rounded-full bg-gradient-to-tr from-[#173B72]/30 via-[#2878C8]/35 to-[#F39A32]/30 blur-2xl pointer-events-none animate-sevasetu-glow ${sizeConfig.glowSize}`}
        />

        {/* Layer 2: Expanding Saffron Ripple Wave */}
        <div
          className={`absolute rounded-full border border-[#F39A32]/40 pointer-events-none animate-sevasetu-ripple-1 ${sizeConfig.haloSize}`}
        />

        {/* Layer 3: Expanding Digital Blue Ripple Wave */}
        <div
          className={`absolute rounded-full border border-[#2878C8]/40 pointer-events-none animate-sevasetu-ripple-2 ${sizeConfig.haloSize}`}
        />

        {/* Layer 4: Rotating Dashed Halo Orbit */}
        <div
          className={`absolute rounded-full border border-dashed border-[#2878C8]/25 pointer-events-none animate-sevasetu-spin-slow ${sizeConfig.haloSize}`}
        />

        {/* Layer 5: Floating Seva Setu Logo */}
        <div className="relative z-10 p-3 sm:p-4 rounded-2xl bg-white/80 shadow-md backdrop-blur-xs border border-white/90 animate-sevasetu-float transition-all">
          {logoLoaded ? (
            <img
              src="/assets/brand/seva-setu-logo.png"
              alt="Seva Setu"
              className={`${sizeConfig.logoHeight} w-auto object-contain drop-shadow-xs`}
              onError={() => setLogoLoaded(false)}
            />
          ) : (
            /* Elegant Fallback Emblem if image fails to render */
            <div className="flex items-center gap-2 px-2 py-1">
              <div className="w-10 h-10 rounded-xl bg-[#173B72] text-white flex items-center justify-center font-black text-sm tracking-tighter shadow-inner">
                SS
              </div>
              <span className="text-base font-extrabold text-[#173B72] tracking-tight">
                Seva Setu
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Brand Progress Shimmer Bar */}
      {showProgress && (
        <div className={`relative h-1.5 rounded-full bg-slate-200/80 overflow-hidden mb-3.5 shadow-inner ${sizeConfig.barWidth}`}>
          <div className="absolute inset-y-0 w-1/2 rounded-full bg-gradient-to-r from-[#173B72] via-[#2878C8] to-[#F39A32] animate-sevasetu-shimmer" />
        </div>
      )}

      {/* Title with Animated Loading Dots */}
      {message && (
        <h4 className={`font-bold text-[#173B72] tracking-tight flex items-center justify-center gap-1.5 mb-1 ${sizeConfig.titleSize}`}>
          <span>{message}</span>
          <span className="inline-flex gap-0.5 ml-0.5">
            <span className="w-1 h-1 rounded-full bg-[#2878C8] animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1 h-1 rounded-full bg-[#173B72] animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1 h-1 rounded-full bg-[#F39A32] animate-bounce" />
          </span>
        </h4>
      )}

      {/* Supporting Subtitle */}
      {submessage && (
        <p className={`text-slate-500 max-w-sm leading-relaxed font-medium ${sizeConfig.subSize}`}>
          {submessage}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/85 backdrop-blur-md animate-fade-in">
        {content}
      </div>
    );
  }

  return content;
};

export default SevaSetuLoader;
