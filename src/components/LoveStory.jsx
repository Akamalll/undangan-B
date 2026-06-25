import React from 'react';
import { motion } from 'framer-motion';
import { FloralDivider, ParangBorder, FloralCorner, KawungPattern } from './Ornaments';

const stories = [
  {
    year: '2019',
    title: 'Awal Pertemuan',
    content: 'Pertemuan pertama kami terjadi dalam sebuah acara kampus yang tidak terduga. Tatapan pertama itu seolah menjadi awal dari sebuah perjalanan panjang yang indah. Kami mulai saling mengenal dan menemukan banyak kesamaan.',
  },
  {
    year: '2021',
    title: 'Menjalin Hubungan',
    content: 'Setelah dua tahun berteman baik, dengan penuh keberanian kami memutuskan untuk melangkah ke jenjang yang lebih serius. Hari itu menjadi hari yang paling berkesan — saat kami resmi menjalani hubungan yang lebih bermakna.',
  },
  {
    year: '2026',
    title: 'Menuju Pelaminan',
    content: 'Tujuh tahun penuh kenangan indah, tawa, air mata, dan doa. Kini saatnya kami melangkah bersama menuju babak baru kehidupan yang lebih suci dan berkah. Terima kasih telah menjadi bagian dari perjalanan cinta kami.',
  },
];

const LoveStory = () => {
  return (
    <section id="story" style={{
      padding: '6rem 1.5rem',
      background: `linear-gradient(180deg, var(--color-bg-dark) 0%, var(--color-bg-dark2) 100%)`,
      position: 'relative',
    }}>
      {/* Kawung pattern watermark */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', pointerEvents: 'none' }}>
        <KawungPattern size={600} opacity={0.06} />
      </div>

      {/* Radial gold glow center */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
            Our Journey
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: 'var(--color-gold-light)', fontWeight: '400', marginBottom: '1rem' }}>
            Kisah Cinta
          </h2>
          <FloralDivider color="var(--color-gold)" opacity={0.5} />

          {/* Photo strip */}
          <div className="love-story-photo-strip" style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            {[
              "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A47-scaled-1-150x150.jpg",
              "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A48-scaled-1-150x150.jpg",
              "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A37-scaled-1-150x150.jpg",
              "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A38-scaled-1-150x150.jpg",
              "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A49-scaled-1-150x150.jpg",
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  width: '62px', height: '62px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2.5px solid rgba(201,168,76,0.4)',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                  flexShrink: 0,
                }}
              >
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div className="love-story-vertical-line" style={{
            position: 'absolute',
            left: '50%',
            top: 0, bottom: 0,
            width: '1px',
            background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.4) 10%, rgba(201,168,76,0.4) 90%, transparent)',
            transform: 'translateX(-50%)',
          }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {stories.map((story, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  className="love-story-timeline-item"
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    display: 'flex',
                    flexDirection: isLeft ? 'row' : 'row-reverse',
                    alignItems: 'flex-start',
                    gap: '0',
                    width: '100%',
                  }}
                >
                  {/* Content card */}
                  <div className="love-story-content-card" style={{
                    flex: 1,
                    background: 'rgba(255,255,255,0.05)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    borderRadius: isLeft ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                    padding: '1.5rem',
                    position: 'relative',
                  }}>
                    {/* Floral corner */}
                    <div style={{ position: 'absolute', top: '-2px', left: isLeft ? '-2px' : 'auto', right: isLeft ? 'auto' : '-2px', pointerEvents: 'none' }}>
                      <FloralCorner size={30} color="rgba(201,168,76,0.4)" flip={!isLeft} />
                    </div>

                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.55rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '0.4rem' }}>
                      {story.year}
                    </p>
                    <h3 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      color: 'var(--color-gold-light)',
                      fontWeight: '500',
                      marginBottom: '0.7rem',
                    }}>
                      {story.icon} {story.title}
                    </h3>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      color: 'rgba(245,230,200,0.65)',
                      lineHeight: '1.8',
                      fontWeight: '300',
                    }}>
                      {story.content}
                    </p>
                  </div>

                  {/* Center dot */}
                  <div className="love-story-center-dot" style={{
                    width: '44px', flexShrink: 0,
                    display: 'flex', justifyContent: 'center', paddingTop: '1.5rem',
                    position: 'relative',
                  }}>
                    <div style={{
                      width: '14px', height: '14px',
                      borderRadius: '50%',
                      background: 'var(--color-gold)',
                      border: '3px solid var(--color-bg-dark)',
                      boxShadow: '0 0 12px rgba(201,168,76,0.5)',
                      zIndex: 1,
                    }} />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="love-story-spacer" style={{ flex: 1 }} />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveStory;
