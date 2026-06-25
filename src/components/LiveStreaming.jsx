import React from 'react';
import { motion } from 'framer-motion';
import { FloralDivider, FloralCorner } from './Ornaments';

const LiveStreaming = () => {
  return (
    <section id="live" style={{
      padding: '0',
      position: 'relative',
      minHeight: '60vh',
      justifyContent: 'center',
    }}>
      {/* Dark background with photo overlay */}
      <div className="parallax-bg" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url("https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A36-scaled-1-683x1024.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        filter: 'brightness(0.25) saturate(0.6)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{
          position: 'relative', zIndex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          padding: '5rem 2rem', width: '100%', textAlign: 'center',
        }}
      >
        {/* Tag */}
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '1rem' }}>
          ✦ &nbsp; Live Stream &nbsp; ✦
        </p>

        {/* YouTube icon */}
        <div style={{
          width: '64px', height: '64px',
          borderRadius: '50%',
          background: 'rgba(255,0,0,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '1.5rem',
          boxShadow: '0 8px 30px rgba(255,0,0,0.3)',
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="white" viewBox="0 0 24 24">
            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        </div>

        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 5vw, 2.5rem)', color: 'var(--color-gold-light)', fontWeight: '400', marginBottom: '1rem' }}>
          Live Streaming
        </h2>

        <div style={{ marginBottom: '1.5rem' }}>
          <FloralDivider color="var(--color-gold)" opacity={0.45} />
        </div>

        {/* Info card */}
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '20px',
          padding: '1.5rem 2.5rem',
          marginBottom: '2rem',
          position: 'relative',
          maxWidth: '420px',
          width: '100%',
        }}>
          {/* Floral corners */}
          <div style={{ position: 'absolute', top: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={32} color="rgba(201,168,76,0.4)" />
          </div>
          <div style={{ position: 'absolute', top: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={32} color="rgba(201,168,76,0.4)" flip />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={32} color="rgba(201,168,76,0.4)" flipY />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={32} color="rgba(201,168,76,0.4)" flip flipY />
          </div>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'rgba(245,230,200,0.75)', lineHeight: '1.9', fontWeight: '300' }}>
            Untuk yang berhalangan hadir secara langsung, acara akan disiarkan secara live melalui YouTube.
          </p>
          <div style={{ height: '1px', background: 'rgba(201,168,76,0.2)', margin: '1rem 0' }} />
          <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: 'rgba(232,201,122,0.9)', fontStyle: 'italic' }}>
            Sabtu, 10 Oktober 2026
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.65rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(232,201,122,0.6)', marginTop: '0.3rem' }}>
            Pukul 12.00 WIB
          </p>
        </div>

        {/* YouTube button */}
        <motion.a
          href="https://youtube.com"
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 32px',
            background: 'rgba(255,0,0,0.85)',
            color: 'white',
            border: '1px solid rgba(255,100,100,0.4)',
            borderRadius: '50px',
            fontFamily: 'var(--font-serif)',
            fontSize: '0.65rem',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            textDecoration: 'none',
            boxShadow: '0 8px 28px rgba(255,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.3s',
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.518 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.87.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Tonton Live Stream
        </motion.a>
      </motion.div>
    </section>
  );
};

export default LiveStreaming;
