
import React from 'react';
import { Contribution } from '../types';

interface ContributionFeedProps {
  contributions: Contribution[];
}

const getMethodIcon = (method?: string) => {
  switch (method) {
    case 'Apple Pay': return '🍎';
    case 'Google Pay': return '🤖';
    case 'EFT': return '🏦';
    default: return '🎁';
  }
};

const ContributionFeed: React.FC<ContributionFeedProps> = ({ contributions }) => {
  const sorted = [...contributions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-800">Recent Contributions</h3>
        <button className="text-emerald-600 text-sm font-semibold hover:underline">View All</button>
      </div>
      <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
        {sorted.map((item) => (
          <div key={item.id} className="p-4 flex items-center hover:bg-gray-50 transition">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold mr-4 shrink-0">
              {item.userName.charAt(0)}
            </div>
            <div className="flex-grow min-w-0 pr-2">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-semibold text-gray-900 truncate">{item.userName}</p>
                <span className="text-[10px] grayscale opacity-60" title={item.paymentMethod || 'Initial'}>
                  {getMethodIcon(item.paymentMethod)}
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate">{item.note || 'Shared contribution'}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-emerald-700">+R{item.amount}</p>
              <p className="text-[10px] text-gray-400">{new Date(item.date).toLocaleDateString()}</p>
            </div>
          </div>
        ))}
        {sorted.length === 0 && (
          <div className="p-12 text-center text-gray-400">
            No contributions yet. Start the fund!
          </div>
        )}
      </div>
    </div>
  );
};

export default ContributionFeed;
