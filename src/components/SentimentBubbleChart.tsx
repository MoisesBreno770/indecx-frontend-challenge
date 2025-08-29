import React, { useEffect, useState, useRef } from "react";
import { forceSimulation, forceCollide, forceManyBody } from "d3-force";
import sentimentData from "../data/sentiment_data_json.json";
import type { BubbleNode, SentimentItem } from "../types/sentiment";
import { sizeScale } from "../utils/sizeScale";
import { BubbleNode as BubbleNodeComponent } from "./BubbleNode";
import { Tooltip } from "./Tooltip";

export const SentimentBubbleChart: React.FC = () => {
  const [nodes, setNodes] = useState<BubbleNode[]>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!sentimentData.length) return;

    const maxTotal = Math.max(...sentimentData.map((d) => d.total));
    const centerItem = sentimentData.find((d) => d.total === maxTotal)!;

    const initialNodes: BubbleNode[] = sentimentData.map((item) => {
      const r = sizeScale(item.total) / 2;
      if (item._id === centerItem._id) {
        return { x: 0, y: 0, r, item, fx: 0, fy: 0 };
      }
      return {
        x: Math.random() * 800 - 400,
        y: Math.random() * 800 - 400,
        r,
        item,
        fx: null,
        fy: null,
      };
    });

    const simulation = forceSimulation<BubbleNode>(initialNodes)
      .force(
        "charge",
        forceManyBody()
          .strength(-30)
          .distanceMax(500)
      )
      .force(
        "collide",
        forceCollide<BubbleNode>().radius((d) => d.r + 8)
      )
      .stop();

    for (let i = 0; i < 300; i++) simulation.tick();

    setNodes([...initialNodes]);
  }, []);

  const svgPointToScreen = (x: number, y: number) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const pt = svgRef.current.createSVGPoint();
    pt.x = x;
    pt.y = y;
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    return pt.matrixTransform(ctm);
  };

  const [tooltip, setTooltip] = useState<{ x: number; y: number; item: SentimentItem | null }>({
    x: 0,
    y: 0,
    item: null,
  });

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <svg ref={svgRef} width="100%" height="100%" viewBox="-600 -600 1400 1400">
        {nodes.map((node, i) => (
          <BubbleNodeComponent
            key={node.item._id}
            node={node}
            index={i}
            svgPointToScreen={svgPointToScreen}
            onHover={(x, y, item) => setTooltip({ x, y, item })}
            onLeave={() => setTooltip({ x: 0, y: 0, item: null })}
          />
        ))}
      </svg>

      {tooltip.item && <Tooltip x={tooltip.x} y={tooltip.y} item={tooltip.item} />}
    </div>
  );
};
