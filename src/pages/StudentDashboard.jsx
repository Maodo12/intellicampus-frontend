import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  User, LogOut, Wallet, TrendingUp, Smartphone, RefreshCw, 
  Calendar, CreditCard, Zap, Lightbulb, MapPin, 
  ChevronLeft, ChevronRight, Search, History,
  PlusCircle, Headphones, Camera, Gift, Coffee, BookOpen,
  Printer, Utensils, GraduationCap, Car, FileText
} from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotification, setShowNotification] = useState(true);
  const [balance, setBalance] = useState(12500);
  const [animateBalance, setAnimateBalance] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/UCAD_Monument.jpg/1024px-UCAD_Monument.jpg",
      fallback: "https://picsum.photos/id/104/1200/400",
      title: "Université Cheikh Anta Diop (UCAD)",
      description: "Le plus grand campus d'Afrique de l'Ouest",
      badge: "🏛️ Campus historique"
    },
    {
      id: 2,
      image: "https://www.esp.sn/sites/default/files/styles/scale_crop_1200x630/public/images/esp_batiment_principal.jpg",
      fallback: "https://picsum.photos/id/96/1200/400",
      title: "École Supérieure Polytechnique (ESP)",
      description: "L'excellence technologique sénégalaise",
      badge: "🎓 ESP Dakar"
    },
    {
      id: 3,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Bibliotheque_UCAD.jpg/1024px-Bibliotheque_UCAD.jpg",
      fallback: "https://picsum.photos/id/26/1200/400",
      title: "Bibliothèque centrale UCAD",
      description: "Horaires étendus jusqu'à 22h pendant les examens",
      badge: "📚 Bibliothèque"
    },
    {
      id: 4,
      image: "https://www.esp.sn/sites/default/files/styles/scale_crop_800x600/public/images/esp_laboratoire.jpg",
      fallback: "https://picsum.photos/id/96/1200/400",
      title: "Laboratoires ESP",
      description: "Paiement NFC disponible dans tous les laboratoires",
      badge: "🔬 Recherche"
    },
    {
      id: 5,
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/UCAD_resto_U.jpg/1024px-UCAD_resto_U.jpg",
      fallback: "https://picsum.photos/id/127/1200/400",
      title: "Restaurant universitaire",
      description: "Payez avec votre carte NFC au RU",
      badge: "🍽️ Resto U"
    }
  ];

  const handleImageError = (e, fallbackUrl) => {
    if (e.target.src !== fallbackUrl) {
      e.target.src = fallbackUrl;
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const formatTime = () => {
    return currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const refreshBalance = () => {
    setAnimateBalance(true);
    setTimeout(() => setAnimateBalance(false), 500);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowSearchResults(value.length > 0);
  };

  const recentTransactions = [
    { id: 1, date: '06/06/2026', time: '12:30', service: 'Restaurant universitaire UCAD', amount: 1500, status: 'success', icon: Utensils },
    { id: 2, date: '05/06/2026', time: '10:15', service: 'Photocopie ESP', amount: 500, status: 'success', icon: Printer },
    { id: 3, date: '04/06/2026', time: '14:45', service: 'Bibliothèque UCAD', amount: 750, status: 'pending', icon: BookOpen },
    { id: 4, date: '03/06/2026', time: '09:00', service: 'Cafétéria ESP', amount: 1200, status: 'success', icon: Coffee },
  ];

  const quickActions = [
    { name: 'Payer', icon: CreditCard, color: 'blue', action: () => navigate('/paiement') },
    { name: 'Recharger', icon: PlusCircle, color: 'green', action: () => navigate('/recharge') },
    { name: 'Scolarité', icon: GraduationCap, color: 'indigo', action: () => navigate('/paiement-scolarite') },
    { name: 'Covoiturage', icon: Car, color: 'amber', action: () => navigate('/covoiturage') },
    { name: 'Plan campus', icon: MapPin, color: 'purple', action: () => navigate('/plan-campus') },
    { name: 'Justifier', icon: FileText, color: 'orange', action: () => navigate('/justification-absence') },
    { name: 'Historique', icon: History, color: 'cyan', action: () => navigate('/historique') },
    { name: 'Profil', icon: User, color: 'pink', action: () => navigate('/profile') },
    { name: 'Support', icon: Headphones, color: 'red', action: () => alert('Support technique UCAD/ESP: 33 825 00 00') },
  ];

  return (
    <div className='min-h-screen bg-gray-50 text-gray-900'>
      
      {/* Notification */}
      {showNotification && (
        <div className='fixed top-4 right-4 z-50 animate-slide-in-right bg-white shadow-xl rounded-2xl p-4 max-w-sm border border-gray-200'>
          <div className='flex items-start gap-3'>
            <div className='w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white'>
              <GraduationCap size={20} />
            </div>
            <div className='flex-1'>
              <p className='font-bold text-gray-900'>Bienvenue à l'UCAD !</p>
              <p className='text-sm text-gray-600'>Carte NFC active sur tout le campus</p>
            </div>
            <button onClick={() => setShowNotification(false)} className='text-gray-400 hover:text-gray-600 transition'>
              ✕
            </button>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className='bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-sm'>
                <GraduationCap size={16} />
              </div>
              <h1 className='text-xl font-bold text-gray-900'>
                IntelliCampus - UCAD/ESP
              </h1>
            </div>
            
            <div className='hidden md:block relative'>
              <div className='relative'>
                <input
                  type='text'
                  placeholder='Rechercher un service UCAD/ESP...'
                  value={searchTerm}
                  onChange={handleSearch}
                  className='w-96 px-4 py-2 pl-10 rounded-xl bg-gray-100 border border-gray-200 focus:border-blue-500 focus:outline-none transition-all text-sm text-gray-900 placeholder-gray-400'
                />
                <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              </div>
              {showSearchResults && (
                <div className='absolute top-full mt-2 w-full bg-white shadow-xl rounded-xl border border-gray-200 overflow-hidden z-50'>
                  <div className='p-2 text-xs text-gray-500 border-b border-gray-100'>Résultats pour "{searchTerm}"</div>
                  <div className='p-3 hover:bg-gray-50 cursor-pointer transition flex items-center gap-2 text-gray-700'>
                    <Utensils size={16} /> Restaurant UCAD
                  </div>
                  <div className='p-3 hover:bg-gray-50 cursor-pointer transition flex items-center gap-2 text-gray-700'>
                    <BookOpen size={16} /> Bibliothèque UCAD
                  </div>
                  <div className='p-3 hover:bg-gray-50 cursor-pointer transition flex items-center gap-2 text-gray-700'>
                    <Smartphone size={16} /> Laboratoires ESP
                  </div>
                </div>
              )}
            </div>
            
            <div className='flex items-center gap-3'>
              <div className='hidden md:block text-right'>
                <p className='text-xs text-gray-500'>Dakar, Sénégal</p>
                <p className='text-sm font-mono text-blue-600 font-bold'>{formatTime()}</p>
              </div>
              
              <button 
                onClick={() => navigate('/profile')} 
                className='group relative w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-md text-white'
              >
                <User size={18} />
              </button>
              
              <button 
                onClick={handleLogout} 
                className='px-4 py-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 transition-all duration-300 text-sm font-medium flex items-center gap-2'
              >
                <LogOut size={14} /> Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        
        {/* En-tête */}
        <div className='mb-8'>
          <div className='flex justify-between items-end flex-wrap gap-4'>
            <div>
              <h2 className='text-4xl font-bold text-gray-900'>
                Tableau de bord
              </h2>
              <p className='text-gray-600 mt-1'>Campus UCAD - ESP | Paiement NFC sécurisé</p>
            </div>
            <div className='flex gap-2'>
              <div className='px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm flex items-center gap-2 text-gray-600'>
                <MapPin size={14} /> UCAD, Dakar
              </div>
              <div className='px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm flex items-center gap-2 text-gray-600'>
                <Calendar size={14} /> {formatDate()}
              </div>
            </div>
          </div>
        </div>
        
        {/* Carrousel */}
        <div className='mb-8 relative group'>
          <div className='relative overflow-hidden rounded-2xl shadow-lg'>
            <div 
              className='flex transition-transform duration-700 ease-out'
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide) => (
                <div key={slide.id} className='w-full flex-shrink-0 relative'>
                  <img 
                    src={slide.image} 
                    alt={slide.title}
                    className='w-full h-72 md:h-96 object-cover'
                    loading="lazy"
                    onError={(e) => handleImageError(e, slide.fallback)}
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>
                  <div className='absolute bottom-0 left-0 right-0 p-8 text-white'>
                    <span className='inline-block px-4 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full text-xs font-bold mb-3 shadow-lg'>
                      {slide.badge}
                    </span>
                    <h3 className='text-2xl md:text-3xl font-bold'>{slide.title}</h3>
                    <p className='text-gray-200 text-sm md:text-base mt-2'>{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={prevSlide}
              className='absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-3 text-white transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm'
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={nextSlide}
              className='absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 rounded-full p-3 text-white transition-all duration-300 opacity-0 group-hover:opacity-100 backdrop-blur-sm'
            >
              <ChevronRight size={20} />
            </button>
            
            <div className='absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2'>
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentSlide === index 
                      ? 'w-10 h-1.5 bg-gradient-to-r from-blue-500 to-blue-600' 
                      : 'w-2 h-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Grille principale */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          
          {/* Colonne de gauche */}
          <div className='space-y-6'>
            
            {/* Carte Solde */}
            <div className='relative group overflow-hidden bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500'>
              <div className='absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700'></div>
              <div className='relative p-6'>
                <div className='flex justify-between items-start mb-4'>
                  <div className='p-3 rounded-xl bg-blue-50'>
                    <Wallet size={24} className='text-blue-600' />
                  </div>
                  <div className='flex gap-1'>
                    <span className='w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse'></span>
                    <span className='w-1.5 h-1.5 bg-blue-500 rounded-full'></span>
                    <span className='w-1.5 h-1.5 bg-blue-500 rounded-full'></span>
                  </div>
                </div>
                <p className='text-gray-500 text-sm mb-1'>Solde disponible</p>
                <p className={`text-5xl font-bold text-gray-900 transition-all duration-300 ${animateBalance ? 'scale-110' : ''}`}>
                  {balance.toLocaleString()} FCFA
                </p>
                <button 
                  onClick={refreshBalance}
                  className='mt-4 text-xs text-blue-600 hover:text-blue-700 transition flex items-center gap-1'
                >
                  <RefreshCw size={12} /> Actualiser
                </button>
              </div>
            </div>
            
            {/* Carte Transactions */}
            <div className='bg-white rounded-2xl border border-gray-200 p-6 shadow-sm'>
              <div className='flex justify-between items-start mb-4'>
                <div className='p-3 rounded-xl bg-green-50'>
                  <TrendingUp size={24} className='text-green-600' />
                </div>
                <span className='text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full'>+12%</span>
              </div>
              <p className='text-gray-500 text-sm mb-1'>Transactions ce mois</p>
              <p className='text-4xl font-bold text-gray-900'>8</p>
              <div className='mt-4 h-1.5 bg-gray-200 rounded-full overflow-hidden'>
                <div className='h-full w-2/3 bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-slide'></div>
              </div>
              <p className='text-xs text-gray-500 mt-3'>Objectif mensuel : 12 transactions</p>
            </div>
            
            {/* Carte NFC */}
            <div className='bg-white rounded-2xl border border-gray-200 p-6 shadow-sm'>
              <div className='flex justify-between items-start mb-4'>
                <div className='p-3 rounded-xl bg-purple-50'>
                  <Smartphone size={24} className='text-purple-600' />
                </div>
                <div className='flex items-center gap-1'>
                  <div className='w-2 h-2 bg-green-500 rounded-full animate-ping'></div>
                  <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                </div>
              </div>
              <p className='text-gray-500 text-sm mb-1'>Statut carte NFC UCAD/ESP</p>
              <p className='text-3xl font-bold text-purple-600 flex items-center gap-2'>
                Active
                <span className='text-sm font-normal text-gray-400'>✓</span>
              </p>
              <p className='text-xs text-gray-500 mt-4'>Dernière utilisation : Restaurant UCAD 12:30</p>
              <div className='mt-4 h-px bg-gray-200'></div>
              <div className='mt-4 flex justify-between text-xs'>
                <span className='text-gray-500'>ID: UCAD-ESP-1234</span>
                <span className='text-blue-600'>Sécurisé</span>
              </div>
            </div>
          </div>
          
          {/* Colonne du milieu - Transactions */}
          <div className='lg:col-span-1 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden'>
            <div className='p-6 border-b border-gray-200'>
              <div className='flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                  <History size={20} className='text-gray-700' />
                  <h3 className='text-lg font-bold text-gray-900'>Transactions UCAD/ESP</h3>
                </div>
                <button 
                  onClick={() => navigate('/historique')} 
                  className='group flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-all duration-300 text-sm'
                >
                  <span>Voir tout</span>
                  <ChevronRight size={14} className='group-hover:translate-x-1 transition' />
                </button>
              </div>
            </div>
            
            <div className='divide-y divide-gray-100 max-h-96 overflow-y-auto'>
              {recentTransactions.map((transaction, index) => {
                const Icon = transaction.icon;
                return (
                  <div 
                    key={transaction.id} 
                    className='p-4 hover:bg-gray-50 transition-all duration-300 cursor-pointer group'
                  >
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center group-hover:scale-110 transition'>
                          <Icon size={20} className='text-gray-700' />
                        </div>
                        <div>
                          <p className='font-medium text-gray-900'>{transaction.service}</p>
                          <p className='text-xs text-gray-500'>{transaction.date} à {transaction.time}</p>
                        </div>
                      </div>
                      <div className='text-right'>
                        <p className={`font-bold ${transaction.status === 'success' ? 'text-red-500' : 'text-yellow-600'}`}>
                          -{transaction.amount} FCFA
                        </p>
                        {transaction.status === 'pending' && (
                          <span className='text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full'>En attente</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Colonne de droite */}
          <div className='space-y-6'>
            
            {/* Actions rapides */}
            <div className='bg-white rounded-2xl border border-gray-200 p-6 shadow-sm'>
              <h3 className='font-bold mb-5 flex items-center gap-2 text-gray-900'>
                <Zap size={18} /> Services UCAD/ESP
              </h3>
              <div className='grid grid-cols-3 gap-2'>
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  const colorMap = {
                    blue: 'from-blue-500/20 to-blue-600/20 border-blue-500/50 text-blue-600',
                    green: 'from-green-500/20 to-green-600/20 border-green-500/50 text-green-600',
                    indigo: 'from-indigo-500/20 to-indigo-600/20 border-indigo-500/50 text-indigo-600',
                    amber: 'from-amber-500/20 to-amber-600/20 border-amber-500/50 text-amber-600',
                    purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/50 text-purple-600',
                    orange: 'from-orange-500/20 to-orange-600/20 border-orange-500/50 text-orange-600',
                    cyan: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/50 text-cyan-600',
                    pink: 'from-pink-500/20 to-pink-600/20 border-pink-500/50 text-pink-600',
                    red: 'from-red-500/20 to-red-600/20 border-red-500/50 text-red-600',
                  };
                  const colors = colorMap[action.color] || 'from-gray-500/20 to-gray-600/20 border-gray-500/50 text-gray-600';
                  return (
                    <button
                      key={index}
                      onClick={action.action}
                      className={`group flex flex-col items-center gap-2 p-2 rounded-xl bg-white border border-gray-200 hover:border-transparent transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${colors}`}
                    >
                      <Icon size={18} className="group-hover:scale-110 transition-transform duration-300" />
                      <span className='text-xs font-medium text-center'>{action.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* Widget Astuce */}
            <div className='bg-blue-50 rounded-2xl border border-blue-200 p-5 relative overflow-hidden group'>
              <div className='absolute -top-10 -right-10 w-32 h-32 bg-blue-200 rounded-full blur-2xl group-hover:scale-150 transition duration-700'></div>
              <div className='relative flex items-start gap-3'>
                <Lightbulb size={28} className="animate-bounce text-blue-600" />
                <div>
                  <p className='font-bold text-blue-700'>Astuce UCAD</p>
                  <p className='text-sm text-gray-700 mt-1'>Utilisez votre carte NFC au Restaurant Universitaire pour payer plus rapidement !</p>
                  <button className='mt-3 text-xs text-blue-600 hover:text-blue-700 transition'>En savoir plus →</button>
                </div>
              </div>
            </div>
            
            {/* Widget Économies */}
            <div className='bg-white rounded-2xl border border-gray-200 p-5 shadow-sm'>
              <div className='flex justify-between items-center mb-3'>
                <p className='text-sm text-gray-600'>Économies ce mois</p>
                <span className='text-green-600 text-sm font-bold'>+5%</span>
              </div>
              <p className='text-3xl font-bold text-green-600'>2 450 FCFA</p>
              <div className='mt-3 h-1.5 bg-gray-200 rounded-full overflow-hidden'>
                <div className='h-full w-3/4 bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-slide'></div>
              </div>
              <p className='text-xs text-gray-500 mt-3'>Économies réalisées au RU UCAD</p>
            </div>
            
            {/* Bannière événementielle */}
            <div className='bg-amber-50 rounded-2xl border border-amber-200 p-4 cursor-pointer hover:scale-105 transition duration-300'>
              <div className='flex items-center justify-between flex-wrap gap-4'>
                <div className='flex items-center gap-3'>
                  <Gift size={28} className='text-amber-600' />
                  <div>
                    <p className='font-bold text-amber-700'>Journée Portes Ouvertes ESP</p>
                    <p className='text-xs text-gray-600'>15 juin 2026 - Grand Amphithéâtre ESP</p>
                  </div>
                </div>
                <button className='px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-sm transition font-medium'>
                  S'inscrire →
                </button>
              </div>
            </div>

            {/* Widget Partenaires */}
            <div className='bg-white rounded-2xl border border-gray-200 p-4 shadow-sm'>
              <p className='text-xs text-gray-500 text-center flex items-center justify-center gap-2'>
                <CreditCard size={12} /> Partenaires NFC : Restaurant UCAD • Bibliothèque • Laboratoires ESP • Cafétéria
              </p>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className='mt-12 pt-6 border-t border-gray-200 text-center text-gray-500 text-xs'>
          <p>© 2026 IntelliCampus - UCAD / ESP | Solution de paiement intelligente | Sécurisé par NFC Encryption</p>
          <p className='mt-1'>Université Cheikh Anta Diop de Dakar (UCAD) - École Supérieure Polytechnique (ESP)</p>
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
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.8); }
          70% { transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes slide {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
          opacity: 0;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
        .animate-slide {
          animation: slide 1.5s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-bounce {
          animation: bounce 1s ease-in-out infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .overflow-y-auto::-webkit-scrollbar {
          width: 4px;
        }
        .overflow-y-auto::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.05);
          border-radius: 10px;
        }
        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 10px;
        }
      `}</style>
      
    </div>
  );
}