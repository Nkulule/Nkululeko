
import React, { useState } from 'react';

interface ContributionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number, note: string, paymentMethod: 'Apple Pay' | 'Google Pay' | 'EFT') => void;
}

const ContributionModal: React.FC<ContributionModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Apple Pay' | 'Google Pay' | 'EFT' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleProcessSubmit = () => {
    if (amount && parseFloat(amount) > 0 && paymentMethod) {
      setIsProcessing(true);
      // Simulate payment gateway delay
      setTimeout(() => {
        onSubmit(parseFloat(amount), note, paymentMethod);
        setIsProcessing(false);
        setAmount('');
        setNote('');
        setPaymentMethod(null);
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95">
        <div className="festive-gradient p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Grow the Fund! 🎄</h2>
          <p className="text-emerald-100 text-sm">Choose your payment method below.</p>
        </div>
        
        <div className="p-8 space-y-6">
          {isProcessing ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-emerald-700 font-bold">Verifying with {paymentMethod}...</p>
              <p className="text-gray-400 text-xs uppercase tracking-widest">Securing your contribution</p>
            </div>
          ) : (
            <>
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

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">Payment Method</label>
                <div className="grid grid-cols-1 gap-2">
                  <button 
                    onClick={() => setPaymentMethod('Apple Pay')}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'Apple Pay' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-50 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">🍎</span>
                      <span className="font-bold text-gray-800">Apple Pay</span>
                    </div>
                    {paymentMethod === 'Apple Pay' && <span className="text-emerald-600 font-bold text-sm">SELECTED</span>}
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('Google Pay')}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'Google Pay' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-50 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">🤖</span>
                      <span className="font-bold text-gray-800">Google Pay</span>
                    </div>
                    {paymentMethod === 'Google Pay' && <span className="text-emerald-600 font-bold text-sm">SELECTED</span>}
                  </button>
                  <button 
                    onClick={() => setPaymentMethod('EFT')}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === 'EFT' ? 'border-emerald-500 bg-emerald-50' : 'border-gray-50 hover:border-gray-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">🏦</span>
                      <span className="font-bold text-gray-800">Electronic Transfer (EFT)</span>
                    </div>
                    {paymentMethod === 'EFT' && <span className="text-emerald-600 font-bold text-sm">SELECTED</span>}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Add a festive note (Optional)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. For the family dinner!"
                  className="w-full border rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none min-h-[60px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <button
                  onClick={onClose}
                  className="py-3 px-6 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  disabled={!amount || !paymentMethod}
                  onClick={handleProcessSubmit}
                  className={`py-3 px-6 rounded-xl font-semibold transition shadow-lg ${
                    amount && paymentMethod 
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200' 
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                  }`}
                >
                  Send Funds
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContributionModal;
