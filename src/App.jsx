import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { applyTheme } from './theme/ThemeEngine';
import CustomCursor from './components/CustomCursor';
import './theme/base.css';

const CLIENT_CONFIG = {
  name: "Aura Heritage",
  location: "Global Flagship",
  colors: {
    primary: "#D4AF37", // Gold
    bg: "#FDFCF0",      // Cream
    text: "#1B1B1B"     // Teak
  }
};

const Hero = () => {
  return (
    <section className="flex-center" style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <div style={{ textAlign: 'center', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span style={{ letterSpacing: '0.6em', textTransform: 'uppercase', fontSize: '0.7rem', fontWeight: 600, opacity: 0.6 }}>
            A Legacy Roastery
          </span>
          <h1 className="hero-title">
            Aura<br />
            <span style={{ color: 'var(--color-primary)', fontStyle: 'italic', textTransform: 'lowercase' }}>Heritage</span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 1, ease: 'easeInOut' }}
          style={{ height: '1px', background: 'var(--color-primary)', width: '80px', margin: '2.5rem auto' }}
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ maxWidth: '500px', margin: '0 auto', fontSize: '1.2rem', fontWeight: 300, lineHeight: 1.6 }}
        >
          Established in the soul of the architectural past. <br/>
          Where history meets the art of the roast.
        </motion.p>
      </div>
      
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: '70vw',
          height: '70vw',
          border: '1px solid rgba(212, 175, 55, 0.05)',
          borderRadius: '50%',
          zIndex: 1
        }}
      />
    </section>
  );
};

const HorizontalCollection = () => {
  const roasts = [
    { title: "Velvet Malabar", note: "Spicy & Earthy", img: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600" },
    { title: "Nugget Gold", note: "Royal Arabica", img: "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=600" },
    { title: "Signature Blend", note: "House Roast", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600" },
    { title: "Attikan Dark", note: "Nutty & Bold", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600" }
  ];

  return (
    <section className="section-padding" style={{ background: '#111', color: '#fff' }}>
      <div style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.4em' }}>The Collection</h2>
        <h3 style={{ fontSize: '3.5rem', marginTop: '1rem' }}>Signature Roasts</h3>
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem', scrollbarWidth: 'none' }}>
        {roasts.map((roast, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            style={{ minWidth: '350px' }}
          >
            <div className="img-container" style={{ height: '450px', marginBottom: '1.5rem' }}>
              <img src={roast.img} className="img-reveal" alt={roast.title} />
            </div>
            <h4 style={{ fontSize: '1.5rem', color: 'var(--color-primary)' }}>{roast.title}</h4>
            <p style={{ opacity: 0.6, fontSize: '0.9rem', marginTop: '0.5rem' }}>{roast.note}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const StorySection = () => {
  return (
    <section className="section-padding heritage-grid" style={{ minHeight: '100vh', alignItems: 'center' }}>
      <div style={{ gridColumn: '2 / span 5' }}>
        <h2 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '2rem' }}>A Home for <br/>The Soul.</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.8 }}>
          Aura Heritage is not just a cafe; it is a preservation of spirit. Located in a storied residence, our walls resonate with decades of intellectual legacy. 
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.8, marginTop: '1.5rem' }}>
          We invite you to experience coffee that is roasted with the same passion that fuels great words and grand ideas.
        </p>
        <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <button className="btn-gold">Our Legacy</button>
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.4 }}>Since 2020</span>
        </div>
      </div>
      <div style={{ gridColumn: '8 / span 4', position: 'relative' }}>
        <motion.div 
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.5 }}
          className="img-container" 
          style={{ height: '70vh' }}
        >
          <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1000" className="img-reveal" alt="Heritage Interior" />
        </motion.div>
        <div style={{ 
          position: 'absolute', 
          bottom: '-30px', 
          left: '-50px', 
          width: '200px', 
          height: '250px', 
          background: 'var(--color-primary)', 
          zIndex: -1,
          opacity: 0.2 
        }} />
      </div>
    </section>
  );
};

const RitualGrid = () => {
    return (
        <section className="section-padding" style={{ background: '#F9F8F0' }}>
            <div className="heritage-grid">
                <div style={{ gridColumn: '2 / span 10', textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '3rem' }}>The Art of the Pour</h2>
                </div>
                <div style={{ gridColumn: '2 / span 4', height: '400px' }} className="img-container">
                    <img src="https://images.unsplash.com/photo-1544787210-22bb84aa1bf0?q=80&w=600" className="img-reveal" alt="Pour Over" />
                </div>
                <div style={{ gridColumn: '6 / span 6', height: '400px' }} className="img-container">
                    <img src="https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800" className="img-reveal" alt="Espresso Machine" />
                </div>
            </div>
        </section>
    );
};

function App() {
  useEffect(() => {
    applyTheme({
      ...CLIENT_CONFIG.colors,
      mode: 'HERITAGE'
    });
  }, []);

  return (
    <div className="app-wrapper">
      <CustomCursor />
      <AnimatePresence>
        <Hero />
        <StorySection />
        <HorizontalCollection />
        <RitualGrid />
        <section className="section-padding" style={{ background: '#1B1B1B', color: '#FDFCF0', textAlign: 'center' }}>
          <motion.h2 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            transition={{ duration: 1 }}
            style={{ fontSize: '4rem', color: 'var(--color-primary)' }}
          >
            Aura Heritage
          </motion.h2>
          <p style={{ letterSpacing: '0.3em', marginTop: '1rem', textTransform: 'uppercase', opacity: 0.6 }}>
            Legacy Flagship • Open Daily 8AM - 11PM
          </p>
        </section>
      </AnimatePresence>
      <footer style={{ padding: '2rem', textAlign: 'center', opacity: 0.5, fontSize: '0.8rem', background: '#111', color: '#fff' }}>
        © 2026 Aura Heritage Roastery. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
