import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralCorner, FloralDivider, ParangBorder, KawungPattern } from './Ornaments';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';

// Defined OUTSIDE RSVP to prevent re-creation on every render
// (which would cause input to lose focus on each keystroke)
const AttendanceOption = ({ value, label, icon, isSelected, onChange }) => (
  <label
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: '14px 18px',
      background: isSelected
        ? 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.06))'
        : 'rgba(255,255,255,0.5)',
      border: `1.5px solid ${isSelected ? 'rgba(201,168,76,0.6)' : 'rgba(201,168,76,0.15)'}`,
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      userSelect: 'none',
    }}
  >
    <input
      type="radio"
      name="attendance"
      value={value}
      checked={isSelected}
      onChange={onChange}
      required
      style={{ display: 'none' }}
    />
    {/* Custom radio circle */}
    <div style={{
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      border: `2px solid ${isSelected ? 'var(--color-gold)' : 'rgba(201,168,76,0.35)'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      transition: 'all 0.3s',
      background: isSelected ? 'rgba(201,168,76,0.1)' : 'transparent',
    }}>
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: 'var(--color-gold)',
          }}
        />
      )}
    </div>

    {/* Icon */}
    <span style={{ fontSize: '1.3rem' }}>{icon}</span>

    <span style={{
      fontFamily: 'var(--font-body)',
      fontSize: '0.9rem',
      color: isSelected ? 'var(--color-primary)' : 'var(--color-text-medium)',
      fontWeight: isSelected ? '600' : '400',
      transition: 'all 0.3s',
      flex: 1,
    }}>
      {label}
    </span>
  </label>
);

const InputField = ({ label, id, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label
      htmlFor={id}
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '0.6rem',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        color: 'var(--color-gold-dark)',
      }}
    >
      {label}
    </label>
    {children}
  </div>
);

const RSVP = () => {
  const [name, setName] = useState('');
  const [guestsCount, setGuestsCount] = useState('1');
  const [attendance, setAttendance] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const humanizeFirestoreError = (err) => {
    const code = typeof err?.code === 'string' ? err.code : '';
    if (code === 'permission-denied') return 'Akses Firestore ditolak (permission-denied). Cek Rules Firestore agar mengizinkan write ke koleksi rsvps.';
    if (code === 'unavailable') return 'Firebase sedang tidak bisa diakses (unavailable). Coba lagi beberapa saat.';
    if (code === 'failed-precondition') return 'Gagal karena precondition. Pastikan Firestore Database sudah dibuat & aktif di Firebase Console.';
    if (code === 'not-found') return 'Firestore belum ditemukan. Pastikan Firestore Database sudah diaktifkan.';
    if (code === 'invalid-argument') return 'Data yang dikirim tidak valid (invalid-argument).';
    return 'Gagal mengirim RSVP. Coba lagi ya.';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !attendance) return;
    setLoading(true);
    setError('');

    try {
      if (db && isFirebaseConfigured) {
        const guests = guestsCount === '4+' ? 4 : Number(guestsCount);
        await addDoc(collection(db, 'rsvps'), {
          name: name.trim(),
          guestsCount: Number.isFinite(guests) ? guests : 1,
          attendance,
          createdAt: serverTimestamp(),
        });
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }

      setSubmitted(true);
    } catch (err) {
      setError(humanizeFirestoreError(err));
      // eslint-disable-next-line no-console
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="rsvp" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-cream) 0%, var(--color-bg-ivory) 100%)',
      position: 'relative',
    }}>
      {/* Parang border top */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.18)" />
      </div>

      {/* Kawung background */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', overflow: 'hidden' }}>
        <KawungPattern size={500} opacity={0.03} />
      </div>

      <div style={{ maxWidth: '520px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <p style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.6rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            color: 'var(--color-gold-dark)',
            marginBottom: '0.5rem',
          }}>
            Konfirmasi Kehadiran
          </p>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 6vw, 2.8rem)',
            color: 'var(--color-primary)',
            fontWeight: '400',
            marginBottom: '1rem',
          }}>
            RSVP
          </h2>

          <FloralDivider />

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9rem',
            color: 'var(--color-text-medium)',
            lineHeight: '1.9',
            marginTop: '1.5rem',
            fontWeight: '300',
          }}>
            Mohon konfirmasi kehadiran Anda agar kami dapat mempersiapkan segala sesuatunya dengan baik. Kami sangat mengharapkan kehadiran Anda.
          </p>
        </motion.div>

        {/* Cover photo strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            marginBottom: '2rem',
            position: 'relative',
            height: '180px',
            boxShadow: '0 16px 40px rgba(74,55,40,0.15)',
          }}
        >
          <img
            src="https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A51-scaled-1-1024x683.jpg"
            alt="RSVP"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 30%',
            }}
          />
          {/* Gradient overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, transparent 30%, rgba(24,18,14,0.6))',
          }} />
          {/* Text overlay */}
          <div style={{
            position: 'absolute',
            bottom: '18px',
            left: 0, right: 0,
            textAlign: 'center',
          }}>
            <p style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '0.6rem',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: 'rgba(232,201,122,0.85)',
            }}>
              ✦ &nbsp; 10 Oktober 2026 &nbsp; ✦
            </p>
          </div>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="rsvp-form-card"
          style={{
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '24px',
            padding: '2.5rem 2rem',
            position: 'relative',
            boxShadow: '0 20px 60px rgba(74,55,40,0.08)',
          }}
        >
          {/* Floral corner ornaments */}
          <div style={{ position: 'absolute', top: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={40} color="rgba(201,168,76,0.5)" />
          </div>
          <div style={{ position: 'absolute', top: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={40} color="rgba(201,168,76,0.5)" flip />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={40} color="rgba(201,168,76,0.5)" flipY />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={40} color="rgba(201,168,76,0.5)" flip flipY />
          </div>

          {/* Gold top accent */}
          <div style={{
            position: 'absolute',
            top: 0, left: '50%',
            transform: 'translateX(-50%)',
            width: '50%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
          }} />

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ textAlign: 'center', padding: '2rem 0' }}
              >
                {/* Checkmark icon */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  boxShadow: '0 8px 24px rgba(74,55,40,0.2)',
                }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.8rem',
                  color: 'var(--color-primary)',
                  marginBottom: '0.8rem',
                }}>
                  Terima Kasih, {name}!
                </h3>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9rem',
                  color: 'var(--color-text-medium)',
                  lineHeight: '1.7',
                  fontWeight: '300',
                }}>
                  {attendance === 'Hadir'
                    ? '🎉 Kami sangat senang Anda akan hadir. Sampai jumpa di hari bahagia kami!'
                    : '🙏 Terima kasih atas perhatiannya. Doa Anda sangat berarti untuk kami.'}
                </p>

                <div style={{ marginTop: '1.5rem' }}>
                  <FloralDivider opacity={0.5} />
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {error ? (
                  <div style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(180, 60, 60, 0.25)',
                    background: 'rgba(180, 60, 60, 0.06)',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.85rem',
                    color: 'rgba(120, 30, 30, 0.9)',
                    lineHeight: '1.6',
                  }}>
                    {error}
                  </div>
                ) : null}

                {/* Name field */}
                <InputField label="Nama Lengkap" id="rsvp-name">
                  <div style={{ position: 'relative' }}>
                    <div style={{
                      position: 'absolute',
                      left: '14px', top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'rgba(201,168,76,0.5)',
                    }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="rsvp-name"
                      placeholder="Nama Anda..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      style={{ paddingLeft: '40px' }}
                    />
                  </div>
                </InputField>

                {/* Guest count */}
                <InputField label="Jumlah Kehadiran" id="rsvp-guests">
                  <div className="rsvp-guest-buttons" style={{
                    display: 'flex',
                    gap: '10px',
                  }}>
                    {['1', '2', '3', '4+'].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuestsCount(num)}
                        style={{
                          flex: 1,
                          padding: '11px 8px',
                          border: `1.5px solid ${guestsCount === num ? 'var(--color-gold)' : 'rgba(201,168,76,0.2)'}`,
                          borderRadius: '10px',
                          background: guestsCount === num
                            ? 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))'
                            : 'transparent',
                          color: guestsCount === num ? 'var(--color-primary)' : 'var(--color-text-medium)',
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.85rem',
                          fontWeight: guestsCount === num ? '600' : '400',
                          cursor: 'pointer',
                          transition: 'all 0.3s',
                        }}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'rgba(107,79,58,0.6)',
                    marginTop: '4px',
                  }}>
                    Orang
                  </p>
                </InputField>

                {/* Attendance confirmation */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.6rem',
                    letterSpacing: '3px',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold-dark)',
                  }}>
                    Konfirmasi Kehadiran
                  </span>

                  <AttendanceOption
                    value="Hadir"
                    label="Ya, saya akan hadir"
                    isSelected={attendance === 'Hadir'}
                    onChange={(e) => setAttendance(e.target.value)}
                  />
                  <AttendanceOption
                    value="Tidak Hadir"
                    label="Maaf, saya tidak bisa hadir"
                    isSelected={attendance === 'Tidak Hadir'}
                    onChange={(e) => setAttendance(e.target.value)}
                  />
                </div>

                {/* Separator */}
                <div style={{ margin: '0.2rem 0' }}>
                  <FloralDivider opacity={0.4} />
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading || !name || !attendance}
                  style={{
                    width: '100%',
                    padding: '15px',
                    background: (!name || !attendance)
                      ? 'rgba(74,55,40,0.3)'
                      : 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
                    color: (!name || !attendance) ? 'rgba(255,255,255,0.4)' : 'var(--color-gold-bright)',
                    border: '1px solid rgba(201,168,76,0.3)',
                    borderRadius: '50px',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '0.7rem',
                    letterSpacing: '4px',
                    textTransform: 'uppercase',
                    cursor: (!name || !attendance) ? 'not-allowed' : 'pointer',
                    transition: 'all 0.4s',
                    boxShadow: (!name || !attendance) ? 'none' : '0 8px 28px rgba(74,55,40,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                  }}
                >
                  {loading ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin-slow 1s linear infinite' }}>
                        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                      </svg>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                      Kirim Konfirmasi
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Deadline notice */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            textAlign: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'rgba(107,79,58,0.5)',
            marginTop: '1.5rem',
            fontStyle: 'italic',
          }}
        >
          * Mohon konfirmasi sebelum 1 Oktober 2026
        </motion.p>
      </div>
    </section>
  );
};

export default RSVP;
