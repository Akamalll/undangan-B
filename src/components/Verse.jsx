import React from 'react';
import { motion } from 'framer-motion';
import { KawungPattern, JavaneseSwirl, FloralDivider, FloralCorner, ParangBorder } from './Ornaments';

const Verse = () => {
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } }
  };

  return (
    <section id="ayatsuci" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-cream) 0%, var(--color-bg-ivory) 100%)',
      minHeight: '100vh',
      justifyContent: 'center',
    }}>
      {/* Parang wave border at top */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.2)" />
      </div>

      {/* Kawung batik watermark */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <KawungPattern size={500} opacity={0.045} />
      </div>

      {/* Faint arabesque watermark */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '28rem',
        color: 'rgba(201,168,76,0.03)',
        fontFamily: 'var(--font-script)',
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        lineHeight: 1,
        zIndex: 0,
      }}>❤</div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
        style={{ maxWidth: '680px', width: '100%', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}
      >
        {/* Bismillah badge */}
        <motion.div variants={fadeUp}>
          <div className="badge" style={{ marginBottom: '0.5rem' }}>
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.5rem, 5vw, 2.2rem)',
            color: 'var(--color-primary)',
            fontWeight: '400',
            lineHeight: '1.5',
          }}>
            Assalamu'alaikum<br />
            <span style={{ fontStyle: 'italic', color: 'var(--color-text-medium)', fontSize: '85%' }}>
              Warahmatullahi Wabarakatuh
            </span>
          </h2>

          {/* Floral divider replaces plain line */}
          <div style={{ margin: '1.5rem auto' }}>
            <FloralDivider />
          </div>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.95rem',
            lineHeight: '1.9',
            color: 'var(--color-text-medium)',
            maxWidth: '540px',
            margin: '0 auto',
            fontWeight: '300',
          }}>
            Dengan memohon Rahmat dan Ridho Allah Subhanahu wa Ta'ala, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri perayaan pernikahan kami.
          </p>
        </motion.div>

        {/* Photo with Javanese swirl ornaments on sides */}
        <motion.div
          variants={fadeUp}
          style={{
            position: 'relative',
            marginBottom: '3rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0',
          }}
        >
          {/* Left swirl */}
          <div className="verse-swirl-left" style={{ flexShrink: 0, opacity: 0.8 }}>
            <JavaneseSwirl width={55} height={110} color="rgba(201,168,76,0.45)" />
          </div>
          <div className="verse-photo-container" style={{
            width: '230px',
            height: '290px',
            borderRadius: '140px 140px 20px 20px',
            overflow: 'hidden',
            border: '3px solid white',
            boxShadow: '0 20px 60px rgba(74,55,40,0.2), 0 0 0 8px rgba(201,168,76,0.1)',
            position: 'relative',
          }}>
            <img
              src="https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A27-scaled-1-683x1024.jpg"
              alt="Wedding photo"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(180deg, transparent 60%, rgba(74,55,40,0.3))',
            }} />
          </div>
          {/* Gold ring accent */}
          <div style={{
            position: 'absolute',
            top: '-12px', right: '-12px',
            width: '60px', height: '60px',
            borderRadius: '50%',
            border: '1.5px solid rgba(201,168,76,0.5)',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-12px', left: '-12px',
            width: '40px', height: '40px',
            borderRadius: '50%',
            border: '1px solid rgba(201,168,76,0.35)',
          }} />

          {/* Right swirl */}
          <div className="verse-swirl-right" style={{ flexShrink: 0, opacity: 0.8 }}>
            <JavaneseSwirl width={55} height={110} color="rgba(201,168,76,0.45)" flip />
          </div>
        </motion.div>

        {/* Verse Quote with floral corner ornaments */}
        <motion.div
          variants={fadeUp}
          style={{
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '20px',
            padding: '2.5rem 2rem',
            textAlign: 'center',
            position: 'relative',
            width: '100%',
            boxShadow: '0 8px 40px rgba(74,55,40,0.06)',
          }}
        >
          {/* Floral corner ornaments on quote card */}
          <div style={{ position: 'absolute', top: '-4px', left: '-4px', pointerEvents: 'none' }}>
            <FloralCorner size={44} color="rgba(201,168,76,0.5)" />
          </div>
          <div style={{ position: 'absolute', top: '-4px', right: '-4px', pointerEvents: 'none' }}>
            <FloralCorner size={44} color="rgba(201,168,76,0.5)" flip />
          </div>
          <div style={{ position: 'absolute', bottom: '-4px', left: '-4px', pointerEvents: 'none' }}>
            <FloralCorner size={44} color="rgba(201,168,76,0.5)" flipY />
          </div>
          <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', pointerEvents: 'none' }}>
            <FloralCorner size={44} color="rgba(201,168,76,0.5)" flip flipY />
          </div>
          {/* Big quotation mark */}
          <span style={{
            position: 'absolute',
            top: '-18px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '4rem',
            color: 'var(--color-gold)',
            fontFamily: 'Georgia, serif',
            lineHeight: 1,
            opacity: 0.6,
          }}>"</span>

          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(0.95rem, 3vw, 1.1rem)',
            lineHeight: '2',
            color: 'var(--color-text-dark)',
            fontStyle: 'italic',
            marginBottom: '1.2rem',
          }}>
            Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
            <div style={{ height: '1px', width: '30px', background: 'var(--color-gold)', opacity: 0.4 }} />
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.65rem',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: 'var(--color-gold-dark)',
            }}>
              QS. Ar-Rum: 21
            </p>
            <div style={{ height: '1px', width: '30px', background: 'var(--color-gold)', opacity: 0.4 }} />
          </div>
        </motion.div>

      </motion.div>

      {/* Parang wave border at bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1, transform: 'scaleY(-1)' }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.2)" />
      </div>
    </section>
  );
};

export default Verse;
