import React from 'react';
import { motion } from 'framer-motion';
import { FloralCorner, FloralDivider, ParangBorder, KawungPattern } from './Ornaments';

const EventCard = ({ icon, title, date, time, place, address, mapsUrl, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    style={{ width: '100%', maxWidth: '440px' }}
  >
    <div style={{
      background: 'rgba(255,255,255,0.75)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(201,168,76,0.2)',
      borderRadius: '24px',
      padding: '2.5rem 2rem',
      textAlign: 'center',
      boxShadow: '0 20px 60px rgba(74,55,40,0.08)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle top accent */}
      <div style={{
        position: 'absolute',
        top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
      }} />

      {/* Gold top accent line */}
      <div style={{
        position: 'absolute',
        top: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
      }} />

      {/* Floral corners */}
      <div style={{ position: 'absolute', top: '-2px', left: '-2px', pointerEvents: 'none' }}>
        <FloralCorner size={38} color="rgba(201,168,76,0.5)" />
      </div>
      <div style={{ position: 'absolute', top: '-2px', right: '-2px', pointerEvents: 'none' }}>
        <FloralCorner size={38} color="rgba(201,168,76,0.5)" flip />
      </div>
      <div style={{ position: 'absolute', bottom: '-2px', left: '-2px', pointerEvents: 'none' }}>
        <FloralCorner size={38} color="rgba(201,168,76,0.5)" flipY />
      </div>
      <div style={{ position: 'absolute', bottom: '-2px', right: '-2px', pointerEvents: 'none' }}>
        <FloralCorner size={38} color="rgba(201,168,76,0.5)" flip flipY />
      </div>

      {/* Icon */}
      <div style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem',
        color: 'var(--color-gold-bright)',
        boxShadow: '0 8px 24px rgba(74,55,40,0.25)',
      }}>
        {icon}
      </div>

      {/* Title */}
      <p style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '0.6rem',
        letterSpacing: '4px',
        textTransform: 'uppercase',
        color: 'var(--color-gold-dark)',
        marginBottom: '0.5rem',
      }}>
        {title}
      </p>

      <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)', margin: '1rem 0' }} />

      {/* Date & Time */}
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '1.5rem',
        color: 'var(--color-primary)',
        fontWeight: '500',
        marginBottom: '0.3rem',
      }}>
        {date}
      </h3>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        color: 'var(--color-gold-dark)',
        fontWeight: '500',
        marginBottom: '1.5rem',
      }}>
        {time}
      </p>

      {/* Location */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.8rem',
        fontWeight: '600',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        color: 'var(--color-text-dark)',
        marginBottom: '0.4rem',
      }}>
        {place}
      </p>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.85rem',
        color: 'var(--color-text-medium)',
        marginBottom: '2rem',
        lineHeight: '1.6',
        fontWeight: '300',
      }}>
        {address}
      </p>

      {/* Button */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '11px 28px',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
          color: 'var(--color-gold-bright)',
          border: 'none',
          borderRadius: '50px',
          fontFamily: 'var(--font-serif)',
          fontSize: '0.6rem',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          textDecoration: 'none',
          transition: 'all 0.3s',
          boxShadow: '0 6px 20px rgba(74,55,40,0.2)',
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        Lihat Lokasi
      </a>
    </div>
  </motion.div>
);

const EventDetails = () => {
  return (
    <section id="event" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-cream) 0%, var(--color-bg-ivory) 100%)',
    }}>
      {/* Parang border top */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.15)" />
      </div>

      {/* Faint Kawung background */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden' }}>
        <KawungPattern size={500} opacity={0.025} />
      </div>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(201,168,76,0.06) 0%, transparent 100%)',
      }} />

      <div style={{ maxWidth: 'var(--max-width)', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '1rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.5rem' }}>
            Tanggal & Tempat
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: 'var(--color-primary)', fontWeight: '400' }}>
            Detail Acara
          </h2>

          {/* Decorative image */}
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            src="https://studio.goodchoice.id/wp-content/uploads/2025/10/asset-event-b24-1-1024x835.png"
            alt=""
            style={{ width: '100%', maxWidth: '300px', margin: '1.5rem auto', display: 'block', opacity: 0.8 }}
          />
        </motion.div>

        {/* Event Cards */}
        <div className="event-cards-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
          <EventCard
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
              </svg>
            }
            title="Akad Nikah"
            date="Sabtu, 10 Oktober 2026"
            time="12.00 WIB"
            place="Kediaman Mempelai Wanita"
            address="Jl. Kemerdekaan No. 1945, Jakarta Selatan"
            mapsUrl="https://maps.google.com"
            delay={0}
          />

          {/* Floral Divider between cards */}
          <div style={{ margin: '0.5rem auto' }}>
            <FloralDivider opacity={0.55} />
          </div>

          <EventCard
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            }
            title="Resepsi Pernikahan"
            date="Sabtu, 10 Oktober 2026"
            time="13.00 WIB — Selesai"
            place="Kediaman Mempelai Wanita"
            address="Jl. Kemerdekaan No. 1945, Jakarta Selatan"
            mapsUrl="https://maps.google.com"
            delay={0.1}
          />
        </div>

        {/* Decorative footer image */}
        <motion.img
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          src="https://studio.goodchoice.id/wp-content/uploads/2025/10/asset-event-b25-1-1024x384.png"
          alt=""
          style={{ width: '100%', maxWidth: '340px', margin: '2.5rem auto 0', display: 'block' }}
        />
      </div>
    </section>
  );
};

export default EventDetails;
