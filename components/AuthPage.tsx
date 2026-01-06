
import React, { useState } from 'react';
import { FamilyMember } from '../types';

interface AuthPageProps {
  initialView?: 'login' | 'signup' | 'choice';
  members: FamilyMember[];
  onLogin: (user: FamilyMember) => void;
  onSignup: (name: string, passcode: string) => void;
  onCancel?: () => void;
}

type AuthView = 'choice' | 'login' | 'signup';

const AuthPage: React.FC<AuthPageProps> = ({ initialView = 'choice', members, onLogin, onSignup, onCancel }) => {
  const [view, setView] = useState<AuthView>(initialView);
  const [selectedUser, setSelectedUser] = useState<FamilyMember | null>(null);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  // Signup form state
  const [newName, setNewName] = useState('');
  const [newPasscode, setNewPasscode] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser && passcode === selectedUser.passcode) {
      onLogin(selectedUser);
    } else {
      setError('Invalid passcode. Hint: Try 1234 for John, 1111 for Jane.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || newPasscode.length !== 4) {
      setError('Please provide a name and a 4-digit passcode.');
      return;
    }
    onSignup(newName, newPasscode);
  };

  const renderChoice = () => (
    <div className="p-10 space-y-6">
      <div className="grid grid-cols-1 gap-4">
        <button 
          onClick={() => setView('login')}
          className="flex items-center p-8 bg-white border-2 border-gray-100 rounded-[2rem] hover:border-emerald-500 hover:bg-emerald-50 transition-all group text-left shadow-sm active:scale-95"
        >
          <div className="bg-emerald-100 p-4 rounded-2xl mr-6 text-3xl group-hover:scale-110 transition">👤</div>
          <div>
            <h4 className="font-black text-gray-900 text-lg">Member Login</h4>
            <p className="text-gray-500 text-sm">I already have a profile in the fund.</p>
          </div>
        </button>
        <button 
          onClick={() => setView('signup')}
          className="flex items-center p-8 bg-white border-2 border-gray-100 rounded-[2rem] hover:border-emerald-500 hover:bg-emerald-50 transition-all group text-left shadow-sm active:scale-95"
        >
          <div className="bg-amber-100 p-4 rounded-2xl mr-6 text-3xl group-hover:scale-110 transition">✨</div>
          <div>
            <h4 className="font-black text-gray-900 text-lg">Join the Family</h4>
            <p className="text-gray-500 text-sm">I'm new and want to start contributing.</p>
          </div>
        </button>
      </div>
    </div>
  );

  const renderLogin = () => (
    <>
      {!selectedUser ? (
        <div className="p-10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Select Member</h3>
            <button onClick={() => setView('choice')} className="text-[10px] font-bold text-emerald-600 uppercase hover:underline">Other Options</button>
          </div>
          <div className="grid grid-cols-2 gap-5 max-h-[350px] overflow-y-auto pr-2 scrollbar-hide">
            {members.map((member) => (
              <button
                key={member.id}
                onClick={() => setSelectedUser(member)}
                className="flex flex-col items-center p-6 rounded-3xl border-2 border-gray-50 hover:border-emerald-500 hover:bg-emerald-50 transition-all group relative overflow-hidden active:scale-95"
              >
                <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full mb-3 ring-4 ring-white shadow-lg group-hover:scale-105 transition duration-300" />
                <span className="text-xs font-bold text-gray-800 text-center">{member.name.split(' ')[0]}</span>
                <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mt-1">{member.role}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleLogin} className="p-10 space-y-8">
          <div className="flex items-center space-x-5 mb-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <button 
              type="button" 
              onClick={() => { setSelectedUser(null); setPasscode(''); setError(''); }}
              className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:bg-emerald-50 text-emerald-600 transition"
              title="Go back"
            >
              ←
            </button>
            <div className="flex items-center space-x-4">
              <img src={selectedUser.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-md" alt="" />
              <div>
                <p className="text-sm font-black text-gray-900">{selectedUser.name}</p>
                <p className="text-xs text-gray-400 font-medium">Identity Verification Required</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-[10px] font-black uppercase tracking-widest text-center text-gray-400">Security Passcode</label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError('');
              }}
              placeholder="••••"
              className="w-full text-center text-5xl font-mono tracking-[1.5rem] py-6 bg-gray-50 rounded-3xl border-2 border-transparent focus:border-emerald-500 outline-none transition-all placeholder-gray-200"
              autoFocus
            />
            {error && <p className="text-red-500 text-xs font-bold text-center animate-bounce mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-lg py-5 rounded-3xl shadow-xl shadow-emerald-900/10 transition-all transform hover:scale-[1.02] active:scale-95"
          >
            Access Fund 🥂
          </button>
        </form>
      )}
    </>
  );

  const renderSignup = () => (
    <form onSubmit={handleSignupSubmit} className="p-10 space-y-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Create New Profile</h3>
        <button type="button" onClick={() => setView('choice')} className="text-[10px] font-bold text-emerald-600 uppercase hover:underline">Other Options</button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. Grandma Rose"
            className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 outline-none transition-all font-bold text-gray-800"
            autoFocus
          />
        </div>

        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Set 4-Digit Passcode</label>
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={newPasscode}
            onChange={(e) => {
              setNewPasscode(e.target.value);
              setError('');
            }}
            placeholder="••••"
            className="w-full text-center text-4xl font-mono tracking-[1rem] py-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 outline-none transition-all placeholder-gray-200"
          />
        </div>
        
        {error && <p className="text-red-500 text-[10px] font-bold text-center uppercase tracking-wide">{error}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-lg py-5 rounded-3xl shadow-xl shadow-emerald-900/10 transition-all transform hover:scale-[1.02] active:scale-95"
      >
        Complete Registration 🎅
      </button>

      <p className="text-center text-[10px] text-gray-400 leading-relaxed font-medium">
        By joining, you agree to participate in the collective family fund for the 2024 holiday season.
      </p>
    </form>
  );

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-300">
      <div className="festive-gradient p-10 text-center relative">
        {onCancel && (
          <button 
            onClick={onCancel}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition"
          >
            ✕
          </button>
        )}
        <div className="inline-block bg-white/20 p-4 rounded-3xl backdrop-blur-md mb-6 shadow-xl ring-1 ring-white/30">
          <span className="text-5xl">{view === 'signup' ? '🎁' : '🎅'}</span>
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">
          {view === 'choice' ? 'FCF Treasury' : view === 'login' ? 'Welcome Back' : 'New Member'}
        </h1>
        <p className="text-emerald-100 text-sm mt-3 font-medium">
          {view === 'choice' ? 'Secure access to our family holiday savings.' : 'Verification required for fund entry.'}
        </p>
      </div>

      <div className="relative">
        {view === 'choice' && renderChoice()}
        {view === 'login' && renderLogin()}
        {view === 'signup' && renderSignup()}
      </div>
      
      <div className="p-4 bg-gray-50/50 border-t border-gray-50 text-center">
        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.3em]">
          End-to-End Family Encryption
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
