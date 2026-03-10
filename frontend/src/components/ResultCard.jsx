import React from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function ResultCard({ video, result }) {
  const data = [
    { name: "Confidence", value: result.confidence },
    { name: "Remaining", value: 100 - result.confidence },
  ];

  const COLORS = ["#00C49F", "#374151"];
  const isReal = result.status === "Real";

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Video Preview */}
      <div className="bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
        <video src={video} controls className="w-full h-64 object-cover" />
      </div>

      {/* Result */}
      <div className="bg-slate-800 rounded-2xl shadow-lg p-6 flex flex-col justify-center">
        <h2 className="text-2xl font-semibold mb-4">Detection Result</h2>
        <span
          className={`px-4 py-2 rounded-full text-sm font-bold ${
            isReal ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {isReal ? "✅ Likely Real" : "❌ Likely Fake"}
        </span>

        {/* Confidence Gauge */}
        <div className="h-48">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                innerRadius={60}
                outerRadius={80}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="text-center text-lg">
          Confidence: <span className="font-bold">{result.confidence}%</span>
        </p>
      </div>
    </motion.div>
  );
}