import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TimeBox = ({ value, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
    <div style={{
      background: 'rgba(255,255,255,0.08)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(201,168,76,0.3)',
      borderRadius: '16px',
      width: '75px',
      height: '80px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Shine effect */}
      <div style={{
        position: 'absolute',
        top: 0, left: '-50%',
        width: '50%', height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
      }} />
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: '2rem',
        fontWeight: '600',
        color: 'var(--color-gold-light)',
        lineHeight: 1,
      }}>
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span style={{
      fontFamily: 'var(--font-serif)',
      fontSize: '0.5rem',
      letterSpacing: '3px',
      textTransform: 'uppercase',
      color: 'rgba(245,230,200,0.55)',
    }}>
      {label}
    </span>
  </div>
);

const Countdown = () => {
  const targetDate = new Date("2026-10-10T12:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      if (diff <= 0) { clearInterval(interval); return; }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section id="countdown" style={{
      minHeight: '80vh',
      justifyContent: 'center',
      padding: '0',
      position: 'relative',
    }}>
      {/* Background */}
      <div className="parallax-bg" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url("https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A36-scaled-1-683x1024.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        filter: 'brightness(0.35) saturate(0.7)',
      }} />
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(24,18,14,0.6) 0%, rgba(24,18,14,0.3) 50%, rgba(24,18,14,0.6) 100%)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{
          position: 'relative', zIndex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: '0', padding: '5rem 1.5rem', width: '100%', textAlign: 'center',
        }}
      >
        {/* Tag */}
        <p style={{
          fontFamily: 'var(--font-serif)',
          fontSize: '0.6rem',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          color: 'rgba(201,168,76,0.7)',
          marginBottom: '1rem',
        }}>
          ✦ &nbsp; Save the Date &nbsp; ✦
        </p>

        {/* Script names */}
        <h2 className="script gold-text" style={{
          fontSize: 'clamp(3.5rem, 12vw, 5.5rem)',
          lineHeight: '1.4',
          marginBottom: '0.5rem',
          filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.4))',
          overflow: 'visible',
          display: 'block',
        }}>
          Rangga &amp; Cinta
        </h2>

        {/* Wedding date text */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '14px',
          margin: '1.2rem 0 2.5rem',
          justifyContent: 'center',
        }}>
          <div style={{ height: '1px', width: '40px', background: 'rgba(201,168,76,0.5)' }} />
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.1rem',
            color: 'rgba(245,230,200,0.85)',
            letterSpacing: '3px',
            fontStyle: 'italic',
          }}>
            Sabtu, 10 Oktober 2026
          </p>
          <div style={{ height: '1px', width: '40px', background: 'rgba(201,168,76,0.5)' }} />
        </div>

        {/* Countdown boxes */}
        <div style={{ display: 'flex', gap: 'clamp(10px, 3vw, 20px)', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2.5rem' }}>
          <TimeBox value={timeLeft.days} label="Hari" />
          <div style={{ color: 'rgba(201,168,76,0.4)', fontSize: '2rem', fontFamily: 'var(--font-heading)', alignSelf: 'flex-start', marginTop: '18px', lineHeight: 1 }}>:</div>
          <TimeBox value={timeLeft.hours} label="Jam" />
          <div style={{ color: 'rgba(201,168,76,0.4)', fontSize: '2rem', fontFamily: 'var(--font-heading)', alignSelf: 'flex-start', marginTop: '18px', lineHeight: 1 }}>:</div>
          <TimeBox value={timeLeft.minutes} label="Menit" />
          <div style={{ color: 'rgba(201,168,76,0.4)', fontSize: '2rem', fontFamily: 'var(--font-heading)', alignSelf: 'flex-start', marginTop: '18px', lineHeight: 1 }}>:</div>
          <TimeBox value={timeLeft.seconds} label="Detik" />
        </div>

        {/* Kalimat */}
        <p style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '0.95rem',
          color: 'rgba(245,230,200,0.5)',
          fontStyle: 'italic',
          letterSpacing: '1px',
        }}>
          Menuju hari yang paling bahagia
        </p>
      </motion.div>
    </section>
  );
};

export default Countdown;
