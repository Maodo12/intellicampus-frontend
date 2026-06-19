import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CreditCard, Utensils, BookOpen, Printer, 
  Coffee, GraduationCap, Shield, Zap, Wallet, 
  Smartphone, CheckCircle, AlertTriangle, Loader2,
  TrendingUp, Clock, MapPin, CircleDollarSign
} from 'lucide-react';

export default function Paiement() {
  const navigate = useNavigate();
  const [step, setStep] = useState('services');
  const [selectedService, setSelectedService] = useState(null);
  const [amount, setAmount] = useState('');
  const [nfcReading, setNfcReading] = useState(false);
  const [balance, setBalance] = useState(12500);

  const services = [
    { id: 1, name: 'Restaurant universitaire', icon: Utensils, minAmount: 500, maxAmount: 3000, color: 'cyan', location: 'Resto U UCAD', bgGradient: 'from-cyan-500/20 to-blue-500/20' },
    { id: 2, name: 'Bibliothèque', icon: BookOpen, minAmount: 100, maxAmount: 1000, color: 'blue', location: 'Bibliothèque centrale UCAD', bgGradient: 'from-blue-500/20 to-indigo-500/20' },
    { id: 3, name: 'Photocopie', icon: Printer, minAmount: 10, maxAmount: 500, color: 'green', location: 'Cyber ESP', bgGradient: 'from-green-500/20 to-emerald-500/20' },
    { id: 4, name: 'Cafétéria', icon: Coffee, minAmount: 200, maxAmount: 2000, color: 'orange', location: 'Cafétéria ESP', bgGradient: 'from-orange-500/20 to-red-500/20' },
    { id: 5, name: 'Distributeur', icon: CircleDollarSign, minAmount: 100, maxAmount: 1000, color: 'purple', location: 'Hall ESP', bgGradient: 'from-purple-500/20 to-pink-500/20' },
  ];

  const handleSelectService = (service) => {
    setSelectedService(service);
    setStep('amount');
  };

  const handleProceedToNFC = (e) => {
    e.preventDefault();
    const amountNum = parseFloat(amount);
    if (amountNum >= selectedService.minAmount && amountNum <= selectedService.maxAmount) {
      if (amountNum > balance) {
        alert(`❌ Solde insuffisant !\nSolde actuel: ${balance} FCFA\nMontant demandé: ${amountNum} FCFA`);
        return;
      }
      setStep('nfc');
      setNfcReading(true);
      
      setTimeout(() => {
        setNfcReading(false);
        const isAnomaly = Math.random() < 0.15;
        if (isAnomaly) {
          alert('⚠️ ALERTE IA : Comportement suspect détecté !\n\nLa transaction a été bloquée et l\'administrateur a été notifié.');
          navigate('/student');
        } else {
          setBalance(balance - amountNum);
          alert(`✅ Paiement de ${amountNum} FCFA effectué avec succès chez ${selectedService.name}\n\n📱 Carte NFC lue avec succès.\n💰 Nouveau solde: ${balance - amountNum} FCFA`);
          navigate('/student');
        }
      }, 2500);
    } else {
      alert(`Montant invalide. Minimum: ${selectedService.minAmount} FCFA, Maximum: ${selectedService.maxAmount} FCFA`);
    }
  };

  const getColorClass = (color) => {
    const colors = {
      cyan: 'border-cyan-500/50 hover:border-cyan-400 group-hover:shadow-cyan-500/25',
      blue: 'border-blue-500/50 hover:border-blue-400 group-hover:shadow-blue-500/25',
      green: 'border-green-500/50 hover:border-green-400 group-hover:shadow-green-500/25',
      orange: 'border-orange-500/50 hover:border-orange-400 group-hover:shadow-orange-500/25',
      purple: 'border-purple-500/50 hover:border-purple-400 group-hover:shadow-purple-500/25',
    };
    return colors[color] || 'border-gray-500/50';
  };

  const getBgGradient = (gradient) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden'>
      
      {/* Effet de fond animé */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000'></div>
        <div className='absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow animation-delay-2000'></div>
      </div>

      {/* Navigation */}
      <nav className='bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg'>
                <GraduationCap size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent'>
                IntelliCampus - Paiement NFC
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
        
        {/* Header avec solde */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg mb-4 animate-float'>
            <CreditCard size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Paiement NFC
          </h2>
          <p className='text-gray-400 mt-2'>Payez en un instant avec votre carte</p>
          
          {/* Carte solde */}
          <div className='mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10'>
            <Wallet size={14} className='text-cyan-400' />
            <span className='text-sm'>Solde disponible</span>
            <span className='font-bold text-cyan-400'>{balance.toLocaleString()} FCFA</span>
          </div>
        </div>

        {/* Sélection des services */}
        {step === 'services' && (
          <div className='space-y-3 animate-fade-in'>
            <p className='text-gray-400 text-sm mb-2 flex items-center gap-2'>
              <Zap size={14} className='text-cyan-400' />
              Choisissez un service
            </p>
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => handleSelectService(service)}
                  className={`group w-full flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-sm border ${getColorClass(service.color)} transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className={`w-14 h-14 rounded-xl ${getBgGradient(service.bgGradient)} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} />
                  </div>
                  <div className='flex-1 text-left'>
                    <p className='font-bold text-lg'>{service.name}</p>
                    <div className='flex items-center gap-2 mt-1'>
                      <MapPin size={12} className='text-gray-500' />
                      <p className='text-xs text-gray-500'>{service.location}</p>
                    </div>
                    <p className='text-xs text-gray-400 mt-1'>
                      {service.minAmount} - {service.maxAmount} FCFA
                    </p>
                  </div>
                  <div className='w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-1 transition-all duration-300'>
                    <ArrowLeft size={16} className='rotate-180' />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Saisie du montant */}
        {step === 'amount' && selectedService && (
          <form onSubmit={handleProceedToNFC} className='animate-slide-up'>
            <div className={`bg-gradient-to-br ${selectedService.bgGradient} backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl`}>
              <div className='text-center mb-6'>
                <div className={`w-24 h-24 rounded-2xl ${getBgGradient(selectedService.bgGradient)} flex items-center justify-center mx-auto mb-4`}>
                  {(() => {
                    const Icon = selectedService.icon;
                    return <Icon size={48} />;
                  })()}
                </div>
                <h3 className='text-2xl font-bold'>{selectedService.name}</h3>
                <p className='text-gray-300 text-sm mt-1 flex items-center justify-center gap-1'>
                  <MapPin size={12} /> {selectedService.location}
                </p>
              </div>

              <div className='space-y-4'>
                <div className='bg-black/30 rounded-xl p-4'>
                  <div className='flex justify-between items-center mb-2'>
                    <span className='text-gray-400 text-sm'>Solde disponible</span>
                    <span className='font-bold text-cyan-400'>{balance.toLocaleString()} FCFA</span>
                  </div>
                  <div className='h-2 bg-gray-700 rounded-full overflow-hidden'>
                    <div className='h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full' style={{ width: `${(balance / 50000) * 100}%` }}></div>
                  </div>
                </div>

                <div className='space-y-2'>
                  <label className='text-sm text-gray-400 flex items-center gap-2'>
                    <CircleDollarSign size={14} /> Montant (FCFA)
                  </label>
                  <div className='relative'>
                    <input
                      type='number'
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      min={selectedService.minAmount}
                      max={Math.min(selectedService.maxAmount, balance)}
                      step='100'
                      className='w-full px-6 py-4 rounded-xl bg-black/30 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all text-center text-2xl font-bold'
                      placeholder="0"
                      autoFocus
                    />
                    <div className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500'>FCFA</div>
                  </div>
                  <div className='flex justify-between text-xs text-gray-500'>
                    <span>Min: {selectedService.minAmount} FCFA</span>
                    <span>Max: {Math.min(selectedService.maxAmount, balance)} FCFA</span>
                  </div>
                </div>

                {/* Suggestions de montants rapides */}
                <div className='flex gap-2 flex-wrap justify-center'>
                  {[500, 1000, 1500, 2000].filter(v => v <= selectedService.maxAmount && v >= selectedService.minAmount && v <= balance).map(suggest => (
                    <button
                      key={suggest}
                      type='button'
                      onClick={() => setAmount(suggest.toString())}
                      className='px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm transition'
                    >
                      {suggest} FCFA
                    </button>
                  ))}
                </div>

                <div className='flex gap-3 pt-4'>
                  <button type='button' onClick={() => setStep('services')} className='flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition font-medium'>
                    Retour
                  </button>
                  <button type='submit' className='flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition font-bold shadow-lg'>
                    Payer
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Lecture NFC */}
        {step === 'nfc' && (
          <div className='text-center py-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 animate-fade-in'>
            <div className='relative mb-6'>
              <div className='w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center animate-pulse-ring'>
                <Smartphone size={48} className='text-white animate-bounce' />
              </div>
              <div className='absolute inset-0 rounded-full bg-cyan-500/20 animate-ping-slow'></div>
            </div>
            <h3 className='text-xl font-bold mb-2'>Approchez votre carte NFC</h3>
            <p className='text-gray-400 text-sm'>Lecture en cours...</p>
            {nfcReading && (
              <div className='mt-6 max-w-xs mx-auto'>
                <div className='h-2 bg-gray-700 rounded-full overflow-hidden'>
                  <div className='h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-progress'></div>
                </div>
                <p className='text-xs text-gray-500 mt-4 flex items-center justify-center gap-2'>
                  <Loader2 size={12} className='animate-spin' /> Ne bougez pas votre carte
                </p>
              </div>
            )}
            <div className='mt-6 flex justify-center gap-2'>
              <Shield size={14} className='text-green-400' />
              <span className='text-xs text-gray-500'>Paiement sécurisé NFC</span>
            </div>
          </div>
        )}

        {/* Footer sécurisé */}
        <div className='mt-8 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Shield size={12} />
            Transaction sécurisée par NFC Encryption
            <CheckCircle size={12} className='text-green-400' />
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(6, 182, 212, 0); }
          100% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0); }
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
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out;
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
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button {
          opacity: 0.5;
        }
      `}</style>
      
    </div>
  );
}