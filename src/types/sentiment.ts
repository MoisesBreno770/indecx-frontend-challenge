export type SentimentItem = {
  _id: string;
  total: number;
  positivo: number;
  neutro: number;
  negativo: number;
  percentPositivo: number;
  percentNeutro: number;
  percentNegativo: number;
  originalWords: string[];
  normalizedWord: string;
};

export type BubbleNode = {
  x: number;
  y: number;
  r: number;
  item: SentimentItem;
  fx?: number | null;
  fy?: number | null;
};
