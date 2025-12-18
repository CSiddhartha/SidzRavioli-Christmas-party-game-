
import React, { useState, useEffect } from 'react';
import { Camera, Play, Users, Sparkles, UserCircle } from 'lucide-react';
import { SPECIAL_AVATARS, FESTIVE_AVATARS } from '../constants';

interface SetupViewProps {
  onStart: (names: string[]) => void;
  onBgChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  bgImage: string | null;
}

const DEFAULT_GANG = ["Sid", "Ravali", "Smruthika", "Suyash", "Yashashree", "Shivani", "Nehal"];

const SetupView: React.FC<SetupViewProps> = ({ onStart, onBgChange, bgImage }) => {
  const [namesInput, setNamesInput] = useState('');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="w-full animate-in fade-in slide-in-from-bottom-10 duration-1000 max-w-4xl">
      <div className="text-center mb-10 relative">
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-30 pointer-events-none">
          <Sparkles size={100} className="text-yellow-400 animate-pulse" />
        </div>
        <h1 className="text-7xl md:text-9xl font-bold mb-4 text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] italic tracking-tight">
          Holiday Spirits
        </h1>
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-red-600/50"></div>
          <p className="text-red-500 font-black tracking-[0.5em] uppercase text-xs md:text-sm drop-shadow-lg">
            SidzRavioli's Gift Exchange
          </p>
          <div className="h-px w-12 bg-red-600/50"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 rounded-[3rem] shadow-2xl ring-1 ring-white/10 h-full flex flex-col">
          <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
            <div className="space-y-3 flex-1 flex flex-col">
              <label className="flex items-center gap-2 text-[10px] font-black text-white/40 uppercase tracking-[0.3em]">
                <Users size={14} className="text-red-500" />
                Guest List (One Per Line)
              </label>
              <textarea
                className="w-full flex-1 bg-black/50 border border-white/10 rounded-[2rem] p-6 text-white placeholder:text-gray-700 focus:ring-2 focus:ring-red-500/30 focus:outline-none transition-all min-h-[300px] resize-none text-lg font-medium shadow-inner"
                placeholder="Paste names here..."
                value={namesInput}
                onChange={(e) => setNamesInput(e.target.value)}
              />
              <div className="flex justify-between items-center px-2">
                <span className="text-[10px] text-white/30 font-bold uppercase italic">
                  {players.length} Spirits Registered
                </span>
                <button 
                  type="button" 
                  onClick={() => setNamesInput('')}
                  className="text-[10px] text-red-500/50 hover:text-red-500 font-black uppercase transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex-1 cursor-pointer group">
                <div className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 transition-all text-xs font-black text-white/60">
                  <Camera size={16} className="text-red-500" />
                  <span>{bgImage ? 'Change Image' : 'Set Background'}</span>
                </div>
                <input type="file" accept="image/*" className="hidden" onChange={onBgChange} />
              </label>

              <button
                type="submit"
                disabled={players.length === 0}
                className="flex-[1.5] bg-red-600 hover:bg-red-500 disabled:bg-gray-800 disabled:text-white/10 disabled:cursor-not-allowed text-white font-black text-lg py-4 px-8 rounded-2xl transition-all shadow-xl hover:shadow-red-600/20 flex items-center justify-center gap-3 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <span>LET'S GO!</span>
                <Play size={20} className="fill-current group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Avatar Preview */}
        <div className="bg-black/40 backdrop-blur-3xl border border-white/5 p-8 rounded-[3rem] h-full overflow-hidden flex flex-col">
          <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
            <UserCircle size={14} className="text-yellow-500" />
            Funny Avatar Preview
          </h3>
          
          <div className="grid grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
            {players.length === 0 ? (
              <div className="col-span-2 flex flex-col items-center justify-center py-20 text-white/20 italic">
                <Users size={48} className="mb-4 opacity-10" />
                <p>Type some names to see avatars...</p>
              </div>
            ) : (
              players.map((name, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/10 transition-all group">
                  <div className="text-3xl group-hover:scale-110 transition-transform select-none">
                    {getAvatarForName(name, i)}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-bold text-white truncate">{name}</p>
                    <p className="text-[8px] text-white/30 uppercase font-black tracking-widest">Player {i + 1}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 p-4 bg-red-900/20 border border-red-500/10 rounded-2xl">
            <div className="flex gap-3">
              <div className="w-1 bg-red-600 rounded-full"></div>
              <p className="text-[11px] text-white/60 leading-relaxed italic">
                Wait for all names to show up before starting. The order will be shuffled!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetupView;
