import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, User, Mail, IdCard, GraduationCap, Smartphone,
  Wallet, CheckCircle, Edit2, Shield, Calendar, MapPin,
  CreditCard, LogOut, Camera, Lock, Unlock, TrendingUp
} from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Amadou Diallo',
    email: 'amadou.diallo@esp.sn',
    studentId: 'ESP-2024-0042',
    class: 'L3 Informatique',
    cardId: 'NFC-****-1234',
    cardStatus: 'Active',
    balance: '12 500 FCFA',
    joinDate: 'Septembre 2024',
    phone: '+221 77 123 45 67',
    address: 'Campus UCAD, Dakar'
  });

  const [formData, setFormData] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone
  });

  const handleSave = () => {
    setProfile({
      ...profile,
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    });
    setIsEditing(false);
    alert('✅ Profil mis à jour avec succès !');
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
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg animate-pulse-slow'>
                <User size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent'>
                IntelliCampus - Mon Profil
              </h1>
            </div>
            <div className='flex items-center gap-3'>
              <button 
                onClick={() => navigate('/student')} 
                className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-300'
              >
                <ArrowLeft size={16} /> Tableau de bord
              </button>
              <button 
                onClick={() => { localStorage.clear(); navigate('/login'); }} 
                className='flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 transition-all duration-300'
              >
                <LogOut size={14} /> Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className='max-w-4xl mx-auto px-4 py-8 relative z-10'>
        
        {/* En-tête */}
        <div className='mb-8 text-center'>
          <div className='relative inline-block'>
            <div className='w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-2xl animate-float'>
              <User size={48} className='text-white' />
            </div>
            <div className='absolute bottom-0 right-0 w-8 h-8 rounded-full bg-green-500 border-2 border-slate-900 flex items-center justify-center'>
              <CheckCircle size={14} className='text-white' />
            </div>
          </div>
          <h2 className='text-3xl font-bold mt-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            {profile.name}
          </h2>
          <p className='text-gray-400 mt-1 flex items-center justify-center gap-2'>
            <Mail size={14} /> {profile.email}
          </p>
          <div className='mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs'>
            <MapPin size={12} /> {profile.address}
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8'>
          <div className='bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center'>
                <GraduationCap size={20} className='text-cyan-400' />
              </div>
              <div>
                <p className='text-gray-400 text-xs'>Classe</p>
                <p className='font-bold'>{profile.class}</p>
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center'>
                <Wallet size={20} className='text-green-400' />
              </div>
              <div>
                <p className='text-gray-400 text-xs'>Solde actuel</p>
                <p className='font-bold text-green-400'>{profile.balance}</p>
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center'>
                <Calendar size={20} className='text-purple-400' />
              </div>
              <div>
                <p className='text-gray-400 text-xs'>Membre depuis</p>
                <p className='font-bold'>{profile.joinDate}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Carte principale du profil */}
        <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
          <div className='p-6 border-b border-white/10 flex justify-between items-center'>
            <h3 className='text-lg font-bold flex items-center gap-2'>
              <User size={18} /> Informations personnelles
            </h3>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className='flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300 text-sm'
            >
              <Edit2 size={14} /> {isEditing ? 'Annuler' : 'Modifier'}
            </button>
          </div>
          
          <div className='p-6 space-y-5'>
            {/* Nom */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <User size={16} /> Nom complet
              </span>
              {isEditing ? (
                <input
                  type='text'
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className='px-4 py-2 rounded-xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all sm:w-64'
                />
              ) : (
                <span className='font-medium'>{profile.name}</span>
              )}
            </div>

            {/* Email */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <Mail size={16} /> Email
              </span>
              {isEditing ? (
                <input
                  type='email'
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className='px-4 py-2 rounded-xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all sm:w-64'
                />
              ) : (
                <span className='font-medium'>{profile.email}</span>
              )}
            </div>

            {/* Téléphone */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <Smartphone size={16} /> Téléphone
              </span>
              {isEditing ? (
                <input
                  type='tel'
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className='px-4 py-2 rounded-xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all sm:w-64'
                />
              ) : (
                <span className='font-medium'>{profile.phone}</span>
              )}
            </div>

            {/* Matricule */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <IdCard size={16} /> Matricule
              </span>
              <span className='font-medium font-mono'>{profile.studentId}</span>
            </div>

            {/* Classe */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <GraduationCap size={16} /> Classe
              </span>
              <span className='font-medium'>{profile.class}</span>
            </div>

            {/* Carte NFC */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <CreditCard size={16} /> N° Carte NFC
              </span>
              <span className='font-medium font-mono flex items-center gap-2'>
                {profile.cardId}
                <Shield size={12} className='text-green-400' />
              </span>
            </div>

            {/* Statut carte */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                {profile.cardStatus === 'Active' ? <Unlock size={16} /> : <Lock size={16} />}
                Statut carte
              </span>
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                profile.cardStatus === 'Active' 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {profile.cardStatus === 'Active' ? <CheckCircle size={12} /> : <Lock size={12} />}
                {profile.cardStatus}
              </span>
            </div>

            {/* Solde */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 pb-3 border-b border-white/10'>
              <span className='text-gray-400 flex items-center gap-2'>
                <Wallet size={16} /> Solde actuel
              </span>
              <span className='font-bold text-cyan-400 text-lg'>{profile.balance}</span>
            </div>

            {/* Date d'inscription */}
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2'>
              <span className='text-gray-400 flex items-center gap-2'>
                <Calendar size={16} /> Date d'inscription
              </span>
              <span className='text-gray-300'>{profile.joinDate}</span>
            </div>
          </div>

          {/* Bouton de sauvegarde (visible seulement en mode édition) */}
          {isEditing && (
            <div className='p-6 border-t border-white/10 bg-white/5'>
              <button 
                onClick={handleSave}
                className='w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 transition-all duration-300 font-bold shadow-lg flex items-center justify-center gap-2'
              >
                <CheckCircle size={18} /> Enregistrer les modifications
              </button>
            </div>
          )}
        </div>

        {/* Section sécurité */}
        <div className='mt-6 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-5'>
          <div className='flex items-start gap-3'>
            <div className='w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center'>
              <Shield size={20} className='text-cyan-400' />
            </div>
            <div>
              <p className='font-bold text-cyan-400'>Sécurité renforcée</p>
              <p className='text-sm text-gray-300 mt-1'>Votre carte NFC est protégée par chiffrement AES-256. Toutes les transactions sont sécurisées.</p>
              <div className='flex items-center gap-3 mt-3'>
                <span className='text-xs text-gray-400 flex items-center gap-1'>
                  <CheckCircle size={10} className='text-green-400' /> Authentification à deux facteurs
                </span>
                <span className='text-xs text-gray-400 flex items-center gap-1'>
                  <CheckCircle size={10} className='text-green-400' /> Paiement sans contact sécurisé
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='mt-6 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Shield size={12} />
            Profil sécurisé - Données chiffrées
            <CheckCircle size={12} className='text-green-400' />
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
          opacity: 0;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
      
    </div>
  );
}