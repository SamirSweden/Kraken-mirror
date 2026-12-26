"use client";

import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";

interface Props {
  data: {
    price: number;
  }[];
}

export default function GoldChart({ data }: Props) {
  const first = data[0]?.price ?? 0;
  const last = data[data.length - 1]?.price ?? 0;

  const isUp = last >= first;

  const color = isUp ? "#00D68F" : "#FF4D4D";

  return <>
     <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="100%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <Tooltip
                        contentStyle={{
                            background: "#18181b",
                            border: "1px solid #333",
                            borderRadius: "8px",
                            color: "white"
                        }}
                    />

                    <Area
                        type="monotone"
                        dataKey="price"
                        stroke={color}
                        strokeWidth={2}
                        fill="url(#goldGradient)"
                        isAnimationActive={true}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
  </>;
}
