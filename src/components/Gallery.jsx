import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralDivider, ParangBorder, FloralCorner } from './Ornaments';

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);

  const images = [
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A34-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A41-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A30-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A29-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A43-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A44-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A45-scaled-1.jpg",
    "https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A46-scaled-1.jpg",
  ];

  // Layout: 1 wide + 2 portrait | 2 portrait + 1 wide | repeat
  const gridLayout = [
    { colSpan: 2, rowSpan: 1 }, { colSpan: 1, rowSpan: 1 }, { colSpan: 1, rowSpan: 1 },
    { colSpan: 1, rowSpan: 1 }, { colSpan: 1, rowSpan: 1 }, { colSpan: 2, rowSpan: 1 },
    { colSpan: 1, rowSpan: 1 }, { colSpan: 1, rowSpan: 1 },
  ];

  return (
    <section id="gallery" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-ivory) 0%, var(--color-bg-cream) 100%)',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.15)" />
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.4rem' }}>
            Prewedding Photos
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: 'var(--color-primary)', fontWeight: '400', marginBottom: '1rem' }}>
            Galeri Foto
          </h2>
          <FloralDivider />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '1rem', fontWeight: '300' }}>
            Sepenggal momen berharga dari perjalanan cinta kami
          </p>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
        }}>
          {images.map((img, i) => {
            const layout = gridLayout[i] || { colSpan: 1, rowSpan: 1 };
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                onClick={() => setLightbox(img)}
                style={{
                  gridColumn: `span ${layout.colSpan}`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  aspectRatio: layout.colSpan === 2 ? '16/9' : '3/4',
                  cursor: 'pointer',
                  position: 'relative',
                  boxShadow: '0 8px 30px rgba(74,55,40,0.1)',
                  border: '2px solid rgba(255,255,255,0.8)',
                }}
              >
                <img
                  src={img}
                  alt={`Prewedding ${i + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.06)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
                {/* Hover overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, transparent 50%, rgba(74,55,40,0.45))',
                  opacity: 0, transition: 'opacity 0.3s',
                  display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '12px',
                }}
                  onMouseOver={e => e.currentTarget.style.opacity = '1'}
                  onMouseOut={e => e.currentTarget.style.opacity = '0'}
                >
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.55rem', letterSpacing: '2px', color: 'rgba(232,201,122,0.9)', textTransform: 'uppercase' }}>
                    Lihat Foto
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, zIndex: 9999,
              background: 'rgba(18,12,8,0.92)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: '2rem', cursor: 'zoom-out',
            }}
          >
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              src={lightbox}
              alt="Lightbox"
              style={{ maxWidth: '100%', maxHeight: '90vh', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
            />
            <button onClick={() => setLightbox(null)} style={{
              position: 'absolute', top: '20px', right: '20px',
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '50%', width: '40px', height: '40px',
              color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
