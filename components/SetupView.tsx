
import React, { useState, useEffect } from 'react';
import { Camera, Play, Users, Sparkles, Edit3, X, Check } from 'lucide-react';
import { SPECIAL_AVATARS, FESTIVE_AVATARS } from '../constants';

interface SetupViewProps {
  onStart: (names: string[]) => void;
  onBgChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  bgImage: string | null;
}

const DEFAULT_GANG = ["Sid", "Ravali", "Smruthika", "Suyash", "Yashashree", "Shivani", "Nehal"];

const SetupView: React.FC<SetupViewProps> = ({ onStart, onBgChange, bgImage }) => {
  const [namesInput, setNamesInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setNamesInput(DEFAULT_GANG.join('\n'));
  }, []);

  const getPlayerList = () => {
    return namesInput
      .split('\n')
      .map(n => n.trim())
      .filter(n => n.length > 0);
  };

  const players = getPlayerList();

  const handleStart = () => {
    if (players.length > 0) {
      onStart(players);
    }
  };

  const getAvatarForName = (name: string, index: number) => {
    const avatarKey = Object.keys(SPECIAL_AVATARS).find(
      k => k.toLowerCase() === name.toLowerCase()
    );
    return avatarKey ? SPECIAL_AVATARS[avatarKey] : FESTIVE_AVATARS[index % FESTIVE_AVATARS.length];
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[90vh] py-2 animate-in fade-in slide-in-from-bottom-16 duration-[2500ms] ease-out">
      {/* Name Editor Overlay */}
      {isEditing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-700">
          <div className="bg-[#0a2e1a] border border-white/20 w-full max-w-xl rounded-[3.5rem] p-8 md:p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] flex flex-col gap-6 relative ring-1 ring-white/10">
            <button 
              onClick={() => setIsEditing(false)}
              className="absolute top-10 right-10 text-white/40 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
            
            <div className="mb-2">
              <h2 className="text-4xl font-display text-white mb-2">Guest List</h2>
              <p className="text-xs holiday-font text-white/40 font-bold uppercase tracking-widest">Add names line by line to summon spirits</p>
            </div>

            <textarea
              className="w-full h-[300px] bg-black/40 border border-white/10 rounded-[2.5rem] p-8 text-white placeholder:text-gray-700 focus:ring-4 focus:ring-red-600/20 focus:outline-none transition-all text-xl font-medium shadow-inner resize-none custom-scrollbar"
              placeholder="Type names here..."
              value={namesInput}
              onChange={(e) => setNamesInput(e.target.value)}
              autoFocus
            />

            <button
              onClick={() => setIsEditing(false)}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-display text-2xl py-6 rounded-3xl transition-all shadow-xl flex items-center justify-center gap-4 group"
            >
              <Check size={28} className="group-hover:scale-110 transition-transform" />
              Save Guest List
            </button>
          </div>
        </div>
      )}

      {/* Header - Single Line Force */}
      <div className="text-center mb-6 relative w-full px-4">
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display mb-2 drop-shadow-[0_10px_40px_rgba(0,0,0,0.9)] tracking-tight leading-tight whitespace-nowrap overflow-hidden text-ellipsis px-4">
          <span className="text-red-600">SidzRavioli's</span> <span className="text-white">White Elephant</span> <span className="text-green-500">Party</span>
        </h1>
        <div className="flex items-center justify-center gap-6">
          <div className="h-[2px] w-12 md:w-24 bg-gradient-to-r from-transparent to-red-600 rounded-full opacity-70"></div>
          <p className="text-yellow-400 holiday-font font-bold tracking-[0.3em] md:tracking-[0.5em] uppercase text-[10px] md:text-sm drop-shadow-lg">
            Unwrap the Chaos! 🎁
          </p>
          <div className="h-[2px] w-12 md:w-24 bg-gradient-to-l from-transparent to-green-600 rounded-full opacity-70"></div>
        </div>
      </div>

      {/* Main Container - Optimized for fit-to-screen */}
      <div className="bg-black/50 backdrop-blur-3xl border border-white/10 p-6 md:p-10 rounded-[4rem] shadow-2xl flex flex-col gap-6 w-full relative overflow-hidden ring-1 ring-white/10">
        
        {/* Actions Row - Prominent Menu Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-top-4 duration-1000 delay-700 fill-mode-both">
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-4 bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 rounded-2xl px-8 py-4 transition-all text-sm font-bold text-red-100 holiday-font tracking-widest uppercase shadow-xl group"
          >
            <Edit3 size={20} className="text-red-400 group-hover:rotate-12 transition-transform" />
            Edit who's playing
          </button>

          <label className="cursor-pointer">
            <div className="flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl px-8 py-4 transition-all text-sm font-bold text-white/80 holiday-font tracking-widest uppercase group">
              <Camera size={20} className="text-green-400 group-hover:scale-110 transition-transform" />
              Change Atmosphere
            </div>
            <input type="file" accept="image/*" className="hidden" onChange={onBgChange} />
          </label>
        </div>

        {/* Character Preview Grid - Center Aligned & Scrollable Area */}
        <div className="relative">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-5 overflow-y-auto max-h-[40vh] px-4 py-6 custom-scrollbar justify-items-center content-center items-center">
            {players.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center py-24 text-white/20 italic">
                <Users size={64} className="mb-6 opacity-10 animate-pulse" />
                <p className="holiday-font text-xl">Your guest list is currently empty...</p>
              </div>
            ) : (
              players.map((name, i) => (
                <div 
                  key={i} 
                  style={{ animationDelay: `${(i * 200) + 1000}ms` }}
                  className="flex flex-col items-center justify-center gap-3 bg-white/5 p-5 rounded-[2.5rem] border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group shadow-2xl text-center w-full max-w-[150px] aspect-square transform hover:scale-110 animate-in fade-in zoom-in slide-in-from-top-8 duration-1000 fill-mode-both"
                >
                  <div className="text-5xl md:text-6xl group-hover:scale-110 transition-transform select-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] duration-300">
                    {getAvatarForName(name, i)}
                  </div>
                  <div className="overflow-hidden w-full px-1">
                    <p className="text-base md:text-xl font-bold text-white truncate holiday-font leading-tight drop-shadow-xl">
                      {name}
                    </p>
                    <p className="text-[9px] text-white/30 uppercase font-black tracking-[0.2em] mt-1 italic">#{i + 1}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          {/* Subtle bottom fade for scrolling */}
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/30 to-transparent pointer-events-none rounded-b-[3rem]"></div>
        </div>

        {/* Footer Action - Start Game */}
        <div className="flex flex-col gap-6 items-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-[2500ms] fill-mode-both">
          <div className="flex items-center gap-4 px-8 py-3.5 bg-yellow-400/5 border border-yellow-400/10 rounded-2xl max-w-2xl text-center">
            <Sparkles size={20} className="text-yellow-400 animate-pulse shrink-0" />
            <p className="text-xs text-white/60 leading-tight font-medium holiday-font tracking-widest">
              Ready to unwrap? <span className="text-green-400 font-bold">UNWRAP = 1 SIP</span> • <span className="text-red-400 font-bold">STEAL = 2 SIPS</span>
            </p>
          </div>

          <button
            onClick={handleStart}
            disabled={players.length === 0}
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-800/50 disabled:text-white/20 disabled:cursor-not-allowed text-white font-display text-4xl md:text-5xl py-7 rounded-[3rem] transition-all shadow-[0_30px_60px_-15px_rgba(22,163,74,0.5)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-6 group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="tracking-tighter uppercase drop-shadow-2xl">Start the Party!</span>
            <Play size={44} className="fill-current group-hover:translate-x-2 transition-transform drop-shadow-2xl" />
          </button>
        </div>

      </div>
      
      {/* Decorative Accents - Scaled down for screen fit */}
      <div className="mt-6 flex gap-10 opacity-30 pointer-events-none animate-in fade-in duration-[4000ms] delay-[1500ms] fill-mode-both">
        <span className="text-3xl animate-float" style={{ animationDelay: '0s' }}>🎅</span>
        <span className="text-3xl animate-float" style={{ animationDelay: '1s' }}>🥂</span>
        <span className="text-3xl animate-float" style={{ animationDelay: '2s' }}>🎄</span>
      </div>
    </div>
  );
};

export default SetupView;
