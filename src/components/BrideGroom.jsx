import React from 'react';
import { motion } from 'framer-motion';
import { KawungPattern, FloralDivider, FloralCorner, ParangBorder } from './Ornaments';

const PersonCard = ({ photo, scriptName, fullName, role, parents, igUrl, delay }) => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay } }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}
    >
      {/* Role badge */}
      <div style={{
        display: 'inline-block',
        padding: '4px 16px',
        background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
        borderRadius: '50px',
        fontFamily: 'var(--font-serif)',
        fontSize: '0.55rem',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: 'var(--color-gold-bright)',
        marginBottom: '1.5rem',
      }}>
        {role}
      </div>

      {/* Photo with elegant frame */}
      <div style={{ position: 'relative', marginBottom: '1.8rem' }}>
        {/* Outer glow ring */}
        <div style={{
          position: 'absolute',
          inset: '-8px',
          borderRadius: '50%',
          background: 'conic-gradient(from 0deg, transparent 0%, rgba(201,168,76,0.4) 25%, transparent 50%, rgba(201,168,76,0.4) 75%, transparent 100%)',
          animation: 'spin-slow 8s linear infinite',
        }} />
        {/* Inner border */}
        <div style={{
          position: 'absolute',
          inset: '-3px',
          borderRadius: '50%',
          border: '1px solid rgba(201,168,76,0.3)',
        }} />
        {/* Photo */}
        <div className="bride-groom-photo" style={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          overflow: 'hidden',
          border: '4px solid white',
          boxShadow: '0 16px 50px rgba(74,55,40,0.2)',
          position: 'relative',
        }}>
          <img src={photo} alt={fullName} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />
        </div>
      </div>

      {/* Name */}
      <h3 className="script gold-text" style={{
        fontSize: 'clamp(3rem, 10vw, 4rem)',
        lineHeight: '1.4',
        marginBottom: '0',
        filter: 'drop-shadow(0 2px 8px rgba(201,168,76,0.25))',
        overflow: 'visible',
        display: 'block',
      }}>
        {scriptName}
      </h3>

      <h4 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '1.1rem',
        fontWeight: '500',
        color: 'var(--color-primary)',
        letterSpacing: '1px',
        marginBottom: '0.5rem',
      }}>
        {fullName}
      </h4>

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.85rem',
        color: 'var(--color-text-medium)',
        fontWeight: '300',
        lineHeight: '1.6',
        maxWidth: '250px',
        textAlign: 'center',
        marginBottom: '1.2rem',
      }}>
        {parents}
      </p>

      {/* Instagram link */}
      {igUrl && (
        <a href={igUrl} target="_blank" rel="noreferrer" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '7px 16px',
          background: 'linear-gradient(135deg, rgba(201,168,76,0.1), rgba(201,168,76,0.05))',
          border: '1px solid rgba(201,168,76,0.3)',
          borderRadius: '50px',
          color: 'var(--color-gold-dark)',
          textDecoration: 'none',
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          letterSpacing: '1px',
          transition: 'all 0.3s',
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
          Instagram
        </a>
      )}
    </motion.div>
  );
};

const BrideGroom = () => {
  return (
    <section id="profil" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-ivory) 0%, var(--color-bg-cream) 100%)',
    }}>
      {/* Parang border top */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.18)" />
      </div>

      {/* Kawung batik watermark */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden' }}>
        <KawungPattern size={600} opacity={0.035} />
      </div>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(201,168,76,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(201,168,76,0.04) 0%, transparent 50%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 'var(--max-width)', width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.5rem' }}>
            The Wedding of
          </p>
          <h2 className="script gold-text" style={{ fontSize: 'clamp(3rem, 10vw, 4.5rem)', lineHeight: '1.4', overflow: 'visible', display: 'block' }}>
            Rangga &amp; Cinta
          </h2>
        </motion.div>

        {/* Bride */}
        <PersonCard
          photo="https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A33-scaled-1-683x1024.jpg"
          scriptName="Cinta"
          fullName="Cinta Dewi Permata, S.Pd"
          role="Mempelai Wanita"
          parents={"Putri dari\nBapak H. Ahmad Santoso & Ibu Hj. Siti Rahayu"}
          igUrl="https://instagram.com"
          delay={0}
        />

        {/* Floral Divider between Bride & Groom */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ margin: '2.5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', width: '100%' }}
        >
          <div style={{ height: '1px', width: '60px', background: 'linear-gradient(90deg, transparent, var(--color-gold))' }} />
          <span className="script gold-text" style={{ fontSize: '5rem', lineHeight: '1.5', overflow: 'visible', display: 'inline-block', padding: '0.1em 0.15em' }}>&amp;</span>
          <FloralDivider opacity={0.7} />
        </motion.div>

        {/* Groom */}
        <PersonCard
          photo="https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A31-scaled-1-668x1024.jpg"
          scriptName="Rangga"
          fullName="Rangga Pratama Putra, S.T"
          role="Mempelai Pria"
          parents={"Putra dari\nBapak H. Budi Santoso & Ibu Hj. Dewi Kurnia"}
          igUrl="https://instagram.com"
          delay={0.1}
        />
      </div>
    </section>
  );
};

export default BrideGroom;
