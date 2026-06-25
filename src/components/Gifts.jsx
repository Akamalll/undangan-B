import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralDivider, FloralCorner, ParangBorder } from './Ornaments';

const Gifts = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const bankAccounts = [
    { id: 0, bank: 'BANK MANDIRI', logo: '🏦', number: '1234-5678-9012', name: 'Cinta Dewi Permata' },
    { id: 1, bank: 'BANK BCA',     logo: '🏦', number: '2345-6789-0123', name: 'Rangga Pratama Putra' },
    { id: 2, bank: 'BANK BRI',     logo: '🏦', number: '3456-7890-1234', name: 'Cinta Dewi Permata' },
    { id: 3, bank: 'BANK BNI',     logo: '🏦', number: '4567-8901-2345', name: 'Rangga Pratama Putra' },
  ];

  const handleCopy = (id, number) => {
    const plain = number.replace(/-/g, '');
    navigator.clipboard.writeText(plain).catch(() => {
      const ta = document.createElement('textarea');
      ta.value = plain;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
    setCopiedId(id);
    setToastMsg(`✓ Nomor ${plain} berhasil disalin`);
    setTimeout(() => { setCopiedId(null); setToastMsg(''); }, 2500);
  };

  return (
    <section id="gifts" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-ivory) 0%, var(--color-bg-cream) 100%)',
      position: 'relative',
    }}>
      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="toast"
            style={{ position: 'fixed', top: '20px', left: '50%', zIndex: 9999 }}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.15)" />
      </div>

      <div style={{ maxWidth: '520px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.4rem' }}>
            Tanda Kasih
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: 'var(--color-primary)', fontWeight: '400', marginBottom: '1rem' }}>
            Wedding Gift
          </h2>
          <FloralDivider />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '1.2rem', lineHeight: '1.8', fontWeight: '300' }}>
            Doa dan kehadiran Anda adalah hadiah terindah. Namun jika Anda ingin memberikan tanda kasih, Anda dapat mengirimkan melalui cara berikut.
          </p>
        </motion.div>

        {/* Toggle button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsOpen(!isOpen)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '13px 32px',
              background: isOpen
                ? 'rgba(201,168,76,0.1)'
                : 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
              color: isOpen ? 'var(--color-gold-dark)' : 'var(--color-gold-bright)',
              border: '1px solid rgba(201,168,76,0.4)',
              borderRadius: '50px',
              fontFamily: 'var(--font-serif)',
              fontSize: '0.65rem',
              letterSpacing: '3px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.4s',
              boxShadow: isOpen ? 'none' : '0 8px 28px rgba(74,55,40,0.2)',
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 12 20 22 4 22 4 12"/>
              <rect x="2" y="7" width="20" height="5"/>
              <line x1="12" y1="22" x2="12" y2="7"/>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
            {isOpen ? 'Sembunyikan' : 'Lihat Detail Hadiah'}
            <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </motion.span>
          </motion.button>
        </motion.div>

        {/* Collapsible content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '0.5rem' }}>
                {/* Bank account cards */}
                <div className="gifts-bank-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {bankAccounts.map((acc) => (
                    <motion.div
                      key={acc.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: acc.id * 0.08 }}
                      style={{
                        background: 'rgba(255,255,255,0.8)',
                        backdropFilter: 'blur(12px)',
                        border: '1px solid rgba(201,168,76,0.2)',
                        borderRadius: '16px',
                        padding: '1.2rem',
                        position: 'relative',
                        boxShadow: '0 8px 24px rgba(74,55,40,0.06)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      {/* Gold top accent */}
                      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '40%', height: '2px', background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)' }} />

                      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.55rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold-dark)' }}>
                        {acc.bank}
                      </p>

                      <p style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: '600', color: 'var(--color-primary)', letterSpacing: '1px' }}>
                        {acc.number}
                      </p>

                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: 'var(--color-text-medium)', fontWeight: '300' }}>
                        a/n {acc.name}
                      </p>

                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleCopy(acc.id, acc.number)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          padding: '8px',
                          background: copiedId === acc.id
                            ? 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.1))'
                            : 'transparent',
                          border: `1px solid ${copiedId === acc.id ? 'rgba(201,168,76,0.6)' : 'rgba(201,168,76,0.25)'}`,
                          borderRadius: '8px',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                          color: copiedId === acc.id ? 'var(--color-gold-dark)' : 'var(--color-text-medium)',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.7rem',
                          marginTop: '4px',
                        }}
                      >
                        {copiedId === acc.id ? (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                            Tersalin!
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                            Salin Nomor
                          </>
                        )}
                      </motion.button>
                    </motion.div>
                  ))}
                </div>

                {/* Address card */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    background: 'rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    position: 'relative',
                    boxShadow: '0 8px 24px rgba(74,55,40,0.06)',
                  }}
                >
                  <div style={{
                    width: '48px', height: '48px', flexShrink: 0,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 16px rgba(74,55,40,0.2)',
                  }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-bright)" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.55rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.3rem' }}>
                      Kirim ke Alamat
                    </p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-primary)', fontWeight: '600', marginBottom: '0.2rem' }}>
                      Rangga & Cinta
                    </p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-text-medium)', fontWeight: '300', lineHeight: '1.5' }}>
                      Jl. Kemerdekaan No. 1945, Jakarta Selatan 12345
                    </p>
                  </div>
                </motion.div>

                {/* Note */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{
                    padding: '1rem 1.2rem',
                    background: 'rgba(201,168,76,0.07)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    borderRadius: '12px',
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'flex-start',
                  }}
                >
                  <span style={{ fontSize: '1rem', flexShrink: 0 }}>ℹ️</span>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.78rem', color: 'var(--color-text-medium)', lineHeight: '1.7', fontWeight: '300' }}>
                    Mohon konfirmasi setelah transfer dengan mengirim bukti transfer kepada kami melalui pesan langsung. Terima kasih atas kebaikan hati Anda.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gifts;
