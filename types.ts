
export interface DrinkingRule {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  rule?: DrinkingRule;
  action?: 'unwrap' | 'steal';
}

export type GameState = 'setup' | 'playing' | 'complete';
