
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
    
    // Step 1: Start revealing content after a portion of the flip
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
    <div className="w-full flex flex-col items-center animate-in fade-in zoom-in-95 duration-700">
      {/* Header Info */}
      <div className="w-full max-w-sm flex items-center justify-between mb-10 px-4">
        <button 
          onClick={onReset}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white/30 hover:text-red-400 hover:bg-white/10 transition-all"
        >
          <RefreshCcw size={18} />
        </button>
        <div className="flex flex-col items-center">
          <div className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-2">
            Party Progress
          </div>
          <div className="flex gap-1.5">
            {Array.from({ length: totalPlayers }).map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-700 ${
                  i < playerIndex ? 'bg-red-500 w-3' : 
                  i === playerIndex ? 'bg-white w-8 shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-white/10 w-3'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="w-10 h-10 flex items-center justify-center font-black text-white/40 text-xs">
          {playerIndex + 1}/{totalPlayers}
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-sm aspect-[4/5] relative perspective-2000">
        <div 
          className={`w-full h-full transition-all duration-1000 transform-style-3d relative cursor-pointer ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{ transformStyle: 'preserve-3d' }}
          onClick={!isFlipped ? handleReveal : undefined}
        >
          {/* Back face (Mystery) */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-red-800 to-red-950 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.8)] border-[12px] border-white/5 flex flex-col items-center justify-center p-8 backface-hidden ring-1 ring-red-500/50"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
               <div className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-20"></div>
               <HelpCircle size={56} className="text-white/20" />
            </div>
            <h2 className="text-4xl font-bold mb-3 text-white drop-shadow-lg italic tracking-tight">Who's Next?</h2>
            <p className="text-[10px] text-white/30 font-black uppercase tracking-[0.5em]">Click to reveal the spirit</p>
          </div>

          {/* Front face (Player) */}
          <div 
            className={`absolute inset-0 bg-white rounded-[3rem] shadow-2xl p-10 flex flex-col items-center backface-hidden rotate-y-180 ring-8 ring-white transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0'}`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            {/* Player Info - Zoom Out Reveal */}
            <div className={`flex flex-col items-center w-full transition-all duration-1000 ease-out transform ${
              showContent ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[2.5] translate-y-20'
            }`}>
              <div className="text-7xl mb-4 drop-shadow-xl select-none animate-float">
                {currentPlayer.avatar}
              </div>
              <h2 className="text-4xl font-black text-red-900 mb-1 text-center truncate w-full tracking-tighter">
                {currentPlayer.name}
              </h2>
              <p className="text-[10px] text-red-500/50 font-black uppercase tracking-[0.3em] mb-6">
                Current Spirit
              </p>
            </div>
            
            {/* Rule Box - Zoom In Reveal (Delayed) */}
            <div className={`flex-1 w-full bg-red-50/80 rounded-[2rem] p-6 border-2 border-red-100 flex flex-col items-center justify-center text-center relative overflow-hidden group transition-all duration-700 ease-out transform ${
              showContent ? 'opacity-100 scale-100 delay-700' : 'opacity-0 scale-50'
            } ${showContent && !actionTaken ? 'ring-4 ring-yellow-400/30' : ''}`}>
              <div className="absolute top-[-20%] right-[-20%] text-6xl opacity-5 rotate-12 group-hover:scale-150 transition-transform">
                {currentPlayer.rule?.emoji}
              </div>
              <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{currentPlayer.rule?.emoji}</div>
              <h3 className="text-lg font-black text-red-800 mb-1 uppercase tracking-tight">{currentPlayer.rule?.name}</h3>
              <p className="text-sm text-red-700/70 leading-relaxed font-medium">
                {currentPlayer.rule?.description}
              </p>
            </div>

            {/* Action Indicators (reveal along with rule) */}
            <div className={`mt-8 flex gap-3 w-full transition-all duration-500 delay-1000 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
               <div className={`flex-1 flex flex-col items-center p-3 rounded-2xl transition-all border ${actionTaken === 'unwrap' ? 'bg-red-600 border-red-600 text-white scale-105 shadow-lg' : 'bg-gray-50 border-gray-100 text-gray-300'}`}>
                  <Gift size={18} />
                  <span className="text-[9px] font-black uppercase mt-1">Unwrapped</span>
               </div>
               <div className={`flex-1 flex flex-col items-center p-3 rounded-2xl transition-all border ${actionTaken === 'steal' ? 'bg-red-600 border-red-600 text-white scale-105 shadow-lg' : 'bg-gray-50 border-gray-100 text-gray-300'}`}>
                  <Flame size={18} />
                  <span className="text-[9px] font-black uppercase mt-1">Stolen</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Area */}
      <div className={`mt-12 transition-all duration-700 w-full max-w-sm space-y-4 px-4 ${showContent ? 'opacity-100 translate-y-0 delay-[1200ms]' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
        {!actionTaken ? (
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleAction('unwrap')}
              className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-3xl p-6 transition-all flex flex-col items-center gap-2 group hover:scale-[1.02] active:scale-95"
            >
              <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center group-hover:rotate-12 transition-transform shadow-inner">
                <Gift className="text-green-400" />
              </div>
              <span className="font-black text-sm text-white/90">UN