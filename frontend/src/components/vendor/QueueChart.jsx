import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const QueueChart = ({ hourlyDistribution, peakWindow = "12:45 PM – 1:15 PM" }) => {
  const chartData = hourlyDistribution 
    ? Object.entries(hourlyDistribution).map(([hour, count]) => ({ hour, count }))
    : [
        { hour: '09:00', count: 14 },
        { hour: '10:00', count: 28 },
        { hour: '11:00', count: 35 },
        { hour: '12:00', count: 72 },
        { hour: '13:00', count: 89 },
        { hour: '14:00', count: 42 },
        { hour: '15:00', count: 31 },
        { hour: '16:00', count: 64 }
      ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-semibold text-slate-400">Hourly Rush Pattern</h4>
        <span className="text-[11px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/30">
          Peak Window: {peakWindow}
        </span>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="queueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="hour" stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '0.75rem',
                color: '#fff',
                fontSize: '12px'
              }}
              formatter={(value) => [`${value} tokens booked`, 'Traffic']}
            />
            <Area 
              type="monotone" 
              dataKey="count" 
              stroke="#f59e0b" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#queueGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
