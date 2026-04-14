"use client";

import { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

export default function GraficoHistorico({ dados }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 w-full mt-8 border border-gray-100">
      <h2 className="text-xl font-bold mb-6 text-gray-700">
        🌡️ Temperatura nas próximas 24h
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={dados}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="hora"
            interval={isMobile ? 3 : 0}
            angle={-45}
            textAnchor="end"
            height={60}
            tick={{ fontSize: 11, fill: "#9ca3af" }}
          />
          <YAxis
            unit="°C"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "none",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            }}
          />
          <Area
            type="monotone"
            dataKey="temperatura"
            stroke="#f97316"
            strokeWidth={3}
            fill="url(#tempGradient)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
