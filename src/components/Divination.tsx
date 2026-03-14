import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getRandomHexagram } from '../services/fortune';
import { Share2, Heart, Sparkles } from 'lucide-react';

const Stick = ({ delay, isDrawing }: { delay: number; isDrawing: boolean; key?: any }) => (
  <motion.div
    animate={isDrawing ? {
      y: [0, -15, 0],
      rotate: [0, Math.random() * 10 - 5, 0]
    } : {}}
    transition={{
      repeat: Infinity,
      duration: 0.3,
      delay: delay
    }}
    className="w-1.5 h-32 bg-gold/60 rounded-full absolute bottom-4 origin-bottom"
    style={{ left: `${20 + delay * 100}%`, transform: `rotate(${Math.random() * 20 - 10}deg)` }}
  />
);

export default function Divination() {
  const [result, setResult] = useState<ReturnType<typeof getRandomHexagram> | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showStick, setShowStick] = useState(false);

  const draw = () => {
    if (isDrawing) return;
    setIsDrawing(true);
    setResult(null);
    setShowStick(false);
    
    // Shaking phase
    setTimeout(() => {
      setIsDrawing(false);
      setShowStick(true);
      // Reveal result after stick animation
      setTimeout(() => {
        setResult(getRandomHexagram());
      }, 800);
    }, 2000);
  };

  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;
    const threshold = 18;

    const handleMotion = (e: DeviceMotionEvent) => {
      const acc = e.accelerationIncludingGravity;
      if (!acc) return;

      const deltaX = Math.abs(acc.x! - lastX);
      const deltaY = Math.abs(acc.y! - lastY);
      const deltaZ = Math.abs(acc.z! - lastZ);

      if (deltaX > threshold || deltaY > threshold || deltaZ > threshold) {
        draw();
      }

      lastX = acc.x!;
      lastY = acc.y!;
      lastZ = acc.z!;
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [isDrawing]);

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center">
        <h3 className="text-2xl font-serif font-bold text-ink mb-2">玄机问卜</h3>
        <p className="text-ink/40 text-sm italic">“冥冥之中，自有天意”</p>
      </div>

      <div className="flex flex-col items-center justify-center min-h-[400px] relative">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="container-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              {/* Stick Container (签筒) */}
              <div className="relative w-40 h-64 mt-12">
                {/* Sticks inside */}
                <div className="absolute inset-x-4 bottom-12 h-32 overflow-visible">
                  {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((d) => (
                    <Stick key={d} delay={d} isDrawing={isDrawing} />
                  ))}
                </div>

                {/* The Stick that pops out */}
                <AnimatePresence>
                  {showStick && (
                    <motion.div
                      initial={{ y: 0, opacity: 0 }}
                      animate={{ y: -180, opacity: 1, rotate: 15 }}
                      exit={{ opacity: 0 }}
                      className="absolute left-1/2 -translate-x-1/2 bottom-20 w-2 h-40 bg-cinnabar rounded-full shadow-lg z-20 flex items-center justify-center"
                    >
                      <div className="writing-vertical text-[8px] text-white/80 font-serif">灵机一签</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Container Body */}
                <motion.div
                  animate={isDrawing ? {
                    rotate: [0, -8, 8, -8, 8, 0],
                    y: [0, -5, 5, -5, 5, 0]
                  } : {}}
                  transition={{ repeat: Infinity, duration: 0.2 }}
                  onClick={draw}
                  className="absolute inset-0 bg-red-sandalwood rounded-t-lg rounded-b-3xl shadow-2xl border-x-4 border-b-8 border-gold/40 cursor-pointer flex flex-col items-center justify-end pb-8 group"
                >
                  <div className="absolute top-4 inset-x-4 h-4 bg-black/40 rounded-full blur-sm" />
                  <div className="w-12 h-12 rounded-full border-2 border-gold/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform bg-black/20">
                    <Sparkles className="w-6 h-6 text-gold" />
                  </div>
                  <div className="writing-vertical text-gold font-serif tracking-[0.5em] text-lg drop-shadow-md">
                    灵机签桶
                  </div>
                </motion.div>
              </div>

              <motion.p 
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="mt-12 text-ink/30 text-xs tracking-widest"
              >
                {isDrawing ? "感应中..." : "点击签筒或摇晃手机求签"}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="result-card"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl border border-gold/20 relative overflow-hidden"
            >
              {/* Background pattern */}
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-cinnabar/5 rounded-full blur-3xl" />
              
              <div className="absolute top-0 right-0 p-4 flex gap-2">
                <button className="p-2 hover:bg-paper rounded-full transition-colors"><Heart className="w-4 h-4 text-ink/20" /></button>
                <button className="p-2 hover:bg-paper rounded-full transition-colors"><Share2 className="w-4 h-4 text-ink/20" /></button>
              </div>

              <div className="text-center mb-6">
                <div className="inline-block bg-cinnabar text-white px-4 py-1 rounded-full text-xs font-bold mb-2 shadow-sm">
                  {result.level}
                </div>
                <h4 className="text-3xl font-serif font-bold text-ink tracking-tight">{result.name}</h4>
              </div>

              <div className="space-y-6">
                <div className="text-center italic text-ink/70 border-y border-ink/5 py-6 font-serif text-lg leading-relaxed bg-paper/30 rounded-lg">
                  “{result.poem}”
                </div>

                <div>
                  <h5 className="text-[10px] font-bold text-ink/30 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="w-1 h-1 bg-cinnabar rounded-full" />
                    白话解读
                  </h5>
                  <p className="text-sm text-ink/80 leading-relaxed">{result.explanation}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-ink/5">
                  <div className="bg-paper/20 p-3 rounded-xl">
                    <h5 className="text-[10px] font-bold text-ink/30 uppercase tracking-widest mb-1">事业</h5>
                    <p className="text-xs text-ink/70 leading-snug">{result.career}</p>
                  </div>
                  <div className="bg-paper/20 p-3 rounded-xl">
                    <h5 className="text-[10px] font-bold text-ink/30 uppercase tracking-widest mb-1">感情</h5>
                    <p className="text-xs text-ink/70 leading-snug">{result.love}</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setResult(null);
                    setShowStick(false);
                  }}
                  className="w-full mt-6 py-4 bg-ink text-white rounded-xl font-serif text-sm shadow-lg active:scale-95 transition-all"
                >
                  谢签 · 再次求取
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
