import { BarChart, Bar, ResponsiveContainer, Cell } from "recharts";
import { Clock } from "lucide-react";
import { HourBucket } from "../../hooks/useConversationStats";

interface MiniBarChartProps {
  pinned?: boolean;
  chartData: HourBucket[];
  totalMessages: number;
}

export default function MiniBarChart({ pinned = false, chartData, totalMessages }: MiniBarChartProps) {
  const color = pinned ? "#f59e0b" : "#34d399";

  return (
    <div className="flex flex-col items-end gap-1 min-w-[160px]">
      <div className="flex items-center gap-1 text-xs text-slate-400">
        <Clock className="w-3 h-3" />
        <span>
          Last 24h{" "}
          <span className={`font-medium ${pinned ? "text-amber-400" : "text-emerald-400"}`}>
            ({totalMessages} msgs)
          </span>
        </span>
      </div>
      <div className="w-40 h-8">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap={2} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <Bar dataKey="count" radius={[1, 1, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={index} fill={color} fillOpacity={0.75} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
