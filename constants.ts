
import { DrinkingRule } from './types';

export const FESTIVE_AVATARS = [
  "🎅", "🤶", "🦌", "⛄", "🎄", "🎁", "🍪", "🥛", "🧣", "🧤", 
  "🔔", "🕯️", "🧁", "🧸", "🐧", "🐻‍❄️", "🧊", "🪵", "✨", "🍷"
];

// Mapping specific names to "funny" custom avatars for the gang
export const SPECIAL_AVATARS: Record<string, string> = {
  "Sid": "🤵‍♂️🍷", // The Host / Sommelier
  "Ravali": "👑✨", // The Queen of Spirits
  "Smruthika": "🎨🍭", // The Creative Elf
  "Suyash": "🎧🕺", // The Party Animal Rudolph
  "Yashashree": "🧣📚", // The Cozy Scholar
  "Shivani": "💅🎁", // The Gift Guru
  "Nehal": "🏃‍♂️🧊"  // The Chill Runner
};

export const DRINKING_RULES: DrinkingRule[] = [
  {
    id: 'wrapped',
    name: 'Wrapped',
    emoji: '🎁',
    description: 'Standard turn. Take 1 sip if you open a new gift.'
  },
  {
    id: 'thief',
    name: 'Thief',
    emoji: '😈',
    description: 'Standard theft. Take 2 sips if you steal a gift.'
  },
  {
    id: 'social',
    name: 'Social',
    emoji: '🍻',
    description: 'Everyone in the room takes a drink! Cheers!'
  },
  {
    id: 'buddy',
    name: 'Buddy System',
    emoji: '👯',
    description: 'Pick a Drinking Buddy. For this turn, if you drink, they drink!'
  },
  {
    id: 'pity',
    name: 'Pity Party',
    emoji: '😢',
    description: 'If you get stolen from later, you deserve a pity drink immediately.'
  },
  {
    id: 'speech',
    name: 'Speech',
    emoji: '🎤',
    description: 'Make a short festive toast before touching a gift. Refuse? 3 sips.'
  },
  {
    id: 'psychic',
    name: 'Psychic',
    emoji: '🧐',
    description: 'Guess what is inside a wrapped gift before opening. Wrong? Take a sip.'
  },
  {
    id: 'classy',
    name: 'Classy',
    emoji: '🎩',
    description: 'Keep your pinky finger extended while holding your drink/gift this turn.'
  },
  {
    id: 'judge',
    name: 'Judge',
    emoji: '⚖️',
    description: 'Point to whoever has the best gift currently opened. They drink.'
  },
  {
    id: 'paparazzi',
    name: 'Paparazzi',
    emoji: '📸',
    description: 'Take a selfie with your gift (or the group) or finish your drink.'
  }
];

export const HOLIDAY_PHRASES = [
  "Merry Chaos!",
  "Ho Ho Holy Sips!",
  "Naughty or Nice?",
  "Unwrap the Spirits",
  "Sid's Secret Stash"
];
