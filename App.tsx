
import React, { useState } from 'react';
import { GameState, Player } from './types';
import { DRINKING_RULES, FESTIVE_AVATARS, SPECIAL_AVATARS } from './constants';
import SetupView from './components/SetupView';
import GameView from './components/GameView';
import CompleteView from './components/CompleteView';

// High-quality cozy holiday interior background matching the user's uploaded scene
const DEFAULT_BG = "https://images.unsplash.com/photo-1544273677-c433136021d4?q=80&w=2070";

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('setup');
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [bgImage, setBgImage] = useState<string | null>(DEFAULT_BG);

  const startParty = (names: string[]) => {
    const shuffled = [...names]
      .sort(() => Math.random() - 0.5)
      .map((name, index) => {
        const normalizedName = name.trim();
        const avatarKey = Object.keys(SPECIAL_AVATARS).find(
          k => k.toLowerCase() === normalizedName.toLowerCase()
        );
        
        const avatar = avatarKey 
          ? SPECIAL_AVATARS[avatarKey] 
          : FESTIVE_AVATARS[index % FESTIVE_AVATARS.length];
        
        return {
          id: `p-${index}-${Date.now()}`,
          name: normalizedName,
          avatar,
          rule: DRINKING_RULES[Math.floor(Math.random() * DRINKING_RULES.length)]
        };
      });
    
    setPlayers(shuffled);
    setCurrentPlayerIndex(0);
    setGameState('playing');
  };

  const handleNextTurn = (action: 'unwrap' | 'steal') => {
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex].action = action;
    setPlayers(updatedPlayers);

    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
    } else {
      setGameState('complete');
    }
  };

  const resetGame = () => {
    setGameState('setup');
    setPlayers([]);
    setCurrentPlayerIndex(0);
  };

  const handleBgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBgImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-700 flex flex-col bg-[#051a0e]">
      {/* 40% Transparent Background Layer (60% Opacity) */}
      <div 
        className="absolute inset-0 z-0 transition-all duration-1000"
        style={bgImage ? { 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.8)), url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.8
        } : {
          background: 'radial-gradient(circle at center, #2d5a3f 0%, #0a2e1a 100%)',
          opacity: 1
        }}
      />

      {/* Overlays and Snow */}
      <div className="absolute inset-0 pointer-events-none z-10 snow-bg opacity-[0.15]"></div>
      
      {/* Dynamic Festive Glows */}
      <div className="absolute top-[-5%] left-[-5%] w-[60vw] h-[60vw] bg-yellow-400/10 rounded-full blur-[150px] pointer-events-none animate-pulse z-10"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[60vw] h-[60vw] bg-red-600/10 rounded-full blur-[180px] pointer-events-none z-10"></div>

      <main className="relative z-20 w-full max-w-[1700px] mx-auto px-4 py-4 md:px-8 flex flex-col items-center justify-center flex-1">
        {gameState === 'setup' && (
          <SetupView 
            onStart={startParty} 
            onBgChange={handleBgChange} 
            bgImage={bgImage} 
          />
        )}
        
        {gameState === 'playing' && (
          <GameView 
            key={players[currentPlayerIndex].id}
            currentPlayer={players[currentPlayerIndex]}
            playerIndex={currentPlayerIndex}
            totalPlayers={players.length}
            onNext={handleNextTurn}
            onReset={resetGame}
          />
        )}

        {gameState === 'complete' && (
          <CompleteView players={players} onReset={resetGame} />
        )}
      </main>

      <footer className="relative z-20 py-2 text-center opacity-40 text-[9px] tracking-[0.4em] uppercase font-black text-white pointer-events-none">
        SidzRavioli • White Elephant Party • {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
