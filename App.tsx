
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import DashboardHeader from './components/DashboardHeader';
import ContributionFeed from './components/ContributionFeed';
import GeminiAdvisor from './components/GeminiAdvisor';
import ContributionModal from './components/ContributionModal';
import AuthPage from './components/AuthPage';
import { Contribution, FamilyMember, AuthUser } from './types';
import { INITIAL_CONTRIBUTIONS, INITIAL_MEMBERS, TARGET_AMOUNT, WITHDRAWAL_DATE } from './constants';

const App: React.FC = () => {
  const [contributions, setContributions] = useState<Contribution[]>(INITIAL_CONTRIBUTIONS);
  const [members, setMembers] = useState<FamilyMember[]>(INITIAL_MEMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialView, setAuthInitialView] = useState<'login' | 'signup' | 'choice'>('choice');
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('fcf_user_id');
    if (saved) {
      const user = members.find(m => m.id === saved);
      if (user) setCurrentUser(user);
    }

    const triggerAuth = (e: any) => {
      const view = e.detail?.view || 'choice';
      setAuthInitialView(view);
      setIsAuthModalOpen(true);
    };

    window.addEventListener('trigger-auth', triggerAuth);
    return () => window.removeEventListener('trigger-auth', triggerAuth);
  }, [members]);

  const handleLogin = (user: AuthUser) => {
    setCurrentUser(user);
    localStorage.setItem('fcf_user_id', user.id);
    setIsAuthModalOpen(false);
  };

  const handleSignup = (name: string, passcode: string) => {
    const newMember: FamilyMember = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      role: 'member',
      passcode,
      avatar: `https://picsum.photos/seed/${name.toLowerCase().replace(/\s/g, '')}/100/100`,
    };
    setMembers(prev => [...prev, newMember]);
    handleLogin(newMember);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fcf_user_id');
  };

  const totalAmount = useMemo(() => 
    contributions.reduce((sum, c) => sum + c.amount, 0), 
  [contributions]);

  const memberStats = useMemo(() => {
    const stats: Record<string, number> = {};
    contributions.forEach(c => {
      stats[c.userName] = (stats[c.userName] || 0) + c.amount;
    });
    return Object.entries(stats).map(([name, value]) => ({ name, value }));
  }, [contributions]);

  const handleAddContribution = (amount: number, note: string, paymentMethod: 'Apple Pay' | 'Google Pay' | 'EFT') => {
    if (!currentUser) return;
    
    const newContribution: Contribution = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      amount,
      date: new Date().toISOString().split('T')[0],
      note,
      paymentMethod,
    };
    setContributions(prev => [newContribution, ...prev]);
    setIsModalOpen(false);
  };

  const isWithdrawalAllowed = useMemo(() => {
    return new Date() >= new Date(WITHDRAWAL_DATE) && currentUser?.role === 'admin';
  }, [currentUser, WITHDRAWAL_DATE]);

  const handleDownloadStatement = () => {
    if (!currentUser) return;

    const dateStr = new Date().toLocaleDateString();
    const percentage = Math.round((totalAmount / TARGET_AMOUNT) * 100);
    
    let content = `FAMILY CHRISTMAS FUND (FCF) - OFFICIAL STATEMENT\n`;
    content += `========================================================================\n`;
    content += `Generated on: ${dateStr}\n`;
    content += `Requested by: ${currentUser.name}\n\n`;
    content += `SUMMARY:\n`;
    content += `------------------------------------------------------------------------\n`;
    content += `Total Funds Saved: R${totalAmount.toLocaleString()}\n`;
    content += `Target Goal:       R${TARGET_AMOUNT.toLocaleString()}\n`;
    content += `Progress:          ${percentage}%\n`;
    content += `Days Remaining:    ${Math.ceil((new Date(WITHDRAWAL_DATE).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days\n\n`;
    content += `TRANSACTION HISTORY:\n`;
    content += `------------------------------------------------------------------------\n`;
    content += `DATE       | NAME            | METHOD      | AMOUNT | NOTE\n`;
    content += `-----------|-----------------|-------------|--------|-------------------\n`;
    
    [...contributions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .forEach(c => {
        const date = new Date(c.date).toLocaleDateString().padEnd(10);
        const name = c.userName.slice(0, 15).padEnd(15);
        const method = (c.paymentMethod || 'Initial').padEnd(11);
        const amount = `R${c.amount}`.padEnd(6);
        const note = c.note || '-';
        content += `${date} | ${name} | ${method} | ${amount} | ${note}\n`;
      });

    content += `\n========================================================================\n`;
    content += `Merry Christmas and Happy Saving!\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `FCF_Statement_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const openAuth = (view: 'login' | 'signup' | 'choice') => {
    setAuthInitialView(view);
    setIsAuthModalOpen(true);
  };

  const renderDashboard = () => (
    <div className="flex flex-col space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/50 p-8 rounded-3xl border border-white/80 shadow-sm backdrop-blur-sm">
        <div className="max-w-xl">
          <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
            Family Christmas Fund 2024
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Saving Together for <span className="text-emerald-700">Christmas Magic</span> 🎄
          </h2>
          <p className="text-gray-600 mt-3 text-lg">
            {currentUser 
              ? `Welcome back, ${currentUser.name.split(' ')[0]}! We're making great progress on our holiday goal.`
              : "A collaborative savings platform for our family reunion. Create a profile or log in to contribute!"}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 min-w-fit">
          {currentUser ? (
            <>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-200/50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
                >
                  <span className="mr-2 text-xl">+</span> Contribute Funds
                </button>
                <button 
                  onClick={handleDownloadStatement}
                  className="bg-white hover:bg-gray-50 text-emerald-700 border border-emerald-100 px-6 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center"
                >
                  <span className="mr-2">📄</span> Download Statement
                </button>
              </div>
              <button 
                disabled={!isWithdrawalAllowed}
                title={currentUser.role !== 'admin' ? "Only administrators can withdraw" : "Available on Dec 16th"}
                className={`px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center border h-[58px] ${
                  isWithdrawalAllowed 
                    ? 'bg-red-800 text-white hover:bg-red-900 border-red-900 shadow-xl shadow-red-200/50 hover:scale-105' 
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                }`}
              >
                <span className="mr-2">💸</span> Withdraw
              </button>
            </>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => openAuth('login')}
                className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-2xl font-bold shadow-sm transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
              >
                Member Login
              </button>
              <button 
                onClick={() => openAuth('signup')}
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-4 rounded-2xl font-black shadow-2xl shadow-emerald-900/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center"
              >
                Join the Family 🎅
              </button>
            </div>
          )}
        </div>
      </div>

      <DashboardHeader 
        total={totalAmount} 
        target={TARGET_AMOUNT} 
        contributions={memberStats} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          <div className={`relative ${!currentUser ? 'group' : ''}`}>
            <ContributionFeed contributions={contributions} />
            {!currentUser && (
              <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] rounded-2xl flex items-center justify-center transition-opacity opacity-0 group-hover:opacity-100">
                <button 
                  onClick={() => openAuth('login')}
                  className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg"
                >
                  Sign in to view full history
                </button>
              </div>
            )}
          </div>
          <div className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-3xl flex items-start shadow-sm">
            <div className="text-3xl mr-6 bg-emerald-100 p-3 rounded-2xl">🛡️</div>
            <div>
              <h4 className="font-bold text-emerald-900 text-lg">Trust & Transparency</h4>
              <p className="text-sm text-emerald-800/70 leading-relaxed mt-2">
                This fund is managed by the family treasury. All contributions are immediately visible and verified. 
                Funds are securely locked until <strong>December 16th, 2024</strong>. 
                Sign in to view specific member contributions and project details.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className={`relative ${!currentUser ? 'opacity-50 pointer-events-none grayscale-[0.5]' : ''}`}>
            <GeminiAdvisor currentTotal={totalAmount} target={TARGET_AMOUNT} />
            {!currentUser && (
              <div className="absolute inset-0 z-10 flex items-center justify-center p-8 text-center bg-black/5 rounded-2xl">
                <div className="bg-white/90 p-6 rounded-2xl shadow-xl">
                   <p className="text-sm font-bold text-gray-800 mb-2">Festive AI Advisor Locked</p>
                   <p className="text-xs text-gray-500 mb-4">Sign in to get personalized savings tips for your family share.</p>
                   <div className="flex gap-4 justify-center">
                    <button 
                      onClick={() => openAuth('login')}
                      className="text-emerald-700 font-bold text-sm underline hover:text-emerald-800"
                    >
                      Login
                    </button>
                    <button 
                      onClick={() => openAuth('signup')}
                      className="text-emerald-700 font-bold text-sm underline hover:text-emerald-800"
                    >
                      Sign Up
                    </button>
                   </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800 text-lg">The Christmas Crew</h3>
              <span className="text-[10px] px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full font-bold uppercase tracking-wider">Family Members ({members.length})</span>
            </div>
            <div className="flex flex-wrap gap-4">
              {members.map(member => (
                <div key={member.id} className="group relative">
                  <div className="relative">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-14 h-14 rounded-full border-2 border-white shadow-md ring-1 ring-gray-100 hover:ring-emerald-400 transition-all cursor-pointer"
                    />
                    {member.role === 'admin' && (
                      <span className="absolute -top-1 -right-1 text-lg" title="Treasurer">⭐</span>
                    )}
                  </div>
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 whitespace-nowrap z-50 pointer-events-none">
                    {member.name} {member.role === 'admin' ? '(Treasurer)' : ''}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout user={currentUser} onLogout={handleLogout}>
      {renderDashboard()}

      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md transition-opacity" onClick={() => setIsAuthModalOpen(false)}></div>
          <div className="relative w-full max-w-lg mx-4">
             <AuthPage 
                key={authInitialView}
                initialView={authInitialView}
                members={members}
                onLogin={handleLogin} 
                onSignup={handleSignup}
                onCancel={() => setIsAuthModalOpen(false)} 
             />
          </div>
        </div>
      )}

      <ContributionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddContribution} 
      />
    </Layout>
  );
};

export default App;
