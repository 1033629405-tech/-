import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, SHICHEN_NAMES, getDailyFortune } from '../services/fortune';
import { Calendar, User, Clock, MapPin, AlertCircle } from 'lucide-react';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

export default function EntryForm({ onComplete }: Props) {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    birthDate: new Date().toISOString().split('T')[0],
    isLunar: false,
    gender: 'male',
    birthHour: 0,
    birthPlace: ''
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!profile.name.trim()) {
      setError("请输入您的姓名");
      return;
    }
    if (!profile.birthPlace.trim()) {
      setError("请输入出生地");
      return;
    }

    try {
      // Validate that fortune can be calculated before completing
      getDailyFortune(profile);
      onComplete(profile);
    } catch (err) {
      console.error("Validation failed:", err);
      setError("生辰信息无效，请检查日期是否正确（如农历日期是否超出范围）。");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto p-8 bg-paper/80 backdrop-blur-md rounded-3xl border border-ink/10 shadow-2xl"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-serif font-bold text-ink mb-2">录入生辰</h2>
        <p className="text-ink/60 text-sm italic">“命由天定，运由己造”</p>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 p-4 bg-rose-50 text-rose-600 rounded-xl flex items-center gap-3 text-sm border border-rose-100"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">姓名</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <input 
              type="text" 
              required
              value={profile.name}
              onChange={e => setProfile({...profile, name: e.target.value})}
              className="w-full bg-white/50 border-b border-ink/20 py-3 pl-10 pr-4 focus:border-cinnabar outline-none transition-colors"
              placeholder="请输入您的称呼"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">出生地</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <input 
              type="text" 
              required
              value={profile.birthPlace}
              onChange={e => setProfile({...profile, birthPlace: e.target.value})}
              className="w-full bg-white/50 border-b border-ink/20 py-3 pl-10 pr-4 focus:border-cinnabar outline-none transition-colors"
              placeholder="请输入出生城市（如：北京）"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">性别</label>
            <div className="flex gap-2">
              {(['male', 'female'] as const).map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setProfile({...profile, gender: g})}
                  className={`flex-1 py-2 rounded-full border text-sm transition-all ${
                    profile.gender === g 
                      ? 'bg-cinnabar text-white border-cinnabar' 
                      : 'bg-white/30 border-ink/10 text-ink/60'
                  }`}
                >
                  {g === 'male' ? '乾 (男)' : '坤 (女)'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">历法</label>
            <div className="flex gap-2">
              {[false, true].map(isLunar => (
                <button
                  key={String(isLunar)}
                  type="button"
                  onClick={() => setProfile({...profile, isLunar})}
                  className={`flex-1 py-2 rounded-full border text-sm transition-all ${
                    profile.isLunar === isLunar 
                      ? 'bg-ink text-white border-ink' 
                      : 'bg-white/30 border-ink/10 text-ink/60'
                  }`}
                >
                  {isLunar ? '农历' : '公历'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">出生日期</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <input 
              type="date" 
              required
              value={profile.birthDate}
              onChange={e => setProfile({...profile, birthDate: e.target.value})}
              className="w-full bg-white/50 border-b border-ink/20 py-3 pl-10 pr-4 focus:border-cinnabar outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">出生时辰</label>
          <div className="relative">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/30" />
            <select
              value={profile.birthHour}
              onChange={e => setProfile({...profile, birthHour: parseInt(e.target.value)})}
              className="w-full bg-white/50 border-b border-ink/20 py-3 pl-10 pr-4 focus:border-cinnabar outline-none transition-colors appearance-none"
            >
              {Array.from({ length: 24 }).map((_, i) => (
                <option key={i} value={i}>
                  {i}:00 ({SHICHEN_NAMES[Math.floor(((i + 1) % 24) / 2)]}时)
                </option>
              ))}
            </select>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-cinnabar text-white py-4 rounded-xl font-serif text-lg shadow-lg hover:bg-cinnabar/90 transition-all active:scale-95 cinnabar-ripple"
        >
          开启灵机
        </button>
      </form>
    </motion.div>
  );
}
