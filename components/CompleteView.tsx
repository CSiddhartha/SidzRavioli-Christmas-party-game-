
import React from 'react';
import { PartyPopper, RefreshCw, Trophy, Gift, Flame } from 'lucide-react';
import { Player } from '../types';

interface CompleteViewProps {
  players: Player[];
  onReset: () => void;
}

const CompleteView: React.FC<CompleteViewProps> = ({ players, onReset }) => {
  return (
    <div className="text-center animate-in fade-in zoom-in duration-1000 w-full max-w-[1400px]">
      <div className="mb-6 relative">
        <div className="absolute inset-0 bg-yellow-500 blur-[150px] opacity-10 animate-pulse"></div>
        <div className="relative bg-white/10 border border-white/20 rounded-[3.5rem] p-10 md:p-16 backdrop-blur-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Headline & Actions */}
          <div className="flex-[0.8] text-center lg:text-left">
            <div className="w-28 h-28 bg-yellow-400/20 rounded-[2.5rem] flex items-center justify-center mx-auto lg:mx-0 mb-10 ring-4 ring-yellow-400/10 animate-bounce">
              <Trophy size={64} className="text-yellow-400" />
            </div>
            <h1 className="text-8xl md:text-9xl font-display mb-4 tracking-normal leading-none text-white drop-shadow-2xl">
              FINISH!
            </h1>
            <p className="text-red-400 uppercase tracking-[0.4em] font-bold text-sm mb-12 holiday-font drop-shadow-md">
              The Spirits Have Settled 🍹
            </p>
            
            <div className="p-10 bg-gradient-to-br from-red-600 to-red-700 rounded-[3rem] mb-12 transform -rotate-2 hover:rotate-0 transition-all cursor-default group shadow-2xl relative overflow-hidden border-4 border-white/10">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <p className="text-xs holiday-font uppercase font-bold tracking-[0.3em] text-white/70 mb-3">One Last Drink</p>
              <p className="text-3xl font-display leading-tight text-white">Everyone finish your drinks!</p>
              <PartyPopper size={48} className="absolute -top-4 -right-4 text-white/30 group-hover:scale-125 group-hover:text-white transition-all rotate-12" />
            </div>

            <button 
              onClick={onReset}
              className="flex items-center justify-center gap-6 bg-white text-black font-display py-8 px-16 rounded-[2rem] hover:bg-gray-100 transition-all shadow-[0_25px_60px_-10px_rgba(255,255,255,0.4)] active:scale-95 group w-full lg:w-auto overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-black/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              <RefreshCw size={28} className="group-hover:rotate-180 transition-transform duration-1000 relative z-10" />
              <span className="text-2xl tracking-tight relative z-10">New Party</span>
            </button>
          </div>

          {/* Right: Summary List */}
          <div className="flex-1 w-full flex flex-col h-[550px]">
            <h3 className="text-sm holiday-font font-bold text-white/50 uppercase tracking-[0.4em] mb-8 text-center">Party History</h3>
            <div className="space-y-4 overflow-y-auto pr-6 custom-scrollbar flex-1 pb-4">
              {players.map((player) => (
                <div 
                  key={player.id} 
                  className="flex items-center justify-between bg-black/40 border border-white/5 p-6 rounded-[2.5rem] group hover:bg-black/60 transition-all border-l-8 border-l-transparent hover:border-l-red-500 shadow-lg"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-5xl drop-shadow-xl group-hover:scale-125 transition-all duration-300">
                      {player.avatar}
                    </span>
                    <div className="text-left">
                      <p className="text-white font-display text-2xl leading-none mb-2 tracking-wide">{player.name}</p>
                      <p className="text-xs text-white/40 uppercase font-bold tracking-widest italic holiday-font">
                        The {player.rule?.name}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    {player.action === 'unwrap' ? (
                      <div className="flex items-center gap-3 bg-green-500/10 text-green-400 px-6 py-3 rounded-2xl border border-green-500/20 shadow-inner group-hover:bg-green-500/20 transition-colors">
                        <Gift size={18} />
                        <span className="text-xs holiday-font font-bold uppercase tracking-[0.2em]">OPENED</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 bg-red-500/10 text-red-400 px-6 py-3 rounded-2xl border border-red-500/20 shadow-inner group-hover:bg-red-500/20 transition-colors">
                        <Flame size={18} />
                        <span className="text-xs holiday-font font-bold uppercase tracking-[0.2em]">STOLE</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center gap-16 mt-12 opacity-30">
        <span className="text-6xl animate-float" style={{ animationDelay: '0ms' }}>🍷</span>
        <span className="text-6xl animate-float" style={{ animationDelay: '200ms' }}>🎁</span>
        <span className="text-6xl animate-float" style={{ animationDelay: '400ms' }}>🦌</span>
        <span className="text-6xl animate-float" style={{ animationDelay: '600ms' }}>🌲</span>
      </div>
    </div>
  );
};

export default CompleteView;
