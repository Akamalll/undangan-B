import React from 'react';

// ============================================================
// REUSABLE SVG ORNAMENT COMPONENTS
// ============================================================

// Ornamen bunga lotus kecil (untuk divider)
export const LotusIcon = ({ size = 24, color = 'var(--color-gold)' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 8 C20 8 16 14 16 20 C16 24 18 26 20 28 C22 26 24 24 24 20 C24 14 20 8 20 8Z" fill={color} opacity="0.8"/>
    <path d="M8 20 C8 20 14 16 20 16 C24 16 26 18 28 20 C26 22 24 24 20 24 C14 24 8 20 8 20Z" fill={color} opacity="0.6"/>
    <path d="M10 10 C10 10 15 15 16 20 C16 23 15 25 14 27 C12 25 10 22 10 18 C10 14 10 10 10 10Z" fill={color} opacity="0.5"/>
    <path d="M30 10 C30 10 25 15 24 20 C24 23 25 25 26 27 C28 25 30 22 30 18 C30 14 30 10 30 10Z" fill={color} opacity="0.5"/>
    <circle cx="20" cy="20" r="3" fill={color}/>
  </svg>
);

// Ornamen sulur Jawa (untuk samping profil)
export const JavaneseSwirl = ({ width = 80, height = 120, color = 'rgba(201,168,76,0.35)', flip = false }) => (
  <svg width={width} height={height} viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{ transform: flip ? 'scaleX(-1)' : 'none' }}>
    <path d="M40 5 C40 5 55 15 58 30 C61 45 52 55 45 60 C55 65 65 75 62 90 C59 105 45 112 40 115"
      stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M40 5 C40 5 25 15 22 30 C19 45 28 55 35 60 C25 65 15 75 18 90 C21 105 35 112 40 115"
      stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Leaf accents */}
    <ellipse cx="58" cy="30" rx="8" ry="5" transform="rotate(30 58 30)" fill={color}/>
    <ellipse cx="22" cy="30" rx="8" ry="5" transform="rotate(-30 22 30)" fill={color}/>
    <ellipse cx="62" cy="88" rx="7" ry="4" transform="rotate(-20 62 88)" fill={color}/>
    <ellipse cx="18" cy="88" rx="7" ry="4" transform="rotate(20 18 88)" fill={color}/>
    <ellipse cx="52" cy="58" rx="5" ry="3" transform="rotate(10 52 58)" fill={color}/>
    <ellipse cx="28" cy="58" rx="5" ry="3" transform="rotate(-10 28 58)" fill={color}/>
    {/* Small flowers */}
    <circle cx="40" cy="5" r="3" fill={color}/>
    <circle cx="40" cy="115" r="3" fill={color}/>
    <circle cx="40" cy="60" r="4" fill={color}/>
  </svg>
);

// Ornamen sudut bunga (untuk pojok kartu)
export const FloralCorner = ({ size = 60, color = 'rgba(201,168,76,0.4)', flip = false, flipY = false }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg"
    style={{
      transform: `${flip ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`,
      display: 'block',
    }}>
    {/* Main stem */}
    <path d="M5 5 Q15 15 30 30" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M5 5 Q20 8 30 20" stroke={color} strokeWidth="0.8" strokeLinecap="round" opacity="0.6"/>
    <path d="M5 5 Q8 20 20 30" stroke={color} strokeWidth="0.8" strokeLinecap="round" opacity="0.6"/>
    {/* Leaves */}
    <ellipse cx="20" cy="12" rx="7" ry="4" transform="rotate(-20 20 12)" fill={color}/>
    <ellipse cx="12" cy="20" rx="7" ry="4" transform="rotate(-70 12 20)" fill={color}/>
    <ellipse cx="30" cy="22" rx="5" ry="3" transform="rotate(10 30 22)" fill={color} opacity="0.7"/>
    <ellipse cx="22" cy="30" rx="5" ry="3" transform="rotate(-60 22 30)" fill={color} opacity="0.7"/>
    {/* Small dots */}
    <circle cx="35" cy="35" r="2" fill={color}/>
    <circle cx="40" cy="38" r="1.5" fill={color} opacity="0.6"/>
    <circle cx="38" cy="42" r="1" fill={color} opacity="0.4"/>
    {/* Corner flower */}
    <circle cx="5" cy="5" r="3" fill={color}/>
    <circle cx="5" cy="5" r="1.5" fill="rgba(255,255,255,0.4)"/>
  </svg>
);

