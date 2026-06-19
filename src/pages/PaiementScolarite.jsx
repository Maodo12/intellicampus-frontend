import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, GraduationCap, Wallet, Smartphone, Shield, 
  CheckCircle, Loader2, Zap, Clock, CreditCard,
  Building2, FileText, Calendar, AlertCircle,
  Phone, Radio, Users, Banknote, Sparkles, IdCard,
  Search, Eye, Download
} from 'lucide-react';

export default function PaiementScolarite() {
  const navigate = useNavigate();
  const [step, setStep] = useState('login');
  const [loading, setLoading] = useState(false);
  const [student, setStudent] = useState(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [selectedInstallment, setSelectedInstallment] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [mobileMoneyProvider, setMobileMoneyProvider] = useState('orange');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);

  // Base de données simulée des étudiants
  const studentsDB = [
    { 
      id: 1, 
      name: 'Amadou Diallo', 
      studentId: 'ESP-2024-0042',
      phone: '7712345678',
      class: 'L3 Informatique',
      annee: '2024-2025',
      montantTotal: 150000,
      mensualites: [
        { mois: 'Octobre 2024', montant: 15000, paye: true, date: '05/10/2024' },
        { mois: 'Novembre 2024', montant: 15000, paye: true, date: '10/11/2024' },
        { mois: 'Décembre 2024', montant: 15000, paye: true, date: '08/12/2024' },
        { mois: 'Janvier 2025', montant: 15000, paye: false, date: null },
        { mois: 'Février 2025', montant: 15000, paye: false, date: null },
        { mois: 'Mars 2025', montant: 15000, paye: false, date: null },
        { mois: 'Avril 2025', montant: 15000, paye: false, date: null },
        { mois: 'Mai 2025', montant: 15000, paye: false, date: null },
        { mois: 'Juin 2025', montant: 15000, paye: false, date: null },
      ],
      montantPaye: 45000,
      montantRestant: 105000,
      moisPayes: 3,
      moisTotal: 9,
      aJour: false
    },
    { 
      id: 2, 
      name: 'Fatou Ndiaye', 
      studentId: 'ESP-2024-0078',
      phone: '7723456789',
      class: 'L3 Mathématiques',
      annee: '2024-2025',
      montantTotal: 150000,
      mensualites: [
        { mois: 'Octobre 2024', montant: 15000, paye: true, date: '04/10/2024' },
        { mois: 'Novembre 2024', montant: 15000, paye: true, date: '12/11/2024' },
        { mois: 'Décembre 2024', montant: 15000, paye: true, date: '09/12/2024' },
        { mois: 'Janvier 2025', montant: 15000, paye: true, date: '15/01/2025' },
        { mois: 'Février 2025', montant: 15000, paye: true, date: '10/02/2025' },
        { mois: 'Mars 2025', montant: 15000, paye: true, date: '05/03/2025' },
        { mois: 'Avril 2025', montant: 15000, paye: false, date: null },
        { mois: 'Mai 2025', montant: 15000, paye: false, date: null },
        { mois: 'Juin 2025', montant: 15000, paye: false, date: null },
      ],
      montantPaye: 90000,
      montantRestant: 60000,
      moisPayes: 6,
      moisTotal: 9,
      aJour: true
    },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const foundStudent = studentsDB.find(s => 
      s.studentId === loginIdentifier || 
      s.phone === loginIdentifier
    );
    
    if (foundStudent) {
      setStudent(foundStudent);
      setStep('dashboard');
    } else {
      alert('Étudiant non trouvé. Vérifiez votre numéro de carte ou téléphone.');
    }
  };

  const handleSelectInstallment = (installment) => {
    setSelectedInstallment(installment.id);
    if (installment.amount) {
      setPaymentAmount(installment.amount.toString());
    } else {
      setPaymentAmount('');
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    const amountNum = parseFloat(paymentAmount);
    
    if (!amountNum || amountNum <= 0) {
      alert('Veuillez entrer un montant valide');
      return;
    }
    
    if (amountNum > student.montantRestant) {
      alert(`Le montant ne peut pas dépasser le solde restant : ${student.montantRestant.toLocaleString()} FCFA`);
      return;
    }

    if (!phoneNumber || phoneNumber.length < 9) {
      alert('Veuillez entrer un numéro de téléphone valide');
      return;
    }
    
    setStep('mobile_money_auth');
    setLoading(true);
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
    
    // Mettre à jour les mensualités
    const amountPaid = parseFloat(paymentAmount);
    let remainingAmount = amountPaid;
    const updatedMensualites = [...student.mensualites];
    let moisPayesCount = student.moisPayes;
    
    for (let i = 0; i < updatedMensualites.length && remainingAmount > 0; i++) {
      if (!updatedMensualites[i].paye) {
        updatedMensualites[i].paye = true;
        updatedMensualites[i].date = new Date().toLocaleDateString('fr-FR');
        remainingAmount -= updatedMensualites[i].montant;
        moisPayesCount++;
      }
    }
    
    const newMontantPaye = student.montantPaye + amountPaid;
    const newMontantRestant = student.montantTotal - newMontantPaye;
    const newAJour = moisPayesCount >= (new Date().getMonth() - 9 + 1);
    
    setStudent({
      ...student,
      mensualites: updatedMensualites,
      montantPaye: newMontantPaye,
      montantRestant: newMontantRestant,
      moisPayes: moisPayesCount,
      aJour: newAJour
    });
    
    alert(`✅ Paiement de ${amountPaid.toLocaleString()} FCFA effectué avec succès !\n💰 Nouveau solde restant: ${newMontantRestant.toLocaleString()} FCFA\n📱 Reçu envoyé par SMS`);
    setStep('dashboard');
    setShowOTP(false);
    setOtpCode('');
  };

  const handleCancel = () => {
    setStep('dashboard');
    setShowOTP(false);
    setOtpCode('');
  };

  const generateInvoice = () => {
    setShowInvoice(true);
  };

  const downloadInvoice = () => {
    alert('📄 Facture téléchargée (PDF)');
  };

  const installments = [
    { id: 'mensuel', name: 'Paiement mensuel', amount: 15000, discount: 0 },
    { id: 'trimestriel', name: 'Paiement trimestriel', amount: 45000, discount: 0 },
    { id: 'semestriel', name: 'Paiement semestriel', amount: 75000, discount: 0 },
    { id: 'annuel', name: 'Paiement annuel', amount: student?.montantRestant || 0, discount: 5000 },
    { id: 'custom', name: 'Montant personnalisé', amount: null, discount: 0 },
  ];

  const mobileProviders = [
    { id: 'orange', name: 'Orange Money', icon: Radio, color: 'orange' },
    { id: 'wave', name: 'Wave', icon: Users, color: 'blue' },
    { id: 'free', name: 'Free Money', icon: Building2, color: 'red' },
  ];

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden'>
      
      {/* Effet de fond */}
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
                <GraduationCap size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent'>
                IntelliCampus - Scolarité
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

      <div className='max-w-4xl mx-auto px-4 py-8 relative z-10'>
        
        {/* Écran de connexion */}
        {step === 'login' && (
          <div className='animate-fade-in'>
            <div className='text-center mb-8'>
              <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg mb-4 animate-float'>
                <IdCard size={36} className='text-white' />
              </div>
              <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
                Espace Scolarité
              </h2>
              <p className='text-gray-400 mt-1'>Connectez-vous avec votre carte étudiant ou téléphone</p>
            </div>

            <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-md mx-auto'>
              <form onSubmit={handleLogin} className='space-y-6'>
                <div>
                  <label className='text-sm text-gray-400 mb-2 block'>Numéro de carte étudiant ou téléphone</label>
                  <div className='relative'>
                    <IdCard size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                    <input
                      type='text'
                      placeholder='ESP-2024-0042 ou 7712345678'
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      className='w-full pl-10 pr-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                      required
                    />
                  </div>
                  <p className='text-xs text-gray-500 mt-2'>Exemple: ESP-2024-0042 ou 7712345678</p>
                </div>
                <button type='submit' className='w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition font-bold'>
                  Se connecter
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Dashboard scolarité */}
        {step === 'dashboard' && student && (
          <div className='animate-fade-in'>
            {/* En-tête */}
            <div className='text-center mb-8'>
              <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg mb-4 animate-float'>
                <GraduationCap size={36} className='text-white' />
              </div>
              <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
                Paiement de la scolarité
              </h2>
              <p className='text-gray-400 mt-1'>Année académique {student.annee}</p>
            </div>

            {/* Profil étudiant */}
            <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6'>
              <div className='flex items-center gap-4'>
                <div className='w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center'>
                  <span className='text-2xl font-bold'>{student.name.charAt(0)}</span>
                </div>
                <div className='flex-1'>
                  <h3 className='text-xl font-bold'>{student.name}</h3>
                  <p className='text-gray-400'>{student.studentId} • {student.class}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${student.aJour ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  {student.aJour ? '✅ À jour' : '⚠️ En retard'}
                </div>
              </div>
            </div>

            {/* Statistiques */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
              <div className='bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl p-4 border border-cyan-500/30'>
                <p className='text-gray-400 text-sm'>Total scolarité</p>
                <p className='text-2xl font-bold text-cyan-400'>{student.montantTotal.toLocaleString()} FCFA</p>
              </div>
              <div className='bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-green-500/30'>
                <p className='text-gray-400 text-sm'>Déjà payé</p>
                <p className='text-2xl font-bold text-green-400'>{student.montantPaye.toLocaleString()} FCFA</p>
              </div>
              <div className='bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl p-4 border border-orange-500/30'>
                <p className='text-gray-400 text-sm'>Reste à payer</p>
                <p className='text-2xl font-bold text-orange-400'>{student.montantRestant.toLocaleString()} FCFA</p>
              </div>
            </div>

            {/* Barre de progression */}
            <div className='bg-white/5 rounded-xl p-4 mb-6'>
              <div className='flex justify-between text-sm mb-2'>
                <span>Progression mensuelle</span>
                <span>{student.moisPayes}/{student.moisTotal} mois payés</span>
              </div>
              <div className='h-3 bg-gray-700 rounded-full overflow-hidden'>
                <div className='h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full' style={{ width: `${(student.moisPayes / student.moisTotal) * 100}%` }}></div>
              </div>
              <div className='grid grid-cols-9 gap-1 mt-3'>
                {student.mensualites.map((m, index) => (
                  <div key={index} className={`h-2 rounded-full ${m.paye ? 'bg-green-500' : 'bg-red-500'}`} title={m.mois}></div>
                ))}
              </div>
            </div>

            {/* Formulaire de paiement */}
            <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10'>
              <h3 className='font-bold text-lg mb-4'>Effectuer un paiement</h3>
              
              <div className='space-y-4'>
                <div>
                  <label className='text-sm text-gray-400 mb-2 block'>Choisissez le montant</label>
                  <div className='grid grid-cols-2 gap-2'>
                    {installments.map((inst) => (
                      <button
                        key={inst.id}
                        type='button'
                        onClick={() => handleSelectInstallment(inst)}
                        className={`p-3 rounded-xl transition-all duration-300 text-left ${
                          selectedInstallment === inst.id
                            ? 'bg-gradient-to-r from-blue-500/20 to-blue-600/20 border border-blue-500/50'
                            : 'bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className='flex justify-between items-center'>
                          <span className='text-sm'>{inst.name}</span>
                          {inst.amount && (
                            <span className='font-bold text-blue-400'>{inst.amount.toLocaleString()} FCFA</span>
                          )}
                        </div>
                        {inst.discount > 0 && (
                          <p className='text-xs text-green-400 mt-1'>Économisez {inst.discount} FCFA</p>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedInstallment === 'custom' && (
                  <div>
                    <label className='text-sm text-gray-400 mb-2 block'>Montant personnalisé</label>
                    <div className='relative'>
                      <input
                        type='number'
                        placeholder="Entrez un montant"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        className='w-full px-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition text-center'
                        min='1000'
                        step='1000'
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className='text-sm text-gray-400 mb-2 block'>Mode de paiement</label>
                  <div className='grid grid-cols-2 gap-3'>
                    <button
                      type='button'
                      onClick={() => setPaymentMethod('orange_money')}
                      className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                        paymentMethod === 'orange_money'
                          ? 'bg-gradient-to-r from-orange-500 to-orange-700 shadow-lg'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      <Radio size={18} /> Orange Money
                    </button>
                    <button
                      type='button'
                      onClick={() => setPaymentMethod('wave')}
                      className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                        paymentMethod === 'wave'
                          ? 'bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      <Users size={18} /> Wave
                    </button>
                  </div>
                </div>

                <div>
                  <label className='text-sm text-gray-400 mb-2 block'>Numéro de téléphone</label>
                  <div className='relative'>
                    <Phone size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                    <input
                      type='tel'
                      placeholder='77 123 45 67'
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className='w-full pl-10 pr-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                    />
                  </div>
                </div>

                <div className='flex gap-3 pt-4'>
                  <button 
                    onClick={generateInvoice}
                    className='flex-1 py-3 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 transition flex items-center justify-center gap-2'
                  >
                    <FileText size={18} /> Voir facture
                  </button>
                  <button 
                    onClick={handlePayment}
                    disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
                    className='flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition font-bold disabled:opacity-50'
                  >
                    Payer
                  </button>
                </div>
              </div>
            </div>
          </div>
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
                className='w-full px-4 py-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition text-center text-xl tracking-widest'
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

        {/* Modal Facture */}
        {showInvoice && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
            <div className='bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 w-full max-w-md border border-white/20 animate-fade-in'>
              <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center'>
                    <FileText size={18} />
                  </div>
                  <h3 className='text-xl font-bold'>Facture scolarité</h3>
                </div>
                <button onClick={() => setShowInvoice(false)} className='text-gray-400 hover:text-white'>✕</button>
              </div>
              
              <div className='space-y-3 text-sm'>
                <div className='border-b border-white/10 pb-2'>
                  <p className='text-gray-400'>Étudiant</p>
                  <p className='font-bold'>{student.name}</p>
                  <p className='text-gray-400 text-xs'>{student.studentId}</p>
                </div>
                <div className='border-b border-white/10 pb-2'>
                  <p className='text-gray-400'>Classe</p>
                  <p>{student.class}</p>
                </div>
                <div className='border-b border-white/10 pb-2'>
                  <p className='text-gray-400'>Année académique</p>
                  <p>{student.annee}</p>
                </div>
                <div className='border-b border-white/10 pb-2'>
                  <p className='text-gray-400'>Montant total</p>
                  <p className='font-bold text-cyan-400'>{student.montantTotal.toLocaleString()} FCFA</p>
                </div>
                <div className='border-b border-white/10 pb-2'>
                  <p className='text-gray-400'>Déjà payé</p>
                  <p className='font-bold text-green-400'>{student.montantPaye.toLocaleString()} FCFA</p>
                </div>
                <div>
                  <p className='text-gray-400'>Reste à payer</p>
                  <p className='font-bold text-orange-400'>{student.montantRestant.toLocaleString()} FCFA</p>
                </div>
                <div className='flex gap-3 pt-4'>
                  <button onClick={() => setShowInvoice(false)} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>
                    Fermer
                  </button>
                  <button onClick={downloadInvoice} className='flex-1 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition flex items-center justify-center gap-2'>
                    <Download size={14} /> Télécharger
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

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
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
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
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
      
    </div>
  );
}