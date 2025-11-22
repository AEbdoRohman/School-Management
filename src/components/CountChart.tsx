"use client";
import { RadialBarChart, RadialBar } from "recharts";

const data = [
  { name: "Total", count: 100, fill: "#ffffff" },
  { name: "Boys", count: 45, fill: "#8884d8" },
  { name: "Girls", count: 55, fill: "#83a6ed" },
];

export default function CountChart() {
  return (
    <div className="bg-white rounded-xl p-5 flex items-center justify-center">
      <RadialBarChart
        width={250}
        height={250}
        cx="50%"
        cy="50%"
        innerRadius="20%"
        outerRadius="90%"
        barSize={18}
        data={data}
      >
        <RadialBar
          label={{ position: "insideStart", fill: "#fff" }}
          background
          dataKey="count"
        />
      </RadialBarChart>
    </div>
  );
}
