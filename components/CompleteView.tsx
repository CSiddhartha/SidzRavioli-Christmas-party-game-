
import React from 'react';
import { PartyPopper, RefreshCw, Trophy, Gift, Flame } from 'lucide-react';
import { Player } from '../types';

interface CompleteViewProps {
  players: Player[];
  onReset: () => void;
}

const CompleteView: React.FC<CompleteViewProps> = ({ players, onReset }) => {
  return (
    <div className="text-center animate-in fade-in zoom-in duration-1000 max-w-2xl w-full">
      <div className="mb-12 relative">
        <div className="absolute inset-0 bg-yellow-500 blur-[100px] opacity-10 animate-pulse"></div>
        <div className="relative bg-white/10 border border-white/20 rounded-[3rem] p-8 md:p-12 backdrop-blur-xl shadow-2xl">
          <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy size={48} className="text-yellow-500" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-2 italic tracking-tighter">Cheers!</h1>
          <p className="text-white/50 uppercase tracking-[0.4em] font-black text-[10px] mb-10">
            Game Summary • The Spirit History
          </p>
          
          {/* Action Summary List */}
          <div className="space-y-3 mb-12 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {players.map((player, idx) => (
              <div 
                key={player.id} 
                className="flex items-center justify-between bg-black/30 border border-white/5 p-4 rounded-2xl group hover:bg-black/40 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl grayscale group-hover:grayscale-0 transition-all">
                    {player.avatar}
                  </span>
                  <div className="text-left">
                    <p className="text-white font-bold text-lg leading-none mb-1">{player.name}</p>
                    <p className="text-[10px] text-white/30 uppercase font-black tracking-widest italic">
                      {player.rule?.name} Rule
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  {player.action === 'unwrap' ? (
                    <div className="flex items-center gap-2 bg-green-500/10 text-green-400 px-4 py-2 rounded-xl border border-green-500/20">
                      <Gift size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Unwrapped</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2 rounded-xl border border-red-500/20">
                      <Flame size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Stole</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-red-600 rounded-[2rem] mb-10 transform -rotate-1 hover:rotate-0 transition-transform cursor-pointer group shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <p className="text-[10px] uppercase font-black tracking-widest text-white/60 mb-1">The Final Spirit</p>
            <p className="text-xl font-bold leading-tight">Everyone finishes their drinks together!</p>
            <PartyPopper size={24} className="absolute -top-2 -right-2 text-white/40 group-hover:scale-125 group-hover:text-white transition-all" />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={onReset}
              className="flex items-center justify-center gap-2 bg-white text-black font-black py-4 px-10 rounded-2xl hover:bg-gray-200 transition-all shadow-xl active:scale-95"
            >
              <RefreshCw size={20} />
              PLAY AGAIN
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center gap-10 opacity-20">
        <span className="text-4xl animate-bounce" style={{ animationDelay: '0ms' }}>🍷</span>
        <span className="text-4xl animate-bounce" style={{ animationDelay: '200ms' }}>🎁</span>
        <span className="text-4xl animate-bounce" style={{ animationDelay: '400ms' }}>🎄</span>
        <span className="text-4xl animate-bounce" style={{ animationDelay: '600ms' }}>🍗</span>
      </div>
    </div>
  );
};

export default CompleteView;
