import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Cover from './components/Cover';
import Verse from './components/Verse';
import BrideGroom from './components/BrideGroom';
import Countdown from './components/Countdown';
import EventDetails from './components/EventDetails';
import LiveStreaming from './components/LiveStreaming';
import Gallery from './components/Gallery';
import LoveStory from './components/LoveStory';
import Gifts from './components/Gifts';
import RSVP from './components/RSVP';
import Wishes from './components/Wishes';
import { MandalaRing, FloralCorner, FloralDivider, ParangBorder } from './components/Ornaments';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNav, setActiveNav] = useState('cover');
  const [guestName, setGuestName] = useState("Tamu Undangan");
  const audioRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) setGuestName(decodeURIComponent(to.replace(/\+/g, ' ')));
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    document.body.style.overflow = 'auto';
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
    setTimeout(() => {
      document.getElementById('ayatsuci')?.scrollIntoView({ behavior: 'smooth' });
    }, 1200);
  };

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    }
  }, [isOpen]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(prev => !prev);
  };

  // Track active section for nav highlight
  useEffect(() => {
    if (!isOpen) return;
    const sections = ['ayatsuci', 'profil', 'event', 'rsvp', 'wishes'];
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isOpen]);

  const navItems = [
    {
      id: 'ayatsuci', label: 'Surat',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      )
    },
    {
      id: 'profil', label: 'Profil',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      )
    },
    {
      id: 'event', label: 'Acara',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
      )
    },
    {
      id: 'rsvp', label: 'RSVP',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/>
          <line x1="12" y1="22" x2="12" y2="7"/>
          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
        </svg>
      )
    },
    {
      id: 'wishes', label: 'Doa',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      )
    },
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg-cream)', minHeight: '100vh' }}>

      {/* Background Music */}
      <audio ref={audioRef} loop preload="none">
        <source src="https://hi.goodchoice.id/wp-content/uploads/2024/10/utomp3.com-LESTARI-Orchestra-Version.mp3" type="audio/mpeg" />
      </audio>

      {/* Cover overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="cover-overlay"
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
            style={{ position: 'relative', zIndex: 100 }}
          >
            <Cover onOpen={handleOpen} toName={guestName} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Audio control button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            key="audio-btn"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            onClick={toggleAudio}
            className="audio-btn"
            title={isPlaying ? 'Pause Music' : 'Play Music'}
          >
            {isPlaying ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="6" y1="4" x2="6" y2="20"/><line x1="18" y1="4" x2="18" y2="20"/>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating bottom nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            key="bottom-nav"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="nav-float"
          >
            {navItems.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-float-item ${activeNav === item.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  setActiveNav(item.id);
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main content — revealed after cover opens */}
      <div style={{
        visibility: isOpen ? 'visible' : 'hidden',
        opacity: isOpen ? 1 : 0,
        transition: 'opacity 0.8s ease 0.6s',
        paddingBottom: '90px',
      }}>
        <Verse />
        <BrideGroom />
        <Countdown />
        <EventDetails />
        <LiveStreaming />
        <Gallery />
        <LoveStory />
        <RSVP />
        <Gifts />
        <Wishes />

        {/* Closing Section */}
        <section id="closing" style={{
          minHeight: '80vh',
          justifyContent: 'center',
          padding: 0,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("https://studio.goodchoice.id/wp-content/uploads/2025/10/Martiana-A36-scaled-1-683x1024.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3) saturate(0.7)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(18,12,8,0.7))',
          }} />

          {/* Parang border top */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none', zIndex: 2 }}>
            <ParangBorder width="100%" color="rgba(201,168,76,0.2)" />
          </div>

          {/* Mandala ring watermark */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, pointerEvents: 'none', opacity: 0.6 }}>
            <MandalaRing size={340} color="rgba(201,168,76,0.06)" strokeColor="rgba(201,168,76,0.12)" />
          </div>

          {/* Floral corner ornaments */}
          <div style={{ position: 'absolute', top: '18px', left: '18px', zIndex: 3, pointerEvents: 'none' }}>
            <FloralCorner size={70} color="rgba(201,168,76,0.5)" />
          </div>
          <div style={{ position: 'absolute', top: '18px', right: '18px', zIndex: 3, pointerEvents: 'none' }}>
            <FloralCorner size={70} color="rgba(201,168,76,0.5)" flip />
          </div>
          <div style={{ position: 'absolute', bottom: '18px', left: '18px', zIndex: 3, pointerEvents: 'none' }}>
            <FloralCorner size={70} color="rgba(201,168,76,0.5)" flipY />
          </div>
          <div style={{ position: 'absolute', bottom: '18px', right: '18px', zIndex: 3, pointerEvents: 'none' }}>
            <FloralCorner size={70} color="rgba(201,168,76,0.5)" flip flipY />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            style={{
              position: 'relative', zIndex: 1,
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: '0', padding: '5rem 2rem', textAlign: 'center', width: '100%',
            }}
          >
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.55rem', letterSpacing: '5px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.6)', marginBottom: '2rem' }}>
              ✦ &nbsp; Terima Kasih &nbsp; ✦
            </p>

            <h2 className="script gold-text" style={{ fontSize: 'clamp(4rem, 14vw, 7rem)', lineHeight: '1.4', marginBottom: '0', overflow: 'visible', display: 'block', filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.3))' }}>
              Rangga
            </h2>
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'rgba(245,230,200,0.5)', letterSpacing: '3px', margin: '0.2rem 0' }}>— &amp; —</p>
            <h2 className="script gold-text" style={{ fontSize: 'clamp(4rem, 14vw, 7rem)', lineHeight: '1.4', overflow: 'visible', display: 'block', filter: 'drop-shadow(0 4px 20px rgba(201,168,76,0.3))' }}>
              Cinta
            </h2>

            <div style={{ margin: '0' }}>
              <FloralDivider opacity={0.5} />
            </div>

            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              lineHeight: '1.9',
              color: 'rgba(245,230,200,0.65)',
              maxWidth: '420px',
              fontStyle: 'italic',
            }}>
              Menjadi sebuah kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dalam hari bahagia kami. Terima kasih atas doa dan perhatian yang diberikan.
            </p>

            <div style={{ marginTop: '2.5rem' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.65rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(201,168,76,0.5)', marginBottom: '0.3rem' }}>
                See you on our big day!
              </p>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', color: 'rgba(245,230,200,0.35)', letterSpacing: '1px' }}>
                10 · Oktober · 2026
              </p>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer style={{
          backgroundColor: 'var(--color-bg-dark)',
          color: 'rgba(245,230,200,0.35)',
          textAlign: 'center',
          padding: '2rem',
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          letterSpacing: '1px',
        }}>
          <p>Made with <span style={{ color: 'var(--color-gold)' }}>♥</span> · Powered by <a href="#" style={{ color: 'var(--color-gold-dark)', textDecoration: 'none' }}>Mallls</a></p>
        </footer>
      </div>
    </div>
  );
}

export default App;
