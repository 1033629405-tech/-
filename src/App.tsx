import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, getDailyFortune, FortuneData } from './services/fortune';
import EntryForm from './components/EntryForm';
import FortuneCard from './components/FortuneCard';
import Divination from './components/Divination';
import Compatibility from './components/Compatibility';
import { User as UserIcon, Home, History, Settings, Sparkles, Heart } from 'lucide-react';

const STORAGE_KEY = 'lingji_user_profile';

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [fortune, setFortune] = useState<FortuneData | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'divine' | 'match' | 'profile'>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setProfile(parsed);
        try {
          setFortune(getDailyFortune(parsed));
        } catch (e) {
          console.error("Initial fortune calculation failed:", e);
        }
      }
    } catch (e) {
      console.error("Failed to load saved profile:", e);
    }
    
    // Simulate loading animation
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleProfileComplete = (newProfile: UserProfile) => {
    try {
      const f = getDailyFortune(newProfile);
      // If we get here, the data is valid
      setFortune(f);
      setProfile(newProfile);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
      setActiveTab('home');
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("Fortune calculation failed at entry:", error);
      // We don't set profile here, so user stays on EntryForm
      // The EntryForm itself should handle validation, but this is a safety net
      alert("生辰信息解析失败，请检查输入是否正确。");
    }
  };

  const clearData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(null);
    setFortune(null);
    setActiveTab('home');
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-paper flex flex-col items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 mb-6 relative">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 border-4 border-ink/5 border-t-cinnabar rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center text-4xl font-serif text-ink">
              灵
            </div>
          </div>
          <h1 className="text-2xl font-serif tracking-[0.5em] text-ink/80">灵机</h1>
          <p className="text-xs text-ink/30 mt-2 tracking-widest uppercase">Your Divination Expert</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper pb-24">
      {/* Header */}
      <header className="absolute top-4 right-6 z-50">
        {profile && (
          <button 
            onClick={() => setActiveTab('profile')}
            className="w-10 h-10 rounded-full bg-white/50 border border-ink/10 flex items-center justify-center text-ink/60 hover:text-cinnabar transition-colors backdrop-blur-sm"
          >
            <UserIcon className="w-5 h-5" />
          </button>
        )}
      </header>

      <main className="px-6 pt-6 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {!profile ? (
            <motion.div
              key="entry-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mb-8 text-center">
                <h2 className="text-4xl font-serif font-bold text-ink mb-4">开启你的灵机之旅</h2>
                <p className="text-ink/60 leading-relaxed">
                  输入您的生辰信息，我们将为您提供个性化的每日运势指引与决策参考。
                </p>
              </div>
              <EntryForm onComplete={handleProfileComplete} />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'home' && fortune && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-serif font-bold text-ink tracking-widest">万年历</h2>
                    <p className="text-ink/40 text-sm">欢迎回来，{profile.name}</p>
                  </div>
                  <FortuneCard fortune={fortune} />
                </div>
              )}

              {activeTab === 'divine' && (
                <Divination />
              )}

              {activeTab === 'match' && profile && (
                <Compatibility currentUser={profile} />
              )}

              {activeTab === 'profile' && (
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-ink text-white rounded-full mx-auto flex items-center justify-center text-4xl font-serif mb-4 shadow-xl">
                      {profile.name[0]}
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-ink">{profile.name}</h2>
                    <p className="text-ink/40 text-sm italic">“知命者，不怨天”</p>
                  </div>

                  <div className="bg-white/50 rounded-3xl p-6 space-y-4 border border-ink/5">
                    <div className="flex justify-between items-center py-2 border-b border-ink/5">
                      <span className="text-sm text-ink/40">出生地</span>
                      <span className="text-sm font-medium">{profile.birthPlace || '未填写'}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-ink/5">
                      <span className="text-sm text-ink/40">出生日期</span>
                      <span className="text-sm font-medium">{profile.birthDate} ({profile.isLunar ? '农历' : '公历'})</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-ink/5">
                      <span className="text-sm text-ink/40">出生时辰</span>
                      <span className="text-sm font-medium">{profile.birthHour}:00</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-sm text-ink/40">性别</span>
                      <span className="text-sm font-medium">{profile.gender === 'male' ? '乾 (男)' : '坤 (女)'}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button className="w-full flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-ink/5 hover:bg-white transition-colors">
                      <div className="flex items-center gap-3">
                        <History className="w-5 h-5 text-ink/40" />
                        <span className="text-sm">历史记录</span>
                      </div>
                      <span className="text-ink/20">→</span>
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-white/50 rounded-2xl border border-ink/5 hover:bg-white transition-colors">
                      <div className="flex items-center gap-3">
                        <Settings className="w-5 h-5 text-ink/40" />
                        <span className="text-sm">偏好设置</span>
                      </div>
                      <span className="text-ink/20">→</span>
                    </button>
                  </div>

                  <button 
                    onClick={clearData}
                    className="w-full py-4 text-rose-500 text-sm font-medium hover:bg-rose-50 rounded-2xl transition-colors"
                  >
                    重置生辰信息
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      {profile && (
        <nav className="fixed bottom-0 left-0 right-0 p-4 z-40">
          <div className="max-w-md mx-auto bg-ink/90 backdrop-blur-lg rounded-full p-2 flex justify-around items-center shadow-2xl border border-white/10">
            <button 
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-all ${
                activeTab === 'home' ? 'bg-white text-ink' : 'text-white/40'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">首页</span>
            </button>
            <button 
              onClick={() => setActiveTab('divine')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all ${
                activeTab === 'divine' ? 'bg-white text-ink' : 'text-white/40'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">问卜</span>
            </button>
            <button 
              onClick={() => setActiveTab('match')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-full transition-all ${
                activeTab === 'match' ? 'bg-white text-ink' : 'text-white/40'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">合盘</span>
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center gap-1 px-6 py-2 rounded-full transition-all ${
                activeTab === 'profile' ? 'bg-white text-ink' : 'text-white/40'
              }`}
            >
              <UserIcon className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-tighter">我的</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
