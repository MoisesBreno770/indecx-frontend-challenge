import sentimentData from "../data/sentiment_data_json.json";

export const sizeScale = (total: number) => {
  const maxTotal = Math.max(...sentimentData.map((d) => d.total));
  return Math.max(200, (total / maxTotal) * 300);
};
