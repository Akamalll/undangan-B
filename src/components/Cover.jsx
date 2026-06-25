import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MandalaRing, FloralCorner } from './Ornaments';

const Cover = ({ onOpen, toName = "Nama Tamu" }) => {
  const canvasRef = useRef(null);

  // Particle animation on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.4 + 0.1,
      opacity: Math.random() * 0.5 + 0.1,
      twinkle: Math.random() * Math.PI * 2,
    }));

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y -= p.speed;
        p.twinkle += 0.03;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        const op = p.opacity * (0.7 + 0.3 * Math.sin(p.twinkle));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${op})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section
      id="cover"
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        overflow: 'hidden',
        backgroundColor: '#18120E',
      }}
    >
      {/* Background Photo with dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url("https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A27-scaled-1-683x1024.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        filter: 'brightness(0.45) saturate(0.8)',
      }} />

      {/* Elegant radial glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 80% at 50% 100%, rgba(201,168,76,0.12) 0%, transparent 70%)',
        zIndex: 1,
      }} />

      {/* Particle canvas */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none' }} />

      {/* Ornate border frame */}
      <div style={{ position: 'absolute', inset: '18px', zIndex: 3, pointerEvents: 'none', border: '1px solid rgba(201,168,76,0.15)' }} />

      {/* Mandala ring watermark behind names */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 3, pointerEvents: 'none', animation: 'spin-slow 40s linear infinite' }}>
        <MandalaRing size={380} color="rgba(201,168,76,0.055)" strokeColor="rgba(201,168,76,0.1)" />
      </div>

      {/* Floral corner ornaments */}
      <div style={{ position: 'absolute', top: '14px', left: '14px', zIndex: 4, pointerEvents: 'none' }}>
        <FloralCorner size={75} color="rgba(201,168,76,0.55)" />
      </div>
      <div style={{ position: 'absolute', top: '14px', right: '14px', zIndex: 4, pointerEvents: 'none' }}>
        <FloralCorner size={75} color="rgba(201,168,76,0.55)" flip />
      </div>
      <div style={{ position: 'absolute', bottom: '14px', left: '14px', zIndex: 4, pointerEvents: 'none' }}>
        <FloralCorner size={75} color="rgba(201,168,76,0.55)" flipY />
      </div>
      <div style={{ position: 'absolute', bottom: '14px', right: '14px', zIndex: 4, pointerEvents: 'none' }}>
        <FloralCorner size={75} color="rgba(201,168,76,0.55)" flip flipY />
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0', padding: '2rem 1.5rem' }}>

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.6rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'rgba(232, 201, 122, 0.8)',
            marginBottom: '1.5rem',
          }}>
            ✦ &nbsp; Undangan Pernikahan &nbsp; ✦
          </p>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '0.5rem', overflow: 'visible' }}
        >
          <h1 className="script gold-text" style={{
            fontSize: 'clamp(4rem, 14vw, 7.5rem)',
            lineHeight: '1.4',
            filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.4))',
            marginBottom: '0',
            display: 'block',
            overflow: 'visible',
          }}>
            Rangga
          </h1>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.2rem',
            color: 'rgba(245, 230, 200, 0.7)',
            letterSpacing: '3px',
            margin: '0.2rem 0',
          }}>
            — &amp; —
          </p>
          <h1 className="script gold-text" style={{
            fontSize: 'clamp(4rem, 14vw, 7.5rem)',
            lineHeight: '1.4',
            filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.4))',
            display: 'block',
            overflow: 'visible',
          }}>
            Cinta
          </h1>
        </motion.div>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ margin: '2rem 0' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', justifyContent: 'center' }}>
            <div style={{ height: '1px', width: '50px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.6))' }} />
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.65rem',
              letterSpacing: '4px',
              color: 'rgba(232,201,122,0.75)',
              textTransform: 'uppercase',
            }}>
              10 · Oktober · 2026
            </p>
            <div style={{ height: '1px', width: '50px', background: 'linear-gradient(90deg, rgba(201,168,76,0.6), transparent)' }} />
          </div>
        </motion.div>

        {/* Guest Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          style={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(201,168,76,0.25)',
            borderRadius: '16px',
            padding: '1.4rem 2.5rem',
            marginBottom: '2rem',
            position: 'relative',
          }}
        >
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            letterSpacing: '2px',
            color: 'rgba(245,230,200,0.55)',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}>
            Kepada Yth.
          </p>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.3rem, 5vw, 1.8rem)',
            color: 'var(--color-gold-light)',
            fontWeight: '400',
            letterSpacing: '1px',
          }}>
            {toName}
          </h2>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
        >
          <motion.button
            onClick={onOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 36px',
              background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.08))',
              color: 'var(--color-gold-light)',
              border: '1px solid rgba(201,168,76,0.5)',
              borderRadius: '50px',
              fontFamily: 'var(--font-serif)',
              fontSize: '0.65rem',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 4px 24px rgba(201,168,76,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.4s',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            Buka Undangan
          </motion.button>
        </motion.div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          style={{
            marginTop: '1.5rem',
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            color: 'rgba(245,230,200,0.3)',
            fontStyle: 'italic',
          }}
        >
          * Mohon maaf bila ada kesalahan penulisan nama
        </motion.p>
      </div>
    </section>
  );
};

export default Cover;
