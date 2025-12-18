
import React, { useState } from 'react';
import { GameState, Player } from './types';
import { DRINKING_RULES, FESTIVE_AVATARS, SPECIAL_AVATARS } from './constants';
import SetupView from './components/SetupView';
import GameView from './components/GameView';
import CompleteView from './components/CompleteView';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('setup');
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [bgImage, setBgImage] = useState<string | null>(null);

  const startParty = (names: string[]) => {
    const shuffled = [...names]
      .sort(() => Math.random() - 0.5)
      .map((name, index) => {
        const normalizedName = name.trim();
        // Case-insensitive lookup for special avatars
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
    // Record action for the current player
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
    <div 
      className={`min-h-screen relative overflow-hidden transition-all duration-700 ${!bgImage ? 'bg-[#0a2e1a]' : ''}`}
      style={bgImage ? { 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.9)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {
        background: 'radial-gradient(circle at center, #1a472a 0%, #0d2b1a 100%)'
      }}
    >
      {/* Festive Overlay */}
      <div className="absolute inset-0 pointer-events-none snow-bg opacity-[0.05]"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-[-5%] left-[-5%] w-[40vw] h-[40vw] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] bg-red-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-8 md:py-16 flex flex-col items-center justify-center min-h-screen">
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

      <footer className="absolute bottom-6 left-0 right-0 text-center opacity-30 text-[10px] tracking-[0.4em] uppercase font-black text-white pointer-events-none">
        SidzRavioli • The Holiday Spirits Game • {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;
