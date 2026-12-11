import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type HeroAnimationMode = 'quant-bridge' | 'gif' | 'html' | 'custom';

export interface HeroAnimationSlotConfig {
  mode: HeroAnimationMode;
  /** Path or URL to company GIF animation when mode === 'gif'. */
  gifSrc?: string;
  gifAlt?: string;
  /** Path or URL to standalone HTML animation when mode === 'html'. */
  htmlSrc?: string;
  htmlTitle?: string;
}

/**
 * Single-place swap configuration for the Home hero backdrop animation.
 * To swap in the company's GIF or HTML animation later, change `mode`
 * and provide `gifSrc` or `htmlSrc` here (or pass props to <HeroAnimationSlot />).
 */
export const heroAnimationConfig: HeroAnimationSlotConfig = {
  mode: 'quant-bridge',
  gifSrc: '',
  gifAlt: 'Static IP routing animation',
  htmlSrc: '',
  htmlTitle: 'IP Store routing animation',
};

interface HeroAnimationSlotProps {
  mode?: HeroAnimationMode;
  gifSrc?: string;
  gifAlt?: string;
  htmlSrc?: string;
  htmlTitle?: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Isolated Home hero background animation slot.
 * Default renders the dark obsidian isometric Quant Bridge SVG pulse scene
 * (`#brand` / `#brandLite` gradients, halo ellipse, bloom filter, and p1-p49 pulses).
 */
export function HeroAnimationSlot({
  mode = heroAnimationConfig.mode,
  gifSrc = heroAnimationConfig.gifSrc,
  gifAlt = heroAnimationConfig.gifAlt ?? 'Static IP routing animation',
  htmlSrc = heroAnimationConfig.htmlSrc,
  htmlTitle = heroAnimationConfig.htmlTitle ?? 'IP Store routing animation',
  children,
  className,
}: HeroAnimationSlotProps) {
  if (mode === 'custom' && children) {
    return (
      <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
        {children}
      </div>
    );
  }

  if (mode === 'gif' && gifSrc) {
    return (
      <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
        <img
          src={gifSrc}
          alt={gifAlt}
          className="h-full w-full object-cover object-center opacity-90"
        />
      </div>
    );
  }

  if (mode === 'html' && htmlSrc) {
    return (
      <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
        <iframe
          src={htmlSrc}
          title={htmlTitle}
          tabIndex={-1}
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <QuantBridgeScene />
    </div>
  );
}

/**
 * Embedded Quant Bridge isometric pulse scene from quant-bridge-animation.html.
 * Animation pauses automatically under prefers-reduced-motion: reduce.
 */
function QuantBridgeScene() {
  return (
    <svg
      className="qb-hero-scene h-full w-full"
      viewBox="60 -40 1320 920"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Data pulses travelling between two infrastructure platforms"
      focusable="false"
    >
      <defs>
        <linearGradient id="brand" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="1320" y2="0">
          <stop offset="0" stopColor="#1D4ED8" />
          <stop offset=".22" stopColor="#1D4ED8" />
          <stop offset=".42" stopColor="#0D9488" />
          <stop offset=".7" stopColor="#059669" />
          <stop offset="1" stopColor="#84CC16" />
        </linearGradient>
        <linearGradient id="brandLite" gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="1320" y2="0">
          <stop offset="0" stopColor="#93B4FF" />
          <stop offset=".42" stopColor="#5EEAD4" />
          <stop offset=".7" stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#D9F99D" />
        </linearGradient>
        <linearGradient id="topL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#161B30" />
          <stop offset="1" stopColor="#1C2340" />
        </linearGradient>
        <linearGradient id="topR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#161B30" />
          <stop offset="1" stopColor="#1C2340" />
        </linearGradient>
        <linearGradient id="wallL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#131938" />
          <stop offset="1" stopColor="#0A0E1D" />
        </linearGradient>
        <linearGradient id="wallR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#151B3B" />
          <stop offset="1" stopColor="#0A0E1D" />
        </linearGradient>
        <linearGradient id="faceT" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A4468" />
          <stop offset="1" stopColor="#2B3353" />
        </linearGradient>
        <linearGradient id="faceL" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#262E4D" />
          <stop offset="1" stopColor="#171C33" />
        </linearGradient>
        <linearGradient id="faceR" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2039" />
          <stop offset="1" stopColor="#0F1326" />
        </linearGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#10B981" stopOpacity=".24" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0" />
        </radialGradient>
        <filter id="bloom" x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <ellipse className="qb-halo-breathe" cx="725" cy="475" rx="330" ry="120" fill="url(#halo)" />

      <polygon fill="url(#topL)" points="-20.0,165.0 590.0,470.0 -290.0,910.0 -20.0,910.0" />
      <polygon fill="url(#wallL)" points="590.0,470.0 590.0,910.0 -290.0,910.0" />
      <path className="rim" d="M-20.0 165.0 L590.0 470.0 L-290.0 910.0 M590 470 L590 910" />
      <polygon fill="url(#topR)" points="860.0,410.0 1460.0,110.0 1460.0,710.0" />
      <polygon fill="url(#wallR)" points="860.0,410.0 1460.0,710.0 1460.0,910.0 860.0,910.0" />
      <path className="rim" d="M1460.0 110.0 L860.0 410.0 L1460.0 710.0 M860 410 L860 910" />

      <g className="base">
        <path d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" />
        <path d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" />
        <path d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" />
        <path d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" />
        <path d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" />
        <path d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" />
        <path d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" />
        <path d="M30.0 560.0 L130.0 610.0 L190.0 580.0" opacity=".6" />
        <path d="M40.0 300.0 L120.0 340.0 L60.0 370.0" opacity=".6" />
        <path d="M300.0 560.0 L360.0 590.0 L300.0 620.0" opacity=".6" />
        <path d="M1100.0 300.0 L1160.0 270.0 L1250.0 315.0" opacity=".6" />
        <path d="M1280.0 470.0 L1360.0 430.0 L1420.0 460.0" opacity=".6" />
        <path d="M1110.0 500.0 L1170.0 530.0 L1240.0 495.0" opacity=".6" />
        <path d="M1310.0 560.0 L1380.0 525.0 L1440.0 555.0" opacity=".6" />
      </g>

      <g className="nodes">
        <circle cx="202.0" cy="358.0" r="3.2" />
        <circle cx="1180.0" cy="308.0" r="3.2" />
        <circle cx="48.0" cy="377.0" r="3.2" />
        <circle cx="1114.0" cy="357.0" r="3.2" />
        <circle cx="224.0" cy="401.0" r="3.2" />
        <circle cx="1248.0" cy="306.0" r="3.2" />
        <circle cx="90.0" cy="465.0" r="3.2" />
        <circle cx="1210.0" cy="385.0" r="3.2" />
        <circle cx="234.0" cy="604.0" r="3.2" />
        <circle cx="1178.0" cy="524.0" r="3.2" />
        <circle cx="168.0" cy="653.0" r="3.2" />
        <circle cx="1344.0" cy="623.0" r="3.2" />
        <circle cx="302.0" cy="602.0" r="3.2" />
        <circle cx="1250.0" cy="592.0" r="3.2" />
        <circle cx="30.0" cy="560.0" r="3.2" />
        <circle cx="190.0" cy="580.0" r="3.2" />
        <circle cx="40.0" cy="300.0" r="3.2" />
        <circle cx="60.0" cy="370.0" r="3.2" />
        <circle cx="300.0" cy="560.0" r="3.2" />
        <circle cx="300.0" cy="620.0" r="3.2" />
        <circle cx="1100.0" cy="300.0" r="3.2" />
        <circle cx="1250.0" cy="315.0" r="3.2" />
        <circle cx="1280.0" cy="470.0" r="3.2" />
        <circle cx="1420.0" cy="460.0" r="3.2" />
        <circle cx="1110.0" cy="500.0" r="3.2" />
        <circle cx="1240.0" cy="495.0" r="3.2" />
        <circle cx="1310.0" cy="560.0" r="3.2" />
        <circle cx="1440.0" cy="555.0" r="3.2" />
      </g>

      <g className="glow" filter="url(#bloom)">
        <path className="pulse tail p1" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="150 320" opacity="0.45" />
        <path className="pulse g p5" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="60 410" opacity="0.90" />
        <path className="pulse tail p7" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="150 410" opacity="0.36" />
        <path className="pulse g p11" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="60 500" opacity="0.72" />
        <path className="pulse tail p13" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="150 280" opacity="0.41" />
        <path className="pulse g p17" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="60 370" opacity="0.83" />
        <path className="pulse tail p19" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="150 370" opacity="0.45" />
        <path className="pulse g p23" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="60 460" opacity="0.90" />
        <path className="pulse tail p25" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="150 450" opacity="0.35" />
        <path className="pulse g p29" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="60 540" opacity="0.70" />
        <path className="pulse tail p31" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="150 300" opacity="0.43" />
        <path className="pulse g p35" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="60 390" opacity="0.85" />
        <path className="pulse tail p37" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="150 390" opacity="0.38" />
        <path className="pulse g p41" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="60 480" opacity="0.77" />
      </g>

      <g className="core">
        <path className="pulse tail p2" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="150 320" opacity="0.50" />
        <path className="pulse mid p3" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="70 400" opacity="0.85" />
        <path className="pulse head p4" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="26 444" opacity="1.00" />
        <path className="pulse spark p6" d="M202.0 358.0 L442.0 478.0 L632.9 478.0 L752.9 418.0 L960.0 418.0 L1180.0 308.0" strokeDasharray="10 460" opacity="0.75" />
        <path className="pulse tail p8" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="150 410" opacity="0.40" />
        <path className="pulse mid p9" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="70 490" opacity="0.68" />
        <path className="pulse head p10" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="26 534" opacity="0.80" />
        <path className="pulse spark p12" d="M48.0 377.0 L128.0 337.0 L428.0 487.0 L635.3 487.0 L755.3 427.0 L974.0 427.0 L1114.0 357.0" strokeDasharray="10 550" opacity="0.60" />
        <path className="pulse tail p14" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="150 280" opacity="0.46" />
        <path className="pulse mid p15" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="70 360" opacity="0.78" />
        <path className="pulse head p16" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="26 404" opacity="0.92" />
        <path className="pulse spark p18" d="M224.0 401.0 L414.0 496.0 L637.6 496.0 L757.6 436.0 L988.0 436.0 L1248.0 306.0" strokeDasharray="10 420" opacity="0.69" />
        <path className="pulse tail p20" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="150 370" opacity="0.50" />
        <path className="pulse mid p21" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="70 450" opacity="0.85" />
        <path className="pulse head p22" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="26 494" opacity="1.00" />
        <path className="pulse spark p24" d="M90.0 465.0 L170.0 505.0 L640.0 505.0 L760.0 445.0 L1090.0 445.0 L1210.0 385.0" strokeDasharray="10 510" opacity="0.75" />
        <path className="pulse tail p26" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="150 450" opacity="0.39" />
        <path className="pulse mid p27" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="70 530" opacity="0.66" />
        <path className="pulse head p28" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="26 574" opacity="0.78" />
        <path className="pulse spark p30" d="M234.0 604.0 L414.0 514.0 L642.4 514.0 L762.4 454.0 L1038.0 454.0 L1178.0 524.0" strokeDasharray="10 590" opacity="0.58" />
        <path className="pulse tail p32" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="150 300" opacity="0.47" />
        <path className="pulse mid p33" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="70 380" opacity="0.81" />
        <path className="pulse head p34" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="26 424" opacity="0.95" />
        <path className="pulse spark p36" d="M168.0 653.0 L428.0 523.0 L644.7 523.0 L764.7 463.0 L1024.0 463.0 L1344.0 623.0" strokeDasharray="10 440" opacity="0.71" />
        <path className="pulse tail p38" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="150 390" opacity="0.42" />
        <path className="pulse mid p39" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="70 470" opacity="0.72" />
        <path className="pulse head p40" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="26 514" opacity="0.85" />
        <path className="pulse spark p42" d="M302.0 602.0 L442.0 532.0 L647.1 532.0 L767.1 472.0 L1010.0 472.0 L1250.0 592.0" strokeDasharray="10 530" opacity="0.64" />
        <path className="pulse mid p43" d="M30.0 560.0 L130.0 610.0 L190.0 580.0" strokeDasharray="40 320" opacity="0.50" />
        <path className="pulse mid p44" d="M40.0 300.0 L120.0 340.0 L60.0 370.0" strokeDasharray="40 360" opacity="0.50" />
        <path className="pulse mid p45" d="M300.0 560.0 L360.0 590.0 L300.0 620.0" strokeDasharray="40 400" opacity="0.50" />
        <path className="pulse mid p46" d="M1100.0 300.0 L1160.0 270.0 L1250.0 315.0" strokeDasharray="40 320" opacity="0.50" />
        <path className="pulse mid p47" d="M1280.0 470.0 L1360.0 430.0 L1420.0 460.0" strokeDasharray="40 360" opacity="0.50" />
        <path className="pulse mid p48" d="M1110.0 500.0 L1170.0 530.0 L1240.0 495.0" strokeDasharray="40 400" opacity="0.50" />
        <path className="pulse mid p49" d="M1310.0 560.0 L1380.0 525.0 L1440.0 555.0" strokeDasharray="40 320" opacity="0.50" />
      </g>

      <polygon className="pad" points="150.0,331.0 74.0,293.0 150.0,255.0 226.0,293.0" />
      <polygon fill="url(#faceL)" points="92.0,293.0 150.0,322.0 150.0,226.0 92.0,197.0" />
      <polygon fill="url(#faceR)" points="150.0,322.0 208.0,293.0 208.0,197.0 150.0,226.0" />
      <polygon fill="url(#faceT)" points="92.0,197.0 150.0,226.0 208.0,197.0 150.0,168.0" />
      <path className="edge" d="M92.0 197.0 L150.0 226.0 L208.0 197.0 M150.0 322.0 L150.0 226.0" />
      <path className="edgeLit" d="M92.0 197.0 L150.0 226.0 L208.0 197.0 M150.0 322.0 L150.0 226.0" />
      <path className="band" d="M92.0 245.0 L150.0 274.0 L208.0 245.0" />

      <polygon className="pad" points="226.0,361.0 168.0,332.0 226.0,303.0 284.0,332.0" />
      <polygon fill="url(#faceL)" points="186.0,332.0 226.0,352.0 226.0,298.0 186.0,278.0" />
      <polygon fill="url(#faceR)" points="226.0,352.0 266.0,332.0 266.0,278.0 226.0,298.0" />
      <polygon fill="url(#faceT)" points="186.0,278.0 226.0,298.0 266.0,278.0 226.0,258.0" />
      <polygon fill="#0a0d18" stroke="rgba(148,163,184,.16)" strokeWidth="1" points="205.2,278.0 226.0,288.4 246.8,278.0 226.0,267.6" />
      <path className="edge" d="M186.0 278.0 L226.0 298.0 L266.0 278.0 M226.0 352.0 L226.0 298.0" />

      <polygon className="pad" points="338.0,381.0 294.0,359.0 338.0,337.0 382.0,359.0" />
      <polygon fill="url(#faceL)" points="312.0,359.0 338.0,372.0 338.0,352.0 312.0,339.0" />
      <polygon fill="url(#faceR)" points="338.0,372.0 364.0,359.0 364.0,339.0 338.0,352.0" />
      <polygon fill="url(#faceT)" points="312.0,339.0 338.0,352.0 364.0,339.0 338.0,326.0" />
      <path className="edge" d="M312.0 339.0 L338.0 352.0 L364.0 339.0 M338.0 372.0 L338.0 352.0" />

      <polygon className="pad" points="62.0,401.0 -10.0,365.0 74.0,323.0 146.0,359.0" />
      <polygon fill="url(#faceL)" points="8.0,365.0 62.0,392.0 62.0,314.0 8.0,287.0" />
      <polygon fill="url(#faceR)" points="62.0,392.0 128.0,359.0 128.0,281.0 62.0,314.0" />
      <polygon fill="url(#faceT)" points="8.0,287.0 62.0,314.0 128.0,281.0 74.0,254.0" />
      <path className="edge" d="M8.0 287.0 L62.0 314.0 L128.0 281.0 M62.0 392.0 L62.0 314.0" />

      <polygon className="pad" points="246.0,413.0 192.0,386.0 246.0,359.0 300.0,386.0" />
      <polygon fill="url(#faceL)" points="210.0,386.0 246.0,404.0 246.0,374.0 210.0,356.0" />
      <polygon fill="url(#faceR)" points="246.0,404.0 282.0,386.0 282.0,356.0 246.0,374.0" />
      <polygon fill="url(#faceT)" points="210.0,356.0 246.0,374.0 282.0,356.0 246.0,338.0" />
      <path className="edge" d="M210.0 356.0 L246.0 374.0 L282.0 356.0 M246.0 404.0 L246.0 374.0" />

      <polygon className="pad" points="104.0,483.0 22.0,442.0 90.0,408.0 172.0,449.0" />
      <polygon fill="url(#faceL)" points="40.0,442.0 104.0,474.0 104.0,346.0 40.0,314.0" />
      <polygon fill="url(#faceR)" points="104.0,474.0 154.0,449.0 154.0,321.0 104.0,346.0" />
      <polygon fill="url(#faceT)" points="40.0,314.0 104.0,346.0 154.0,321.0 90.0,289.0" />
      <path className="edge" d="M40.0 314.0 L104.0 346.0 L154.0 321.0 M104.0 474.0 L104.0 346.0" />
      <path className="edgeLit" d="M40.0 314.0 L104.0 346.0 L154.0 321.0 M104.0 474.0 L104.0 346.0" />
      <path className="band" d="M40.0 399.3 L104.0 431.3 L154.0 406.3" />
      <path className="band" d="M40.0 356.7 L104.0 388.7 L154.0 363.7" />

      <polygon className="pad" points="60.0,619.0 -18.0,580.0 60.0,541.0 138.0,580.0" />
      <polygon fill="url(#faceL)" points="0.0,580.0 60.0,610.0 60.0,550.0 0.0,520.0" />
      <polygon fill="url(#faceR)" points="60.0,610.0 120.0,580.0 120.0,520.0 60.0,550.0" />
      <polygon fill="url(#faceT)" points="0.0,520.0 60.0,550.0 120.0,520.0 60.0,490.0" />
      <polygon fill="#0a0d18" stroke="rgba(148,163,184,.16)" strokeWidth="1" points="28.8,520.0 60.0,535.6 91.2,520.0 60.0,504.4" />
      <path className="edge" d="M0.0 520.0 L60.0 550.0 L120.0 520.0 M60.0 610.0 L60.0 550.0" />

      <polygon className="pad" points="326.0,621.0 274.0,595.0 326.0,569.0 378.0,595.0" />
      <polygon fill="url(#faceL)" points="292.0,595.0 326.0,612.0 326.0,586.0 292.0,569.0" />
      <polygon fill="url(#faceR)" points="326.0,612.0 360.0,595.0 360.0,569.0 326.0,586.0" />
      <polygon fill="url(#faceT)" points="292.0,569.0 326.0,586.0 360.0,569.0 326.0,552.0" />
      <polygon fill="#0a0d18" stroke="rgba(148,163,184,.16)" strokeWidth="1" points="308.3,569.0 326.0,577.8 343.7,569.0 326.0,560.2" />
      <path className="edge" d="M292.0 569.0 L326.0 586.0 L360.0 569.0 M326.0 612.0 L326.0 586.0" />

      <polygon className="pad" points="252.0,627.0 188.0,595.0 252.0,563.0 316.0,595.0" />
      <polygon fill="url(#faceL)" points="206.0,595.0 252.0,618.0 252.0,552.0 206.0,529.0" />
      <polygon fill="url(#faceR)" points="252.0,618.0 298.0,595.0 298.0,529.0 252.0,552.0" />
      <polygon fill="url(#faceT)" points="206.0,529.0 252.0,552.0 298.0,529.0 252.0,506.0" />
      <path className="edge" d="M206.0 529.0 L252.0 552.0 L298.0 529.0 M252.0 618.0 L252.0 552.0" />
      <path className="edgeLit" d="M206.0 529.0 L252.0 552.0 L298.0 529.0 M252.0 618.0 L252.0 552.0" />
      <path className="band" d="M206.0 562.0 L252.0 585.0 L298.0 562.0" />

      <polygon className="pad" points="186.0,677.0 110.0,639.0 186.0,601.0 262.0,639.0" />
      <polygon fill="url(#faceL)" points="128.0,639.0 186.0,668.0 186.0,564.0 128.0,535.0" />
      <polygon fill="url(#faceR)" points="186.0,668.0 244.0,639.0 244.0,535.0 186.0,564.0" />
      <polygon fill="url(#faceT)" points="128.0,535.0 186.0,564.0 244.0,535.0 186.0,506.0" />
      <path className="edge" d="M128.0 535.0 L186.0 564.0 L244.0 535.0 M186.0 668.0 L186.0 564.0" />

      <polygon className="pad" points="1206.0,313.0 1132.0,276.0 1206.0,239.0 1280.0,276.0" />
      <polygon fill="url(#faceL)" points="1150.0,276.0 1206.0,304.0 1206.0,68.0 1150.0,40.0" />
      <polygon fill="url(#faceR)" points="1206.0,304.0 1262.0,276.0 1262.0,40.0 1206.0,68.0" />
      <polygon fill="url(#faceT)" points="1150.0,40.0 1206.0,68.0 1262.0,40.0 1206.0,12.0" />
      <path className="edge" d="M1150.0 40.0 L1206.0 68.0 L1262.0 40.0 M1206.0 304.0 L1206.0 68.0" />
      <path className="edgeLit" d="M1150.0 40.0 L1206.0 68.0 L1262.0 40.0 M1206.0 304.0 L1206.0 68.0" />
      <path className="band" d="M1150.0 236.7 L1206.0 264.7 L1262.0 236.7" />
      <path className="band" d="M1150.0 197.3 L1206.0 225.3 L1262.0 197.3" />
      <path className="band" d="M1150.0 158.0 L1206.0 186.0 L1262.0 158.0" />
      <path className="band" d="M1150.0 118.7 L1206.0 146.7 L1262.0 118.7" />
      <path className="band" d="M1150.0 79.3 L1206.0 107.3 L1262.0 79.3" />

      <polygon className="pad" points="1316.0,331.0 1228.0,287.0 1316.0,243.0 1404.0,287.0" />
      <polygon fill="url(#faceL)" points="1246.0,287.0 1316.0,322.0 1316.0,4.0 1246.0,-31.0" />
      <polygon fill="url(#faceR)" points="1316.0,322.0 1386.0,287.0 1386.0,-31.0 1316.0,4.0" />
      <polygon fill="url(#faceT)" points="1246.0,-31.0 1316.0,4.0 1386.0,-31.0 1316.0,-66.0" />
      <path className="edge" d="M1246.0 -31.0 L1316.0 4.0 L1386.0 -31.0 M1316.0 322.0 L1316.0 4.0" />
      <path className="edgeLit" d="M1246.0 -31.0 L1316.0 4.0 L1386.0 -31.0 M1316.0 322.0 L1316.0 4.0" />
      <path className="band" d="M1246.0 251.7 L1316.0 286.7 L1386.0 251.7" />
      <path className="band" d="M1246.0 216.3 L1316.0 251.3 L1386.0 216.3" />
      <path className="band" d="M1246.0 181.0 L1316.0 216.0 L1386.0 181.0" />
      <path className="band" d="M1246.0 145.7 L1316.0 180.7 L1386.0 145.7" />
      <path className="band" d="M1246.0 110.3 L1316.0 145.3 L1386.0 110.3" />
      <path className="band" d="M1246.0 75.0 L1316.0 110.0 L1386.0 75.0" />
      <path className="band" d="M1246.0 39.7 L1316.0 74.7 L1386.0 39.7" />
      <path className="band" d="M1246.0 4.3 L1316.0 39.3 L1386.0 4.3" />

      <polygon className="pad" points="1136.0,365.0 1076.0,335.0 1136.0,305.0 1196.0,335.0" />
      <polygon fill="url(#faceL)" points="1094.0,335.0 1136.0,356.0 1136.0,244.0 1094.0,223.0" />
      <polygon fill="url(#faceR)" points="1136.0,356.0 1178.0,335.0 1178.0,223.0 1136.0,244.0" />
      <polygon fill="url(#faceT)" points="1094.0,223.0 1136.0,244.0 1178.0,223.0 1136.0,202.0" />
      <path className="edge" d="M1094.0 223.0 L1136.0 244.0 L1178.0 223.0 M1136.0 356.0 L1136.0 244.0" />

      <polygon className="pad" points="1244.0,403.0 1176.0,369.0 1244.0,335.0 1312.0,369.0" />
      <polygon fill="url(#faceL)" points="1194.0,369.0 1244.0,394.0 1244.0,226.0 1194.0,201.0" />
      <polygon fill="url(#faceR)" points="1244.0,394.0 1294.0,369.0 1294.0,201.0 1244.0,226.0" />
      <polygon fill="url(#faceT)" points="1194.0,201.0 1244.0,226.0 1294.0,201.0 1244.0,176.0" />
      <path className="edge" d="M1194.0 201.0 L1244.0 226.0 L1294.0 201.0 M1244.0 394.0 L1244.0 226.0" />

      <polygon className="pad" points="1410.0,413.0 1332.0,374.0 1410.0,335.0 1488.0,374.0" />
      <polygon fill="url(#faceL)" points="1350.0,374.0 1410.0,404.0 1410.0,154.0 1350.0,124.0" />
      <polygon fill="url(#faceR)" points="1410.0,404.0 1470.0,374.0 1470.0,124.0 1410.0,154.0" />
      <polygon fill="url(#faceT)" points="1350.0,124.0 1410.0,154.0 1470.0,124.0 1410.0,94.0" />
      <path className="edge" d="M1350.0 124.0 L1410.0 154.0 L1470.0 124.0 M1410.0 404.0 L1410.0 154.0" />
      <path className="edgeLit" d="M1350.0 124.0 L1410.0 154.0 L1470.0 124.0 M1410.0 404.0 L1410.0 154.0" />
      <path className="band" d="M1350.0 338.3 L1410.0 368.3 L1470.0 338.3" />
      <path className="band" d="M1350.0 302.6 L1410.0 332.6 L1470.0 302.6" />
      <path className="band" d="M1350.0 266.9 L1410.0 296.9 L1470.0 266.9" />
      <path className="band" d="M1350.0 231.1 L1410.0 261.1 L1470.0 231.1" />
      <path className="band" d="M1350.0 195.4 L1410.0 225.4 L1470.0 195.4" />
      <path className="band" d="M1350.0 159.7 L1410.0 189.7 L1470.0 159.7" />

      <polygon className="pad" points="1350.0,479.0 1284.0,446.0 1350.0,413.0 1416.0,446.0" />
      <polygon fill="url(#faceL)" points="1302.0,446.0 1350.0,470.0 1350.0,338.0 1302.0,314.0" />
      <polygon fill="url(#faceR)" points="1350.0,470.0 1398.0,446.0 1398.0,314.0 1350.0,338.0" />
      <polygon fill="url(#faceT)" points="1302.0,314.0 1350.0,338.0 1398.0,314.0 1350.0,290.0" />
      <polygon fill="#0a0d18" stroke="rgba(148,163,184,.16)" strokeWidth="1" points="1325.0,314.0 1350.0,326.5 1375.0,314.0 1350.0,301.5" />
      <path className="edge" d="M1302.0 314.0 L1350.0 338.0 L1398.0 314.0 M1350.0 470.0 L1350.0 338.0" />

      <polygon className="pad" points="1100.0,529.0 1052.0,505.0 1100.0,481.0 1148.0,505.0" />
      <polygon fill="url(#faceL)" points="1070.0,505.0 1100.0,520.0 1100.0,496.0 1070.0,481.0" />
      <polygon fill="url(#faceR)" points="1100.0,520.0 1130.0,505.0 1130.0,481.0 1100.0,496.0" />
      <polygon fill="url(#faceT)" points="1070.0,481.0 1100.0,496.0 1130.0,481.0 1100.0,466.0" />
      <path className="edge" d="M1070.0 481.0 L1100.0 496.0 L1130.0 481.0 M1100.0 520.0 L1100.0 496.0" />

      <polygon className="pad" points="1204.0,541.0 1142.0,510.0 1204.0,479.0 1266.0,510.0" />
      <polygon fill="url(#faceL)" points="1160.0,510.0 1204.0,532.0 1204.0,424.0 1160.0,402.0" />
      <polygon fill="url(#faceR)" points="1204.0,532.0 1248.0,510.0 1248.0,402.0 1204.0,424.0" />
      <polygon fill="url(#faceT)" points="1160.0,402.0 1204.0,424.0 1248.0,402.0 1204.0,380.0" />
      <path className="edge" d="M1160.0 402.0 L1204.0 424.0 L1248.0 402.0 M1204.0 532.0 L1204.0 424.0" />
      <path className="edgeLit" d="M1160.0 402.0 L1204.0 424.0 L1248.0 402.0 M1204.0 532.0 L1204.0 424.0" />
      <path className="band" d="M1160.0 474.0 L1204.0 496.0 L1248.0 474.0" />
      <path className="band" d="M1160.0 438.0 L1204.0 460.0 L1248.0 438.0" />

      <polygon className="pad" points="1420.0,569.0 1362.0,540.0 1420.0,511.0 1478.0,540.0" />
      <polygon fill="url(#faceL)" points="1380.0,540.0 1420.0,560.0 1420.0,410.0 1380.0,390.0" />
      <polygon fill="url(#faceR)" points="1420.0,560.0 1460.0,540.0 1460.0,390.0 1420.0,410.0" />
      <polygon fill="url(#faceT)" points="1380.0,390.0 1420.0,410.0 1460.0,390.0 1420.0,370.0" />
      <path className="edge" d="M1380.0 390.0 L1420.0 410.0 L1460.0 390.0 M1420.0 560.0 L1420.0 410.0" />

      <polygon className="pad" points="1276.0,613.0 1214.0,582.0 1276.0,551.0 1338.0,582.0" />
      <polygon fill="url(#faceL)" points="1232.0,582.0 1276.0,604.0 1276.0,554.0 1232.0,532.0" />
      <polygon fill="url(#faceR)" points="1276.0,604.0 1320.0,582.0 1320.0,532.0 1276.0,554.0" />
      <polygon fill="url(#faceT)" points="1232.0,532.0 1276.0,554.0 1320.0,532.0 1276.0,510.0" />
      <polygon fill="#0a0d18" stroke="rgba(148,163,184,.16)" strokeWidth="1" points="1253.1,532.0 1276.0,543.4 1298.9,532.0 1276.0,520.6" />
      <path className="edge" d="M1232.0 532.0 L1276.0 554.0 L1320.0 532.0 M1276.0 604.0 L1276.0 554.0" />

      <polygon className="pad" points="1384.0,649.0 1306.0,610.0 1384.0,571.0 1462.0,610.0" />
      <polygon fill="url(#faceL)" points="1324.0,610.0 1384.0,640.0 1384.0,556.0 1324.0,526.0" />
      <polygon fill="url(#faceR)" points="1384.0,640.0 1444.0,610.0 1444.0,526.0 1384.0,556.0" />
      <polygon fill="url(#faceT)" points="1324.0,526.0 1384.0,556.0 1444.0,526.0 1384.0,496.0" />
      <path className="edge" d="M1324.0 526.0 L1384.0 556.0 L1444.0 526.0 M1384.0 640.0 L1384.0 556.0" />
    </svg>
  );
}
