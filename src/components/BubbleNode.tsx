import React from "react";
import { PieChart, Pie, Cell, Label } from "recharts";
import { motion } from "framer-motion";
import type { BubbleNode as BubbleNodeType } from "../types/sentiment";
import { COLORS } from "../constants/colors";

interface BubbleNodeProps {
  node: BubbleNodeType;
  index: number;
  svgPointToScreen: (x: number, y: number) => { x: number; y: number };
  onHover: (x: number, y: number, item: BubbleNodeType["item"]) => void;
  onLeave: () => void;
}

export const BubbleNode: React.FC<BubbleNodeProps> = ({
  node,
  index,
  svgPointToScreen,
  onHover,
  onLeave,
}) => {
  const pos = { x: node.x, y: node.y, r: node.r * 2, item: node.item };
  const chartData = [
    { name: "Positivo", value: pos.item.percentPositivo },
    { name: "Neutro", value: pos.item.percentNeutro },
    { name: "Negativo", value: pos.item.percentNegativo },
  ];

  return (
    <motion.g
      initial={{ x: pos.x, y: pos.y }}
      animate={{
        x: [pos.x, pos.x + 6, pos.x, pos.x - 6, pos.x],
        y: [pos.y, pos.y + 6, pos.y, pos.y - 6, pos.y],
      }}
      transition={{
        duration: 6 + (index % 3),
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
      onMouseEnter={() => {
        const screenPos = svgPointToScreen(pos.x, pos.y);
        onHover(screenPos.x, screenPos.y - pos.r / 2 - 10, pos.item);
      }}
      onMouseLeave={onLeave}
      style={{ cursor: "pointer" }}
    >
      <foreignObject x={-pos.r / 2} y={-pos.r / 2} width={pos.r} height={pos.r}>
        <div
          style={{
            width: pos.r,
            height: pos.r,
            borderRadius: "100%",
            background: "white",
            boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PieChart width={pos.r} height={pos.r}>
            <Pie
              data={chartData}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={pos.r / 2.4}
              outerRadius={pos.r / 2}
              startAngle={90}
              endAngle={-270}
            >
              {COLORS.map((color, index) => (
                <Cell key={`cell-${index}`} fill={color} />
              ))}
              <Label
                value={pos.item._id}
                position="center"
                style={{
                  fontSize: Math.max(14, pos.r / 8),
                  fontWeight: "bold",
                  fill: "#444",
                }}
              />
            </Pie>
          </PieChart>
        </div>
      </foreignObject>
    </motion.g>
  );
};
