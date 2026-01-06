
import React, { useState } from 'react';

interface ContributionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number, note: string) => void;
}

const ContributionModal: React.FC<ContributionModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95">
        <div className="festive-gradient p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Grow the Fund! 🎄</h2>
          <p className="text-emerald-100 text-sm">Every contribution counts towards a joyful Christmas.</p>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Contribution Amount (R)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full text-3xl font-bold text-center border-b-2 border-gray-100 focus:border-emerald-500 outline-none py-2 transition"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Add a festive note (Optional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. For the family dinner!"
              className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <button
              onClick={onClose}
              className="py-3 px-6 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (amount && parseFloat(amount) > 0) {
                  onSubmit(parseFloat(amount), note);
                  setAmount('');
                  setNote('');
                }
              }}
              className="py-3 px-6 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-lg shadow-emerald-200"
            >
              Send Funds
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContributionModal;
