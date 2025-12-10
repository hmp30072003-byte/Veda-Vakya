export enum TopicCategory {
  ASTRONOMY = 'Astronomy (Jyotisha)',
  MATHEMATICS = 'Mathematics (Ganita)',
  COSMOLOGY = 'Cosmology (Srishti)',
  MEDICINE = 'Medicine (Ayurveda)',
  PHYSICS = 'Physics (Vaisheshika)',
  METALLURGY = 'Metallurgy (Rasashastra)',
  GENERAL_SCIENCE = 'General Science (Vijnana)'
}

export interface Sloka {
  category: TopicCategory;
  sanskrit: string;
  transliteration: string;
  meaning: string;
  scientificContext: string;
  modernRelevance: string;
  source: string;
}

export interface Scholar {
  name: string;
  period: string;
  field: string;
  contribution: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
