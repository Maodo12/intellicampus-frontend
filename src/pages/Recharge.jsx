import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CreditCard, Wallet, Smartphone, Shield, 
  CheckCircle, Loader2, Zap, TrendingUp, Clock,
  PlusCircle, Banknote, Sparkles, Gift, Phone,
  Building2, Radio, Users
} from 'lucide-react';

export default function Recharge() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [step, setStep] = useState('form');
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState(12500);
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState('orange');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [otpCode, setOtpCode] = useState('');

  const quickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];

  const mobileProviders = [
    { id: 'orange', name: 'Orange Money', icon: Radio, color: 'orange', bg: 'from-orange-500/20 to-orange-600/20' },
    { id: 'wave', name: 'Wave', icon: Users, color: 'blue', bg: 'from-blue-500/20 to-blue-600/20' },
    { id: 'free', name: 'Free Money', icon: Building2, color: 'red', bg: 'from-red-500/20 to-red-600/20' },
  ];

  const handleRecharge = async (e) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (amountNum < 500) {
      alert('Le montant minimum est de 500 FCFA');
      return;
    }
    if (!phoneNumber || phoneNumber.length < 9) {
      alert('Veuillez entrer un numéro de téléphone valide');
      return;
    }
    
    setLoading(true);
    setStep('mobile_money_auth');
    
    // Simulation envoi OTP
    setTimeout(() => {
      setLoading(false);
      setShowOTP(true);
      alert(`📱 Code OTP envoyé au ${phoneNumber}\nCode: 123456 (simulation)`);
    }, 1500);
  };

  const verifyOTP = () => {
    if (!otpCode) {
      alert('Veuillez entrer le code OTP');
      return;
    }
    
    setStep('nfc');
    
    setTimeout(() => {
      setBalance(balance + parseFloat(amount));
      const providerName = mobileProviders.find(p => p.id === mobileMoneyProvider)?.name;
      alert(`✅ Recharge de ${amount} FCFA effectuée avec succès !\n💰 Nouveau solde: ${balance + parseFloat(amount)} FCFA\n📱 Paiement via ${providerName} (${phoneNumber})`);
      navigate('/student');
    }, 2000);
  };

  const handleCancel = () => {
    setStep('form');
    setShowOTP(false);
    setOtpCode('');
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden'>
      
      {/* Effet de fond animé */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000'></div>
      </div>

      {/* Navigation */}
      <nav className='bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center shadow-lg'>
                <PlusCircle size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent'>
                IntelliCampus - Recharge
              </h1>
            </div>
            <button 
              onClick={() => navigate('/student')} 
              className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-300'
            >
              <ArrowLeft size={16} /> Retour
            </button>
          </div>
        </div>
      </nav>

      <div className='max-w-lg mx-auto px-4 py-8 relative z-10'>
        
        {/* Header */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg mb-4 animate-float'>
            <Wallet size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Recharger ma carte
          </h2>
          <p className='text-gray-400 mt-2'>Ajoutez de l'argent via Mobile Money</p>
          
          <div className='mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10'>
            <Wallet size={14} className='text-blue-400' />
            <span className='text-sm'>Solde actuel</span>
            <span className='font-bold text-blue-400'>{balance.toLocaleString()} FCFA</span>
          </div>
        </div>

        {/* Formulaire de recharge */}
        {step === 'form' && (
          <form onSubmit={handleRecharge} className='animate-fade-in'>
            <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10'>
              
              {/* Barre de progression */}
              <div className='mb-6'>
                <div className='flex justify-between text-xs text-gray-400 mb-2'>
                  <span>Solde actuel</span>
                  <span>Objectif</span>
                </div>
                <div className='h-2 bg-gray-700 rounded-full overflow-hidden'>
                  <div className='h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full' style={{ width: `${(balance / 50000) * 100}%` }}></div>
                </div>
              </div>

              {/* Montants rapides */}
              <div className='mb-6'>
                <p className='text-sm text-gray-400 mb-3 flex items-center gap-2'>
                  <Zap size={14} className='text-blue-400' />
                  Montants recommandés
                </p>
                <div className='grid grid-cols-3 gap-3'>
                  {quickAmounts.map((value) => (
                    <button
                      key={value}
                      type='button'
                      onClick={() => setAmount(value.toString())}
                      className={`group py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                        amount === value.toString() 
                          ? 'bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/25' 
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      <div className='flex flex-col items-center'>
                        <Banknote size={16} className={`mb-1 ${amount === value.toString() ? 'opacity-100' : 'opacity-50'}`} />
                        {value.toLocaleString()} FCFA
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Montant personnalisé */}
              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-2 flex items-center gap-2'>
                  <Sparkles size={14} className='text-blue-400' />
                  Montant personnalisé
                </label>
                <div className='relative'>
                  <input
                    type='number'
                    placeholder="Entrez un montant"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className='w-full px-6 py-4 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition-all text-center text-2xl font-bold'
                    min='500'
                    step='500'
                  />
                  <div className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500'>FCFA</div>
                </div>
                <p className='text-xs text-gray-500 mt-2 text-center'>Minimum : 500 FCFA</p>
              </div>

              {/* Sélection Mobile Money */}
              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-3 flex items-center gap-2'>
                  <Smartphone size={14} className='text-blue-400' />
                  Choisissez votre mode de paiement
                </label>
                <div className='grid grid-cols-3 gap-3'>
                  {mobileProviders.map((provider) => {
                    const Icon = provider.icon;
                    return (
                      <button
                        key={provider.id}
                        type='button'
                        onClick={() => setMobileMoneyProvider(provider.id)}
                        className={`p-3 rounded-xl transition-all duration-300 ${
                          mobileMoneyProvider === provider.id
                            ? `bg-gradient-to-r ${provider.bg} border border-${provider.color}-500/50 shadow-lg`
                            : 'bg-white/10 hover:bg-white/20'
                        }`}
                      >
                        <div className='flex flex-col items-center gap-1'>
                          <Icon size={20} className={`text-${provider.color}-400`} />
                          <span className='text-xs'>{provider.name}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Numéro de téléphone */}
              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-2 flex items-center gap-2'>
                  <Phone size={14} className='text-blue-400' />
                  Numéro Mobile Money
                </label>
                <input
                  type='tel'
                  placeholder='77 123 45 67'
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className='w-full px-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition-all'
                />
                <p className='text-xs text-gray-500 mt-1'>Le code OTP sera envoyé sur ce numéro</p>
              </div>

              {/* Boutons */}
              <div className='flex gap-3'>
                <button 
                  type='button' 
                  onClick={() => navigate('/student')} 
                  className='flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition font-medium'
                >
                  Annuler
                </button>
                <button 
                  type='submit' 
                  disabled={!amount || parseFloat(amount) < 500 || !phoneNumber}
                  className='flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition font-bold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                >
                  <PlusCircle size={18} /> Recharger
                </button>
              </div>

              {/* Avantages */}
              <div className='mt-6 pt-4 border-t border-white/10'>
                <div className='flex justify-center gap-4 text-xs text-gray-500'>
                  <div className='flex items-center gap-1'>
                    <Shield size={12} className='text-blue-400' /> Sécurisé
                  </div>
                  <div className='flex items-center gap-1'>
                    <Clock size={12} className='text-blue-400' /> Instantané
                  </div>
                  <div className='flex items-center gap-1'>
                    <Gift size={12} className='text-blue-400' /> Sans frais
                  </div>
                </div>
              </div>
            </div>

            {/* Partenaires */}
            <div className='mt-4 text-center'>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
                <CreditCard size={12} />
                Partenaires : Orange Money • Wave • Free Money
              </div>
            </div>
          </form>
        )}

        {/* Vérification OTP */}
        {step === 'mobile_money_auth' && showOTP && (
          <div className='text-center py-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 animate-fade-in'>
            <div className='relative mb-6'>
              <div className='w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center animate-pulse-ring'>
                <Smartphone size={40} className='text-white' />
              </div>
            </div>
            <h3 className='text-xl font-bold mb-2'>Vérification OTP</h3>
            <p className='text-gray-400 text-sm mb-4'>Code envoyé au {phoneNumber}</p>
            <div className='max-w-xs mx-auto'>
              <input
                type='text'
                placeholder='Code à 6 chiffres'
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className='w-full px-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition-all text-center text-xl tracking-widest'
                maxLength='6'
              />
              <div className='flex gap-3 mt-6'>
                <button onClick={handleCancel} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>
                  Annuler
                </button>
                <button onClick={verifyOTP} className='flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition font-bold'>
                  Vérifier
                </button>
              </div>
              <p className='text-xs text-gray-500 mt-4'>Code de simulation: 123456</p>
            </div>
          </div>
        )}

        {/* Lecture NFC */}
        {step === 'nfc' && (
          <div className='text-center py-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 animate-fade-in'>
            <div className='relative mb-6'>
              <div className='w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center animate-pulse-ring'>
                <Smartphone size={48} className='text-white animate-bounce' />
              </div>
              <div className='absolute inset-0 rounded-full bg-blue-500/20 animate-ping-slow'></div>
            </div>
            <h3 className='text-xl font-bold mb-2'>Approchez votre carte NFC</h3>
            <p className='text-gray-400 text-sm'>Lecture en cours pour la recharge...</p>
            {loading && (
              <div className='mt-6 max-w-xs mx-auto'>
                <div className='h-2 bg-gray-700 rounded-full overflow-hidden'>
                  <div className='h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-progress'></div>
                </div>
                <p className='text-xs text-gray-500 mt-4 flex items-center justify-center gap-2'>
                  <Loader2 size={12} className='animate-spin' /> Traitement de la transaction
                </p>
              </div>
            )}
            <div className='mt-6 flex justify-center gap-2'>
              <Shield size={14} className='text-blue-400' />
              <span className='text-xs text-gray-500'>Transaction sécurisée</span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className='mt-8 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Shield size={12} />
            Recharge sécurisée via Mobile Money
            <CheckCircle size={12} className='text-green-400' />
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(59, 130, 246, 0); }
          100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 0.5; }
          75%, 100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes progress {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-pulse-ring {
          animation: pulse-ring 1.5s ease-in-out infinite;
        }
        .animate-ping-slow {
          animation: ping-slow 1.5s ease-in-out infinite;
        }
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-bounce {
          animation: bounce 1s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          opacity: 0.5;
        }
      `}</style>
      
    </div>
  );
}