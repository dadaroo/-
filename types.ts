
export enum Animal {
  BENGAL_TIGER = 'BENGAL_TIGER',
  GREEN_SEA_TURTLE = 'GREEN_SEA_TURTLE',
  DESERT_LIZARD = 'DESERT_LIZARD',
  ASIATIC_BLACK_BEAR = 'ASIATIC_BLACK_BEAR',
  STOAT = 'STOAT',
  EMPEROR_PENGUIN = 'EMPEROR_PENGUIN',
  KOALA = 'KOALA',
}

export interface Answer {
  text: string;
  types: Animal[];
}

export interface Question {
  text: string;
  answers: Answer[];
}

export interface AnimalResult {
  name: string;
  emoji: string;
  motto: string;
  details: string[];
  imageUrl: string;
}