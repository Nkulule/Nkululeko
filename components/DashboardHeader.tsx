
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardHeaderProps {
  total: number;
  target: number;
  contributions: { name: string; value: number }[];
}

const COLORS = ['#059669', '#DC2626', '#D97706', '#2563EB', '#7C3AED'];

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ total, target, contributions }) => {
  const percentage = Math.min(Math.round((total / target) * 100), 100);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Summary Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1 uppercase tracking-wider">Total Shared Wallet</h3>
          <p className="text-4xl font-bold text-emerald-700">R{total.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-sm text-gray-600">
            <span className="font-semibold text-emerald-600 mr-1">{percentage}%</span>
            of R{target.toLocaleString()} goal reached
          </div>
        </div>
        <div className="mt-6 w-full bg-gray-100 rounded-full h-3">
          <div 
            className="bg-emerald-600 h-3 rounded-full transition-all duration-1000" 
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Distribution Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
        <h3 className="text-gray-500 text-sm font-medium mb-4 uppercase tracking-wider self-start">Contribution Mix</h3>
        <div className="w-full h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={contributions}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
              >
                {contributions.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {contributions.map((c, i) => (
            <div key={c.name} className="flex items-center text-[10px] text-gray-500">
              <div className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              {c.name}
            </div>
          ))}
        </div>
      </div>

      {/* Countdown Card */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <span className="text-6xl">🎁</span>
        </div>
        <h3 className="text-gray-500 text-sm font-medium mb-2 uppercase tracking-wider">Withdrawal Activation</h3>
        <p className="text-2xl font-bold text-red-800">Dec 16, 2024</p>
        <div className="mt-4 px-4 py-2 bg-red-50 text-red-700 text-xs font-semibold rounded-full border border-red-100">
          🔒 Locked for security
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
