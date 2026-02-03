
import React, { useState } from 'react';
import { MOCK_USER } from '../constants';
import { User, KYCStatus } from '../types';

interface Props {
  onLogin: (user: User) => void;
  appLogo: string;
}

const Auth: React.FC<Props> = ({ onLogin, appLogo }) => {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');
  const [step, setStep] = useState<'IDENTIFIER' | 'PASSWORD'>('IDENTIFIER');
  const [isLoading, setIsLoading] = useState(false);
  const [logoError, setLogoError] = useState(false);
  
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');

  const handleIdentifierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) return alert('Please enter a valid 10-digit mobile number');
    setStep('PASSWORD');
  };

  const handleAuthFinalize = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'SIGNUP' && password !== confirmPassword) return alert('Passwords do not match');
    if (password.length < 4) return alert('Password should be at least 4 characters');

    setIsLoading(true);
    setTimeout(() => {
      const userData: User = {
        ...MOCK_USER,
        phone: phone,
        email: `${phone}@iconic.trade`,
        name: name || (mode === 'LOGIN' ? MOCK_USER.name : 'Trader User'),
        id: `user_${Math.random().toString(36).substr(2, 9)}`,
        kycStatus: KYCStatus.NOT_STARTED,
        walletINR: 0,
        walletCrypto: {}
      };
      onLogin(userData);
    }, 1200);
  };

  const currentLogo = logoError ? "https://cdn-icons-png.flaticon.com/512/825/825540.png" : appLogo;

  return (
    <div className="min-h-screen bg-white flex flex-col p-8 max-w-md mx-auto relative overflow-hidden">
      <div className="flex-1 flex flex-col justify-center space-y-12">
        <div className="text-center space-y-6">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 rounded-full"></div>
            {logoError ? (
              <div className="w-28 h-28 mx-auto bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-4xl shadow-2xl relative z-10 text-white">⚡</div>
            ) : (
              <img 
                src={appLogo} 
                alt="Logo" 
                className="w-28 h-28 mx-auto relative z-10 drop-shadow-2xl rounded-[2.5rem] object-contain"
                onError={() => setLogoError(true)}
              />
            )}
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {mode === 'LOGIN' ? 'Welcome Back' : 'Join Iconic Trade'}
            </h1>
            <p className="text-slate-400 text-sm font-medium">
              {step === 'IDENTIFIER' ? 'Enter your mobile number' : 'Enter your password'}
            </p>
          </div>
        </div>

        <form onSubmit={step === 'IDENTIFIER' ? handleIdentifierSubmit : handleAuthFinalize} className="space-y-6">
          {step === 'IDENTIFIER' ? (
            <>
              {mode === 'SIGNUP' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none" 
                    placeholder="Your Name" 
                    required 
                  />
                </div>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-slate-400">+91</span>
                  <input 
                    type="tel" 
                    value={phone} 
                    maxLength={10}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 pl-14 text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none" 
                    placeholder="9876543210" 
                    required 
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95">
                Continue
              </button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  {mode === 'LOGIN' ? 'Password' : 'Create Password'}
                </label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none" 
                  placeholder="••••••••" 
                  required 
                  autoFocus 
                />
              </div>
              {mode === 'SIGNUP' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Confirm Password</label>
                  <input 
                    type="password" 
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)} 
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-5 text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none" 
                    placeholder="••••••••" 
                    required 
                  />
                </div>
              )}
              <button 
                type="submit" 
                disabled={isLoading} 
                className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl shadow-xl transition-all active:scale-95 flex justify-center items-center"
              >
                {isLoading ? <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : mode === 'LOGIN' ? 'Sign In' : 'Sign Up'}
              </button>
              <button type="button" onClick={() => setStep('IDENTIFIER')} className="w-full text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">
                ← Change Number
              </button>
            </>
          )}
        </form>
      </div>

      <div className="py-8 text-center">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          {mode === 'LOGIN' ? "Don't have an account?" : "Already have an account?"}
          <button 
            onClick={() => { setMode(mode === 'LOGIN' ? 'SIGNUP' : 'LOGIN'); setStep('IDENTIFIER'); }} 
            className="text-indigo-600 font-black ml-1 underline decoration-2 underline-offset-4"
          >
            {mode === 'LOGIN' ? 'Register Now' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