// Ornamen lingkaran mandala (untuk background cover)
export const MandalaRing = ({ size = 300, color = 'rgba(201,168,76,0.07)', strokeColor = 'rgba(201,168,76,0.12)' }) => (
  <svg width={size} height={size} viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer rings */}
    <circle cx="150" cy="150" r="145" stroke={strokeColor} strokeWidth="0.5"/>
    <circle cx="150" cy="150" r="130" stroke={strokeColor} strokeWidth="0.5" strokeDasharray="4 4"/>
    <circle cx="150" cy="150" r="115" stroke={strokeColor} strokeWidth="0.5"/>
    {/* 8 petals */}
    {[0,45,90,135,180,225,270,315].map((angle, i) => (
      <ellipse key={i}
        cx="150" cy="95" rx="12" ry="30"
        fill={fill => color}
        style={{ fill: color }}
        transform={`rotate(${angle} 150 150)`}
        opacity="0.8"
      />
    ))}
    {/* Middle ring */}
    <circle cx="150" cy="150" r="60" stroke={strokeColor} strokeWidth="0.5"/>
    {/* 8 small petals inner */}
    {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((angle, i) => (
      <ellipse key={i}
        cx="150" cy="110" rx="7" ry="18"
        style={{ fill: color }}
        transform={`rotate(${angle} 150 150)`}
        opacity="0.6"
      />
    ))}
    {/* Center */}
    <circle cx="150" cy="150" r="20" stroke={strokeColor} strokeWidth="0.5"/>
    <circle cx="150" cy="150" r="8" style={{ fill: color }}/>
  </svg>
);

// Divider ornamen floral — lebih kaya dari garis biasa
export const FloralDivider = ({ color = 'var(--color-gold)', opacity = 0.6 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', maxWidth: '320px', margin: '0 auto', opacity }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, transparent, ${color})` }} />
    <svg width="70" height="20" viewBox="0 0 70 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* left leaf */}
      <ellipse cx="10" cy="10" rx="8" ry="4" transform="rotate(-20 10 10)" fill={color} opacity="0.5"/>
      {/* right leaf */}
      <ellipse cx="60" cy="10" rx="8" ry="4" transform="rotate(20 60 10)" fill={color} opacity="0.5"/>
      {/* center lotus */}
      <circle cx="35" cy="10" r="5" fill={color} opacity="0.9"/>
      <circle cx="35" cy="10" r="2.5" fill="white" opacity="0.3"/>
      {/* side dots */}
      <circle cx="22" cy="10" r="2" fill={color} opacity="0.7"/>
      <circle cx="48" cy="10" r="2" fill={color} opacity="0.7"/>
    </svg>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${color}, transparent)` }} />
  </div>
);

// Ornamen Batik Kawung (motif kotak berbunga)
export const KawungPattern = ({ size = 200, opacity = 0.04 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ opacity }}>
    <defs>
      <pattern id="kawung" x="0" y="0" width="25" height="25" patternUnits="userSpaceOnUse">
        <ellipse cx="12.5" cy="6.25" rx="5" ry="5.5" fill="rgba(201,168,76,1)"/>
        <ellipse cx="12.5" cy="18.75" rx="5" ry="5.5" fill="rgba(201,168,76,1)"/>
        <ellipse cx="6.25" cy="12.5" rx="5.5" ry="5" fill="rgba(201,168,76,1)"/>
        <ellipse cx="18.75" cy="12.5" rx="5.5" ry="5" fill="rgba(201,168,76,1)"/>
        <circle cx="12.5" cy="12.5" r="2.5" fill="rgba(201,168,76,0.5)"/>
      </pattern>
    </defs>
    <rect width="100" height="100" fill="url(#kawung)"/>
  </svg>
);

// Ornamen garis batik untuk border section
export const ParangBorder = ({ width = '100%', color = 'rgba(201,168,76,0.15)' }) => (
  <svg width={width} height="12" viewBox="0 0 200 12" preserveAspectRatio="xMidYMid repeat" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="parang" x="0" y="0" width="40" height="12" patternUnits="userSpaceOnUse">
        <path d="M0 6 Q10 0 20 6 Q30 12 40 6" stroke={color} strokeWidth="1.5" fill="none"/>
        <circle cx="0" cy="6" r="1.5" fill={color}/>
        <circle cx="20" cy="6" r="1.5" fill={color}/>
        <circle cx="40" cy="6" r="1.5" fill={color}/>
      </pattern>
    </defs>
    <rect width="200" height="12" fill="url(#parang)"/>
  </svg>
);

export default { LotusIcon, JavaneseSwirl, FloralCorner, MandalaRing, FloralDivider, KawungPattern, ParangBorder };
