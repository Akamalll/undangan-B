import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralDivider, ParangBorder, FloralCorner } from './Ornaments';
import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';

const avatarColors = ['#8C6B2E', '#4A3728', '#6B4F3A', '#594E47'];

const Wishes = () => {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const formatTimeAgo = useMemo(() => {
    const rtf = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });
    return (dateValue) => {
      if (!dateValue) return '';
      const date = dateValue instanceof Date ? dateValue : new Date(dateValue);
      const diffMs = date.getTime() - Date.now();
      const diffSec = Math.round(diffMs / 1000);
      const abs = Math.abs(diffSec);
      if (abs < 60) return rtf.format(diffSec, 'second');
      const diffMin = Math.round(diffSec / 60);
      if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute');
      const diffHour = Math.round(diffMin / 60);
      if (Math.abs(diffHour) < 24) return rtf.format(diffHour, 'hour');
      const diffDay = Math.round(diffHour / 24);
      return rtf.format(diffDay, 'day');
    };
  }, []);

  useEffect(() => {
    if (!db || !isFirebaseConfigured) {
      setWishes([
        { name: 'Andi Saputra', message: 'Selamat menempuh hidup baru Rangga & Cinta! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Bahagia selalu ya!', date: '10 menit lalu', initial: 'A' },
        { name: 'Siti & Keluarga', message: 'Selamat atas pernikahannya! Turut berbahagia. Semoga lancar acaranya dan menjadi keluarga yang harmonis dan penuh berkah.', date: '3 jam lalu', initial: 'S' },
        { name: 'Budi Santoso', message: 'Barakallahu lakuma wa baraka alaykuma wa jamaa baynakuma fi khayrin. Semoga langgeng dan saling menjaga hingga akhir hayat!', date: '1 hari lalu', initial: 'B' },
      ]);
      return undefined;
    }

    const q = query(collection(db, 'wishes'), orderBy('createdAt', 'desc'), limit(60));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items = snap.docs.map((d) => {
          const data = d.data();
          const createdAt = data.createdAt?.toDate ? data.createdAt.toDate() : null;
          const displayDate = createdAt ? formatTimeAgo(createdAt) : '';
          const n = typeof data.name === 'string' ? data.name : '';
          return {
            id: d.id,
            name: n,
            message: typeof data.message === 'string' ? data.message : '',
            date: displayDate,
            initial: n ? n.trim().charAt(0).toUpperCase() : '?',
            createdAt,
          };
        });
        setWishes(items);
      },
      (err) => {
        setError('Gagal memuat ucapan. Coba refresh ya.');
        // eslint-disable-next-line no-console
        console.error(err);
      }
    );

    return () => unsub();
  }, [formatTimeAgo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSending(true);
    setError('');
    const payload = {
      name: name.trim(),
      message: message.trim(),
      createdAt: serverTimestamp(),
    };

    try {
      if (db && isFirebaseConfigured) {
        await addDoc(collection(db, 'wishes'), payload);
      } else {
        await new Promise((r) => setTimeout(r, 700));
        setWishes([{ name: payload.name, message: payload.message, date: 'Baru saja', initial: payload.name.charAt(0).toUpperCase() }, ...wishes]);
      }

      setName('');
      setMessage('');
    } catch (err) {
      setError('Gagal mengirim ucapan. Coba lagi ya.');
      // eslint-disable-next-line no-console
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" style={{
      padding: '6rem 1.5rem',
      background: 'linear-gradient(180deg, var(--color-bg-cream) 0%, var(--color-bg-ivory) 100%)',
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 1 }}>
        <ParangBorder width="100%" color="rgba(201,168,76,0.15)" />
      </div>

      <div style={{ maxWidth: '560px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 2 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'var(--color-gold-dark)', marginBottom: '0.4rem' }}>
            Kirimkan
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 6vw, 2.8rem)', color: 'var(--color-primary)', fontWeight: '400', marginBottom: '1rem' }}>
            Ucapan & Doa
          </h2>
          <FloralDivider />
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '1.2rem', lineHeight: '1.8', fontWeight: '300' }}>
            Ucapan dan doa dari Anda sangat berarti bagi kami. Tuliskan pesan tulus di sini.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="wishes-form-card"
          style={{
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderRadius: '24px',
            padding: '2rem',
            marginBottom: '2rem',
            position: 'relative',
            boxShadow: '0 16px 50px rgba(74,55,40,0.07)',
          }}
        >
          {/* Floral corners */}
          <div style={{ position: 'absolute', top: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={36} color="rgba(201,168,76,0.45)" />
          </div>
          <div style={{ position: 'absolute', top: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={36} color="rgba(201,168,76,0.45)" flip />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', left: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={36} color="rgba(201,168,76,0.45)" flipY />
          </div>
          <div style={{ position: 'absolute', bottom: '-3px', right: '-3px', pointerEvents: 'none' }}>
            <FloralCorner size={36} color="rgba(201,168,76,0.45)" flip flipY />
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              <label style={{ fontFamily: 'var(--font-serif)', fontSize: '0.58rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-gold-dark)' }}>
                Nama Anda
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '13px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(201,168,76,0.5)', pointerEvents: 'none' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Masukkan nama..."
                  required
                  style={{ paddingLeft: '38px' }}
                />
              </div>
            </div>

            {/* Message field */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
              <label style={{ fontFamily: 'var(--font-serif)', fontSize: '0.58rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--color-gold-dark)' }}>
                Ucapan & Doa
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '13px', top: '14px', color: 'rgba(201,168,76,0.5)', pointerEvents: 'none' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                  </svg>
                </div>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="Tuliskan ucapan dan doa terbaik Anda..."
                  rows={3}
                  required
                  style={{ paddingLeft: '38px', minHeight: '90px', resize: 'vertical' }}
                />
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={sending}
              style={{
                padding: '13px',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-gold-dark))',
                color: 'var(--color-gold-bright)',
                border: '1px solid rgba(201,168,76,0.3)',
                borderRadius: '50px',
                fontFamily: 'var(--font-serif)',
                fontSize: '0.65rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                cursor: sending ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.3s',
                boxShadow: '0 6px 20px rgba(74,55,40,0.15)',
                opacity: sending ? 0.7 : 1,
              }}
            >
              {sending ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin-slow 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Mengirim...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                  Kirim Ucapan
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Wishes count badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.2rem' }}>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3))' }} />
          <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.6rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-gold-dark)' }}>
            {wishes.length} Ucapan
          </span>
          <div style={{ height: '1px', flex: 1, background: 'linear-gradient(90deg, rgba(201,168,76,0.3), transparent)' }} />
        </div>

        {/* Wishes list */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          maxHeight: '480px',
          overflowY: 'auto',
          paddingRight: '4px',
        }}>
          <AnimatePresence initial={false}>
            {wishes.map((wish, i) => (
              <motion.div
                key={wish.id ?? `${wish.name}-${i}`}
                initial={{ opacity: 0, y: -16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '1rem 1.2rem',
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(201,168,76,0.12)',
                  borderRadius: '16px',
                  boxShadow: '0 4px 16px rgba(74,55,40,0.04)',
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: avatarColors[i % avatarColors.length],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: 'rgba(245,230,200,0.9)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  fontWeight: '600',
                  boxShadow: '0 4px 10px rgba(74,55,40,0.2)',
                }}>
                  {wish.initial}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.95rem', color: 'var(--color-primary)', fontWeight: '600', letterSpacing: '0.5px' }}>
                      {wish.name}
                    </h4>
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'rgba(107,79,58,0.5)', fontStyle: 'italic' }}>
                      {wish.date}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-text-medium)', lineHeight: '1.7', fontWeight: '300' }}>
                    {wish.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Wishes;
