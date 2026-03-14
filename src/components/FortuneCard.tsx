import React from 'react';
import { motion } from 'motion/react';
import { FortuneData } from '../services/fortune';
import { Sparkles, ShieldAlert, Info } from 'lucide-react';

interface Props {
  fortune: FortuneData;
}

export default function FortuneCard({ fortune }: Props) {
  return (
    <div className="space-y-6">
      {/* Bazi Display */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/40 backdrop-blur-sm p-6 rounded-3xl border border-ink/5 shadow-inner"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-serif font-bold text-ink">{fortune.lunarDate}</h3>
            <p className="text-xs text-ink/40 uppercase tracking-widest">{fortune.solarDate}</p>
          </div>
          <div className="text-right">
            <span className="inline-block bg-gold/20 text-gold px-3 py-1 rounded-full text-xs font-bold">
              {fortune.zodiac}年 · {fortune.nayin}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['年', '月', '日', '时'].map((pillar, i) => (
            <div key={pillar} className="text-center">
              <div className="text-[10px] text-ink/30 mb-1">{pillar}柱</div>
              <div className="bg-ink text-white w-full aspect-[3/4] flex flex-col items-center justify-center rounded-lg shadow-md">
                <span className="text-xl font-serif leading-tight">{fortune.bazi[i]?.[0] || '-'}</span>
                <span className="text-xl font-serif leading-tight">{fortune.bazi[i]?.[1] || '-'}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Advice Card */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-cinnabar/5 border-l-4 border-cinnabar p-6 rounded-r-2xl"
      >
        <div className="flex items-start gap-4">
          <div className="bg-cinnabar text-white p-2 rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-cinnabar mb-1">灵机建议</h4>
            <p className="text-ink/80 leading-relaxed">{fortune.advice}</p>
          </div>
        </div>
      </motion.div>

      {/* Yi/Ji Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100"
        >
          <div className="flex items-center gap-2 text-emerald-700 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold uppercase tracking-tighter">宜</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {fortune.yi.slice(0, 4).map(item => (
              <span key={item} className="text-sm text-emerald-900/70">{item}</span>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-rose-50 p-4 rounded-2xl border border-rose-100"
        >
          <div className="flex items-center gap-2 text-rose-700 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span className="text-xs font-bold uppercase tracking-tighter">忌</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {fortune.ji.slice(0, 4).map(item => (
              <span key={item} className="text-sm text-rose-900/70">{item}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Chong/Sha */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-around py-4 border-y border-ink/5 text-xs text-ink/40"
      >
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-3 h-3" />
          <span>冲：{fortune.chong}</span>
        </div>
        <div className="flex items-center gap-2">
          <Info className="w-3 h-3" />
          <span>煞：{fortune.sha}</span>
        </div>
      </motion.div>
    </div>
  );
}
