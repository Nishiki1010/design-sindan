"use client";

import { motion } from "framer-motion";

type AxisItem = {
  labelLeft: string;
  labelRight: string;
  value: number; // -100 to 100
};

type Props = {
  axes: AxisItem[];
};

export default function BrandAxis({ axes }: Props) {
  return (
    <div className="space-y-5">
      {axes.map((axis, i) => {
        const position = ((axis.value + 100) / 200) * 100;
        return (
          <div key={i}>
            <div className="flex justify-between text-xs text-gray-500 mb-1.5">
              <span>{axis.labelLeft}</span>
              <span>{axis.labelRight}</span>
            </div>
            <div className="relative h-2 bg-surface-dark rounded-full">
              <motion.div
                initial={{ left: "50%" }}
                animate={{ left: `${position}%` }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full shadow-md"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
