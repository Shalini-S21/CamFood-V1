import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

export const SalesChart = ({ data, title = "Today's Order Velocity by Item" }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-500 text-xs">
        No sales data recorded yet today.
      </div>
    );
  }

  const colors = ['#6366f1', '#818cf8', '#a5b4fc', '#10b981', '#34d399', '#6ee7b7'];

  return (
    <div className="w-full">
      <h4 className="text-xs font-semibold text-slate-400 mb-3">{title}</h4>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <XAxis 
              dataKey="foodName" 
              stroke="#64748b" 
              fontSize={11} 
              tickLine={false} 
              interval={0}
              angle={-15}
              textAnchor="end"
            />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '0.75rem',
                color: '#fff',
                fontSize: '12px'
              }}
              formatter={(value) => [`${value} orders`, 'Volume']}
            />
            <Bar dataKey="orderCount" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
