import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { WeeklyStats } from '../types';

interface WeeklyChartProps {
  data: WeeklyStats[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  return (
    <div className="bg-surface-elevated rounded-2xl p-5 border border-surface-border">
      <h3 className="text-sm font-medium text-accent-muted uppercase tracking-wider mb-4">
        Weekly Progress
      </h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="completionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="week" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#525252', fontSize: 11 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#525252', fontSize: 11 }}
              domain={[0, 100]}
              ticks={[0, 50, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #262626',
                borderRadius: '12px',
                padding: '10px 14px',
              }}
              labelStyle={{ color: '#a1a1a1', fontSize: 12, marginBottom: 4 }}
              itemStyle={{ color: '#ffffff', fontSize: 14, fontWeight: 500 }}
              formatter={(value: number) => [`${value}%`, 'Completion']}
              cursor={{ stroke: '#404040', strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="completionRate"
              stroke="#ffffff"
              strokeWidth={2}
              fill="url(#completionGradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#ffffff', strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
