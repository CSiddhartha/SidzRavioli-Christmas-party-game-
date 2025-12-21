
import React, { useState, useRef, useEffect } from 'react';
import { Player } from '../types';
import { RefreshCcw, Gift, ArrowRight, HelpCircle, Flame, Wine } from 'lucide-react';

interface GameViewProps {
  currentPlayer: Player;
  playerIndex: number;
  totalPlayers: number;
  onNext: (action: 'unwrap' | 'steal') => void;
  onReset: () => void;
}

const GameView: React.FC<GameViewProps> = ({ 
  currentPlayer, 
  playerIndex, 
  totalPlayers, 
  onNext, 
  onReset 
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [actionTaken, setActionTaken] = useState<'unwrap' | 'steal' | null>(null);
  
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  const playSound = (type: 'reveal' | 'unwrap' | 'steal' | 'complete' | 'ding') => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    switch (type) {
      case 'reveal':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.5);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.2, now + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
        break;
      case 'ding':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      case 'unwrap':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      case 'steal':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.3);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      case 'complete':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(1108.73, now + 0.1);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.4);
        break;
    }
  };

  const handleReveal = () => {
    setIsFlipped(true);
    playSound('reveal');
    setTimeout(() => {
      setShowContent(true);
      playSound('ding');
    }, 600);
  };

  const handleAction = (type: 'unwrap' | 'steal') => {
    setActionTaken(type);
    playSound(type);
  };

  const handleComplete = () => {
    if (actionTaken) {
      playSound('complete');
      onNext(actionTaken);
    }
  };

  return (
    <div className="w-full h-full flex flex-col animate-in fade-in zoom-in-95 duration-700 overflow-hidden py-4">
      {/* Top Bar */}
      <div className="w-full flex items-center justify-between mb-6 px-6">
        <button 
          onClick={onReset}
          className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/10 text-white/40 hover:text-red-400 hover:bg-white/20 transition-all border border-white/10 shadow-lg backdrop-blur-md"
        >
          <RefreshCcw size={24} />
        </button>
        <div className="flex flex-col items-center">
          <div className="text-xs holiday-font font-bold text-white/60 uppercase tracking-[0.3em] mb-4">
            Party Progress
          </div>
          <div className="flex gap-3">
            {Array.from({ length: totalPlayers }).map((_, i) => (
              <div 
                key={i} 
                className={`h-2.5 rounded-full transition-all duration-700 ${
                  i < playerIndex ? 'bg-red-500 w-5' : 
                  i === playerIndex ? 'bg-white w-16 shadow-[0_0_25px_rgba(255,255,255,0.9)]' : 'bg-white/10 w-5'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="w-14 h-14 flex items-center justify-center font-bold text-white/60 text-lg holiday-font border border-white/10 rounded-2xl bg-white/5 shadow-lg backdrop-blur-md">
          {playerIndex + 1}<span className="text-[10px] mx-1 text-white/20">/</span>{totalPlayers}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 max-h-full">
        {/* Left/Middle: The Card */}
        <div className="w-full max-w-[400px] lg:max-w-[480px] aspect-[4/5] relative perspective-2000 shrink-0">
          <div 
            className={`w-full h-full transition-all duration-1000 transform-style-3d relative cursor-pointer group/card ${
              isFlipped ? 'rotate-y-180' : 'hover:scale-105'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
            onClick={!isFlipped ? handleReveal : undefined}
          >
            {/* Back face (Mystery) */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-red-700 to-red-950 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border-[12px] border-white/10 flex flex-col items-center justify-center p-10 backface-hidden ring-4 ring-red-500/30"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <div className="w-44 h-44 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-10 relative">
                 <div className="absolute inset-0 rounded-full border-4 border-white/10 animate-ping opacity-20"></div>
                 <HelpCircle size={80} className="text-white/20 group-hover/card:scale-110 transition-transform duration-500" />
              </div>
              <h2 className="text-5xl font-display mb-4 text-white tracking-wide text-center">Mystery Turn</h2>
              <p className="text-xs holiday-font text-white/40 font-bold uppercase tracking-[0.4em] animate-pulse">Tap to Reveal</p>
            </div>

            {/* Front face (Player) */}
            <div 
              className={`absolute inset-0 bg-white rounded-[3rem] shadow-2xl p-8 flex flex-col items-center backface-hidden rotate-y-180 ring-[12px] ring-white transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <div className={`flex flex-col items-center w-full transition-all duration-1000 ease-out transform ${
                showContent ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[1.5] translate-y-20'
              }`}>
                <div className="text-8xl mb-4 drop-shadow-2xl select-none animate-float p-4">
                  {currentPlayer.avatar}
                </div>
                <h2 className="text-5xl font-display text-red-700 mb-1 text-center truncate w-full tracking-normal">
                  {currentPlayer.name}
                </h2>
                <p className="text-[12px] text-red-400 font-bold uppercase tracking-[0.3em] mb-6 holiday-font">
                  It's Your Turn!
                </p>
              </div>
              
              <div className={`flex-1 w-full bg-gray-50 rounded-[2.5rem] p-8 border-2 border-gray-100 flex flex-col items-center justify-center text-center relative overflow-hidden group/rule transition-all duration-700 ease-out transform ${
                showContent ? 'opacity-100 scale-100 delay-500' : 'opacity-0 scale-75'
              } ${showContent && !actionTaken ? 'ring-4 ring-yellow-400/20' : ''}`}>
                <div className="absolute top-[-10%] right-[-10%] text-9xl opacity-[0.04] rotate-12 group-hover/rule:scale-125 transition-transform duration-700">
                  {currentPlayer.rule?.emoji}
                </div>
                <div className="text-6xl mb-4 transform group-hover/rule:scale-110 transition-transform drop-shadow-lg">{currentPlayer.rule?.emoji}</div>
                <h3 className="text-2xl font-display text-gray-800 mb-2 uppercase tracking-tight">{currentPlayer.rule?.name}</h3>
                <p className="text-lg text-gray-600 leading-relaxed font-semibold">
                  "{currentPlayer.rule?.description}"
                </p>
              </div>

              <div className={`mt-8 flex gap-4 w-full transition-all duration-500 delay-[800ms] ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                 <div className={`flex-1 flex flex-col items-center p-4 rounded-2xl transition-all border-2 ${actionTaken === 'unwrap' ? 'bg-green-500 border-green-500 text-white scale-105 shadow-xl' : 'bg-gray-100 border-transparent text-gray-300'}`}>
                    <Gift size={24} />
                    <span className="text-[10px] holiday-font font-bold uppercase mt-2 tracking-widest">Unwrapped</span>
                 </div>
                 <div className={`flex-1 flex flex-col items-center p-4 rounded-2xl transition-all border-2 ${actionTaken === 'steal' ? 'bg-red-500 border-red-500 text-white scale-105 shadow-xl' : 'bg-gray-100 border-transparent text-gray-300'}`}>
                    <Flame size={24} />
                    <span className="text-[10px] holiday-font font-bold uppercase mt-2 tracking-widest">Stolen</span>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Area: Controls */}
        <div className={`flex-1 w-full flex flex-col justify-center items-center lg:items-start transition-all duration-1000 ${showContent ? 'opacity-100 translate-x-0 delay-[1000ms]' : 'opacity-0 translate-x-20 pointer-events-none'}`}>
          <div className="mb-12 hidden lg:block">
            <h2 className="text-6xl text-white font-display mb-4">You're Up,</h2>
            <h2 className="text-6xl text-yellow-400 font-display uppercase tracking-wider drop-shadow-xl">{currentPlayer.name}!</h2>
          </div>

          {!actionTaken ? (
            <div className="grid grid-cols-2 gap-6 w-full max-w-[550px]">
              <button 
                onClick={() => handleAction('unwrap')}
                className="bg-white/10 hover:bg-white/20 border-2 border-white/10 rounded-[2.5rem] p-10 transition-all flex flex-col items-center gap-5 group hover:scale-[1.05] active:scale-95 shadow-2xl backdrop-blur-xl"
              >
                <div className="w-24 h-24 rounded-[2rem] bg-green-500/20 flex items-center justify-center group-hover:rotate-6 transition-transform shadow-inner ring-4 ring-green-500/10">
                  <Gift size={48} className="text-green-400" />
                </div>
                <div className="text-center">
                  <span className="font-display text-2xl text-white block tracking-wide">UNWRAP</span>
                  <span className="text-xs text-white/40 font-bold uppercase tracking-[0.3em] holiday-font mt-2 block">1 Sip</span>
                </div>
              </button>
              <button 
                onClick={() => handleAction('steal')}
                className="bg-white/10 hover:bg-white/20 border-2 border-white/10 rounded-[2.5rem] p-10 transition-all flex flex-col items-center gap-5 group hover:scale-[1.05] active:scale-95 shadow-2xl backdrop-blur-xl"
              >
                <div className="w-24 h-24 rounded-[2rem] bg-red-500/20 flex items-center justify-center group-hover:-rotate-6 transition-transform shadow-inner ring-4 ring-red-500/10">
                  <Flame size={48} className="text-red-400" />
                </div>
                <div className="text-center">
                  <span className="font-display text-2xl text-white block tracking-wide">STEAL</span>
                  <span className="text-xs text-white/40 font-bold uppercase tracking-[0.3em] holiday-font mt-2 block">2 Sips</span>
                </div>
              </button>
            </div>
          ) : (
            <div className="w-full max-w-[550px] flex flex-col gap-8">
               <button 
                onClick={handleComplete}
                className="w-full bg-white text-black font-display py-12 rounded-[2.5rem] shadow-[0_30px_70px_-15px_rgba(255,255,255,0.4)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-8 group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-red-500/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                <span className="text-4xl tracking-tight relative z-10">Next Guest!</span>
                <ArrowRight size={44} className="group-hover:translate-x-4 transition-transform relative z-10" />
              </button>
              
              {actionTaken === 'steal' && (
                <div className="flex items-center justify-center lg:justify-start gap-4 text-red-400 text-base font-bold uppercase tracking-[0.4em] animate-pulse holiday-font">
                  <Wine size={24} /> Pity Sip for the Victim!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameView;
