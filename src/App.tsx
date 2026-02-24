/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { Heart, Sparkles, Music, Volume2, VolumeX, Mail, ChevronDown, Cake, Star } from 'lucide-react';

// --- Components ---

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      opacity: number;
      angle: number;
      spin: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 5 + 2;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.angle = Math.random() * 360;
        this.spin = Math.random() * 0.2 - 0.1;
        
        const colors = ['#fbcfe8', '#fce7f3', '#fef3c7', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.angle += this.spin;

        if (this.y > canvas.height) {
          this.y = -10;
          this.x = Math.random() * canvas.width;
        }
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle * Math.PI / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        
        // Draw petal shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(this.size, -this.size, this.size * 2, this.size, 0, this.size * 2);
        ctx.bezierCurveTo(-this.size * 2, this.size, -this.size, -this.size, 0, 0);
        ctx.fill();
        ctx.restore();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    resize();
    init();
    animate();

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />;
};

interface MemorySectionProps {
  image: string;
  title: string;
  description: string;
  index: number;
  key?: number;
}

const MemorySection = ({ image, title, description, index }: MemorySectionProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <div className={`max-w-6xl w-full flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
        <motion.div 
          initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 relative"
        >
          <div className="relative z-20 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -inset-4 bg-soft-gold/30 blur-2xl -z-10 rounded-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 text-center md:text-left space-y-6"
        >
          <h2 className="text-5xl md:text-6xl font-serif italic text-love-red">{title}</h2>
          <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700 font-serif">
            {description}
          </p>
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="inline-block"
          >
            <Heart className="text-love-red fill-love-red/20 w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default function App() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isCardOpen, setIsCardOpen] = useState(false);
  const [isCandleBlown, setIsCandleBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const handleBlowCandles = () => {
    setIsCandleBlown(true);
    setTimeout(() => setShowConfetti(true), 500);
  };

  const memories = [
    {
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
      title: "Warm Hugs",
      description: "Your embrace is the safest place in the world. Thank you for always holding us close."
    },
    {
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2070&auto=format&fit=crop",
      title: "Kitchen Magic",
      description: "The smell of your cooking is the smell of home. Every meal is seasoned with your love."
    },
    {
      image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop",
      title: "Endless Care",
      description: "From sleepless nights to cheering at our wins, you've been our greatest supporter."
    }
  ];

  return (
    <div className="relative font-sans selection:bg-love-red/20">
      <ParticleBackground />

      {/* Audio Toggle */}
      <button 
        onClick={() => setIsAudioPlaying(!isAudioPlaying)}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/50 backdrop-blur-md border border-white/30 shadow-lg hover:bg-white/80 transition-all"
      >
        {isAudioPlaying ? <Volume2 className="text-love-red" /> : <VolumeX className="text-gray-400" />}
      </button>

      {/* --- Opening Scene --- */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div 
          style={{ scale, opacity }}
          className="z-20 space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative inline-block"
          >
            <div className="absolute -inset-8 bg-soft-gold/40 blur-3xl rounded-full animate-pulse" />
            <img 
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2070&auto=format&fit=crop" 
              alt="Mother figure"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-white shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-serif text-love-red italic tracking-tight leading-tight">
              Happy Birthday <br />
              <span className="text-glow">to the Best Mom ❤️</span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl font-serif text-gray-600 italic">
              A celebration of the love that shaped our world.
            </p>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-love-red/50"
        >
          <ChevronDown size={40} />
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-warm-pink to-white -z-10" />
      </section>

      {/* --- Memory Sections --- */}
      <div className="bg-white/30">
        {memories.map((memory, i) => (
          <MemorySection 
            key={i} 
            image={memory.image}
            title={memory.title}
            description={memory.description}
            index={i} 
          />
        ))}
      </div>

      {/* --- Heartfelt Message Section --- */}
      <section className="min-h-screen flex items-center justify-center px-6 py-24 bg-gradient-to-b from-white to-warm-pink">
        <div className="max-w-2xl w-full">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center space-y-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif italic text-love-red">A Special Letter for You</h2>
            
            <div className="relative perspective-1000">
              <AnimatePresence mode="wait">
                {!isCardOpen ? (
                  <motion.div
                    key="envelope"
                    initial={{ rotateY: 0 }}
                    exit={{ rotateY: 90, opacity: 0 }}
                    whileHover={{ scale: 1.05, rotate: -2 }}
                    onClick={() => setIsCardOpen(true)}
                    className="cursor-pointer bg-white p-12 rounded-xl shadow-2xl border-2 border-soft-gold flex flex-col items-center gap-4 animate-float"
                  >
                    <Mail size={80} className="text-love-red" />
                    <p className="font-serif italic text-xl text-gray-500">Click to open</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="letter"
                    initial={{ rotateY: -90, opacity: 0, scale: 0.8 }}
                    animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                    className="glass-card p-8 md:p-12 rounded-3xl shadow-2xl text-left space-y-6 border-2 border-white"
                  >
                    <div className="flex justify-between items-start">
                      <Sparkles className="text-soft-gold" />
                      <button 
                        onClick={() => setIsCardOpen(false)}
                        className="text-gray-400 hover:text-love-red transition-colors"
                      >
                        Close
                      </button>
                    </div>
                    <h3 className="text-3xl font-serif italic text-love-red">Dearest Mom,</h3>
                    <div className="space-y-4 text-lg md:text-xl font-serif leading-relaxed text-gray-700 italic">
                      <p>Words can never truly express the depth of my gratitude for everything you do. You are the heartbeat of our family, the light in our darkest days, and the strength that keeps us going.</p>
                      <p>Your love is unconditional, your patience is infinite, and your heart is pure gold. Today, we celebrate not just your birthday, but the incredible woman you are.</p>
                      <p>May your day be as beautiful and radiant as your soul. We love you more than stars in the sky.</p>
                    </div>
                    <p className="text-right text-2xl font-serif italic text-love-red mt-8">— With all our love ❤️</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Final Celebration --- */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden bg-white">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="z-20 text-center space-y-12"
        >
          <div className="relative inline-block">
            <motion.div
              animate={isCandleBlown ? { scale: [1, 1.2, 0], opacity: 0 } : {}}
              className="absolute -top-12 left-1/2 -translate-x-1/2"
            >
              <div className="w-2 h-8 bg-orange-400 rounded-full blur-[2px] animate-pulse" />
              <div className="w-4 h-12 bg-yellow-200 rounded-full blur-md absolute -top-2 -left-1 opacity-50" />
            </motion.div>
            
            <Cake size={160} className={`transition-all duration-1000 ${isCandleBlown ? 'text-soft-gold scale-110' : 'text-love-red'}`} />
            
            {isCandleBlown && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        y: [0, -100], 
                        x: [0, (i - 2.5) * 40],
                        opacity: [1, 0],
                        scale: [1, 0.5]
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    >
                      <Heart className="text-love-red fill-love-red w-4 h-4" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!isCandleBlown ? (
              <motion.button
                key="blow-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleBlowCandles}
                className="px-8 py-4 bg-love-red text-white rounded-full text-2xl font-serif italic shadow-xl hover:bg-red-700 transition-all flex items-center gap-3"
              >
                Blow the Candles <Sparkles />
              </motion.button>
            ) : (
              <motion.div
                key="final-msg"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <h2 className="text-5xl md:text-7xl font-serif italic text-love-red text-glow">
                  Thank you for your love, Mom ❤️
                </h2>
                <p className="text-xl text-gray-500 font-serif italic">You are our world.</p>
                
                <div className="flex justify-center gap-4">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10 + i, repeat: Infinity, ease: "linear" }}
                    >
                      <Star className="text-soft-gold fill-soft-gold" size={24} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Confetti Effect */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(100)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  top: "50%", 
                  left: "50%", 
                  opacity: 1,
                  scale: Math.random() * 0.5 + 0.5
                }}
                animate={{ 
                  top: `${Math.random() * 100}%`, 
                  left: `${Math.random() * 100}%`,
                  opacity: 0,
                  rotate: Math.random() * 360
                }}
                transition={{ duration: 3, ease: "easeOut" }}
                className={`absolute w-3 h-3 rounded-full ${['bg-love-red', 'bg-soft-gold', 'bg-pink-300', 'bg-yellow-400'][Math.floor(Math.random() * 4)]}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="py-12 text-center bg-warm-pink/50 border-t border-white/30">
        <p className="font-serif italic text-gray-400">Made with love for the best Mom in the world.</p>
      </footer>
    </div>
  );
}
