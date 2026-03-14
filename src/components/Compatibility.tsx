import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, getCompatibility, CompatibilityResult, SHICHEN_NAMES } from '../services/fortune';
import { Heart, Users, Calendar, Clock, Sparkles } from 'lucide-react';

interface Props {
  currentUser: UserProfile;
}

export default function Compatibility({ currentUser }: Props) {
  const [partner, setPartner] = useState<UserProfile>({
    name: '',
    birthDate: '1995-01-01',
    isLunar: false,
    gender: currentUser.gender === 'male' ? 'female' : 'male',
    birthHour: 12,
    birthPlace: ''
  });
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const calculate = () => {
    if (!partner.name) {
      alert("请输入对方姓名");
      return;
    }
    setIsCalculating(true);
    setTimeout(() => {
      setResult(getCompatibility(currentUser, partner));
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="text-center">
        <h3 className="text-2xl font-serif font-bold text-ink mb-2">合盘测算</h3>
        <p className="text-ink/40 text-sm italic">“缘分天定，心诚则灵”</p>
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="input-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-ink/5 shadow-xl space-y-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-cinnabar/10 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-cinnabar" />
              </div>
              <h4 className="font-serif font-bold text-lg">录入有缘人信息</h4>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1">姓名</label>
                <input 
                  type="text" 
                  value={partner.name}
                  onChange={e => setPartner({...partner, name: e.target.value})}
                  className="w-full bg-white/50 border-b border-ink/10 py-2 outline-none focus:border-cinnabar transition-colors"
                  placeholder="对方姓名"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1">性别</label>
                  <div className="flex gap-2">
                    {(['male', 'female'] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => setPartner({...partner, gender: g})}
                        className={`flex-1 py-2 rounded-full text-xs border transition-all ${
                          partner.gender === g ? 'bg-ink text-white border-ink' : 'bg-white/30 border-ink/5 text-ink/40'
                        }`}
                      >
                        {g === 'male' ? '乾' : '坤'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1">历法</label>
                  <div className="flex gap-2">
                    {[false, true].map(isLunar => (
                      <button
                        key={String(isLunar)}
                        onClick={() => setPartner({...partner, isLunar})}
                        className={`flex-1 py-2 rounded-full text-xs border transition-all ${
                          partner.isLunar === isLunar ? 'bg-ink text-white border-ink' : 'bg-white/30 border-ink/5 text-ink/40'
                        }`}
                      >
                        {isLunar ? '农' : '公'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1">出生日期</label>
                <div className="relative">
                  <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/20" />
                  <input 
                    type="date" 
                    value={partner.birthDate}
                    onChange={e => setPartner({...partner, birthDate: e.target.value})}
                    className="w-full bg-transparent border-b border-ink/10 py-2 pl-6 outline-none focus:border-cinnabar transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-ink/40 mb-1">出生时辰</label>
                <div className="relative">
                  <Clock className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/20" />
                  <select
                    value={partner.birthHour}
                    onChange={e => setPartner({...partner, birthHour: parseInt(e.target.value)})}
                    className="w-full bg-transparent border-b border-ink/10 py-2 pl-6 outline-none focus:border-cinnabar transition-colors appearance-none"
                  >
                    {Array.from({ length: 24 }).map((_, i) => (
                      <option key={i} value={i}>
                        {i}:00 ({SHICHEN_NAMES[Math.floor(((i + 1) % 24) / 2)]}时)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button 
              onClick={calculate}
              disabled={isCalculating}
              className="w-full py-4 bg-cinnabar text-white rounded-2xl font-serif text-lg shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              {isCalculating ? (
                <>
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  <span>缘分感应中...</span>
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  <span>开启合盘</span>
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="result-view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-cinnabar/10 relative overflow-hidden text-center">
              <div className="absolute -left-12 -top-12 w-40 h-40 bg-cinnabar/5 rounded-full blur-3xl" />
              
              <div className="relative z-10">
                <div className="text-cinnabar font-serif text-6xl font-bold mb-2">
                  {result.score}<span className="text-2xl">%</span>
                </div>
                <div className="inline-block bg-cinnabar/10 text-cinnabar px-4 py-1 rounded-full text-sm font-bold mb-6">
                  缘分指数 · {result.level}
                </div>

                <div className="flex justify-center items-center gap-8 mb-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-ink text-white rounded-full flex items-center justify-center text-2xl font-serif mb-2 mx-auto">
                      {currentUser.name[0]}
                    </div>
                    <div className="text-xs text-ink/40">{currentUser.name}</div>
                  </div>
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <Heart className="w-8 h-8 text-cinnabar fill-cinnabar" />
                  </motion.div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-cinnabar text-white rounded-full flex items-center justify-center text-2xl font-serif mb-2 mx-auto">
                      {partner.name[0]}
                    </div>
                    <div className="text-xs text-ink/40">{partner.name}</div>
                  </div>
                </div>

                <div className="space-y-4 text-left">
                  <div className="bg-paper/30 p-4 rounded-2xl border border-ink/5">
                    <h5 className="text-[10px] font-bold text-ink/30 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <Sparkles className="w-3 h-3 text-cinnabar" />
                      缘分点评
                    </h5>
                    <p className="text-sm text-ink/80 leading-relaxed">{result.description}</p>
                  </div>
                  <div className="bg-paper/30 p-4 rounded-2xl border border-ink/5">
                    <h5 className="text-[10px] font-bold text-ink/30 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <Heart className="w-3 h-3 text-cinnabar" />
                      相处建议
                    </h5>
                    <p className="text-sm text-ink/80 leading-relaxed">{result.advice}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setResult(null)}
                  className="w-full mt-8 py-4 border border-ink/10 text-ink/60 rounded-2xl text-sm hover:bg-paper transition-colors"
                >
                  返回重新测算
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
