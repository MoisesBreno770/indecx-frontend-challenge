import React from "react";
import type { SentimentItem } from "../types/sentiment";

interface TooltipProps {
  x: number;
  y: number;
  item: SentimentItem;
}

export const Tooltip: React.FC<TooltipProps> = ({ x, y, item }) => {
  return (
    <div
      className="absolute bg-black text-white text-sm p-3 rounded-lg shadow-lg pointer-events-none opacity-90"
      style={{
        top: y - 80,
        left: x - 80,
      }}
    >
      <p className="font-semibold">{item._id}</p>
      <p>Positivo: {item.percentPositivo.toFixed(0)}%</p>
      <p>Neutro: {item.percentNeutro.toFixed(0)}%</p>
      <p>Negativo: {item.percentNegativo.toFixed(0)}%</p>

      <div
        style={{
          position: "absolute",
          bottom: -8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderTop: "8px solid black",
        }}
      />
    </div>
  );
};
