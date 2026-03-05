"use client";

import {
  Radar,
  RadarChart as ReRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

type Props = {
  scores: {
    visibility: number;
    uniqueness: number;
    industryFit: number;
    trustworthiness: number;
    versatility: number;
  };
};

export default function RadarChart({ scores }: Props) {
  const data = [
    { axis: "視認性", value: scores.visibility },
    { axis: "独自性", value: scores.uniqueness },
    { axis: "業種適合性", value: scores.industryFit },
    { axis: "信頼感", value: scores.trustworthiness },
    { axis: "汎用性", value: scores.versatility },
  ];

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <ReRadarChart data={data} cx="50%" cy="50%" outerRadius="75%">
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis
            dataKey="axis"
            tick={{ fontSize: 12, fill: "#4a5568" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: "#a0aec0" }}
          />
          <Radar
            dataKey="value"
            stroke="#3182ce"
            fill="#3182ce"
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </ReRadarChart>
      </ResponsiveContainer>
    </div>
  );
}
