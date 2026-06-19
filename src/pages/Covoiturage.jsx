import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Car, Users, MapPin, Calendar, Clock,
  User, MessageCircle, Phone, PlusCircle, Search,
  Filter, ChevronRight, Star, Navigation, Wallet,
  Send, Eye, Heart
} from 'lucide-react';

export default function Covoiturage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('trajets');
  const [showModal, setShowModal] = useState(false);
  
  // Liste des trajets (simulation)
  const [trajets, setTrajets] = useState([
    { 
      id: 1, 
      conducteur: 'Amadou Diallo', 
      depart: 'UCAD', 
      arrivee: 'ESP', 
      date: '13/06/2026', 
      heure: '08h00', 
      places: 2, 
      prix: 500,
      voiture: 'Toyota Yaris',
      contact: '77 123 45 67',
      rating: 4.8
    },
    { 
      id: 2, 
      conducteur: 'Fatou Ndiaye', 
      depart: 'Pikine', 
      arrivee: 'UCAD', 
      date: '13/06/2026', 
      heure: '07h30', 
      places: 3, 
      prix: 400,
      voiture: 'Kia Picanto',
      contact: '77 234 56 78',
      rating: 4.5
    },
    { 
      id: 3, 
      conducteur: 'Moussa Sow', 
      depart: 'Dakar Centre', 
      arrivee: 'ESP', 
      date: '14/06/2026', 
      heure: '09h00', 
      places: 1, 
      prix: 600,
      voiture: 'Renault Logan',
      contact: '77 345 67 89',
      rating: 4.9
    },
  ]);

  const [mesTrajets, setMesTrajets] = useState([
    { id: 1, depart: 'UCAD', arrivee: 'ESP', date: '12/06/2026', statut: 'termine', passagers: 2 },
    { id: 2, depart: 'Dakar', arrivee: 'UCAD', date: '15/06/2026', statut: 'planifie', passagers: 1 },
  ]);

  const [newTrajet, setNewTrajet] = useState({
    depart: '', arrivee: '', date: '', heure: '', places: '', prix: '', voiture: ''
  });

  const handleSubmitTrajet = (e) => {
    e.preventDefault();
    alert('✅ Trajet publié avec succès !');
    setShowModal(false);
    setNewTrajet({ depart: '', arrivee: '', date: '', heure: '', places: '', prix: '', voiture: '' });
  };

  const handleReserver = (trajet) => {
    alert(`✅ Réservation effectuée pour le trajet ${trajet.depart} → ${trajet.arrivee}\n📞 Contactez ${trajet.conducteur}: ${trajet.contact}`);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 text-white relative overflow-hidden'>
      
      {/* Effet de fond */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse-slow'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000'></div>
      </div>

      {/* Navigation */}
      <nav className='bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-green-500 to-green-700 flex items-center justify-center shadow-lg'>
                <Car size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent'>
                IntelliCampus - Covoiturage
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

      <div className='max-w-5xl mx-auto px-4 py-8 relative z-10'>
        
        {/* En-tête */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-green-500 to-green-700 shadow-lg mb-4 animate-float'>
            <Car size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Covoiturage étudiant
          </h2>
          <p className='text-gray-400 mt-1'>Partagez vos trajets et économisez</p>
        </div>

        {/* Onglets */}
        <div className='flex gap-2 mb-6 border-b border-white/10'>
          <button
            onClick={() => setActiveTab('trajets')}
            className={`px-6 py-3 rounded-t-xl transition-all duration-300 ${activeTab === 'trajets' ? 'bg-gradient-to-r from-green-500 to-green-700 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            🚗 Trajets disponibles
          </button>
          <button
            onClick={() => setActiveTab('mes-trajets')}
            className={`px-6 py-3 rounded-t-xl transition-all duration-300 ${activeTab === 'mes-trajets' ? 'bg-gradient-to-r from-green-500 to-green-700 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            📋 Mes trajets
          </button>
        </div>

        {activeTab === 'trajets' && (
          <>
            {/* Barre de recherche */}
            <div className='flex flex-wrap gap-3 mb-6'>
              <div className='flex-1 relative'>
                <Search size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                <input
                  type='text'
                  placeholder='Départ, arrivée...'
                  className='w-full pl-10 pr-4 py-2 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition'
                />
              </div>
              <div className='flex-1 relative'>
                <Calendar size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
                <input
                  type='date'
                  className='w-full pl-10 pr-4 py-2 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition'
                />
              </div>
              <button className='px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>
                <Filter size={18} />
              </button>
            </div>

            {/* Liste des trajets */}
            <div className='space-y-4'>
              {trajets.map((trajet) => (
                <div key={trajet.id} className='bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:scale-[1.01] transition-all duration-300'>
                  <div className='flex flex-wrap gap-4'>
                    <div className='flex-1'>
                      <div className='flex items-center gap-3 mb-2'>
                        <div className='w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-green-700 flex items-center justify-center'>
                          <User size={18} />
                        </div>
                        <div>
                          <p className='font-bold'>{trajet.conducteur}</p>
                          <div className='flex items-center gap-1'>
                            <Star size={12} className='text-yellow-400 fill-yellow-400' />
                            <span className='text-sm'>{trajet.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className='flex items-center gap-2 text-gray-400 text-sm mb-2'>
                        <Car size={14} /> {trajet.voiture}
                      </div>
                      
                      <div className='flex items-center gap-2 mb-2'>
                        <MapPin size={14} className='text-green-400' />
                        <span>{trajet.depart}</span>
                        <Navigation size={12} className='text-gray-500' />
                        <MapPin size={14} className='text-red-400' />
                        <span>{trajet.arrivee}</span>
                      </div>
                      
                      <div className='flex flex-wrap gap-3 text-sm text-gray-400'>
                        <span className='flex items-center gap-1'><Calendar size={12} /> {trajet.date}</span>
                        <span className='flex items-center gap-1'><Clock size={12} /> {trajet.heure}</span>
                        <span className='flex items-center gap-1'><Users size={12} /> {trajet.places} places</span>
                      </div>
                    </div>
                    
                    <div className='text-right'>
                      <p className='text-2xl font-bold text-green-400'>{trajet.prix} FCFA</p>
                      <button 
                        onClick={() => handleReserver(trajet)}
                        className='mt-2 px-4 py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-400 text-sm transition w-full'
                      >
                        Réserver
                      </button>
                      <button className='mt-1 px-4 py-1 rounded-lg text-gray-400 text-xs hover:text-white transition flex items-center justify-center gap-1 w-full'>
                        <MessageCircle size={12} /> Contacter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bouton publier */}
            <div className='mt-6 text-center'>
              <button 
                onClick={() => setShowModal(true)}
                className='px-6 py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-700 hover:from-green-400 hover:to-green-600 transition font-bold flex items-center gap-2 mx-auto'
              >
                <PlusCircle size={18} /> Publier un trajet
              </button>
            </div>
          </>
        )}

        {activeTab === 'mes-trajets' && (
          <div className='space-y-4'>
            {mesTrajets.map((trajet) => (
              <div key={trajet.id} className='bg-white/5 rounded-2xl p-5 border border-white/10'>
                <div className='flex justify-between items-center'>
                  <div>
                    <div className='flex items-center gap-2 mb-2'>
                      <MapPin size={14} className='text-green-400' />
                      <span>{trajet.depart}</span>
                      <Navigation size={12} className='text-gray-500' />
                      <MapPin size={14} className='text-red-400' />
                      <span>{trajet.arrivee}</span>
                    </div>
                    <div className='flex gap-3 text-sm text-gray-400'>
                      <span className='flex items-center gap-1'><Calendar size={12} /> {trajet.date}</span>
                      <span className='flex items-center gap-1'><Users size={12} /> {trajet.passagers} passagers</span>
                    </div>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm ${trajet.statut === 'planifie' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                      {trajet.statut === 'planifie' ? '⏳ Planifié' : '✅ Terminé'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal publier trajet */}
        {showModal && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
            <div className='bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 w-full max-w-md border border-white/20 animate-fade-in'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-green-700 flex items-center justify-center'>
                  <Car size={18} />
                </div>
                <h3 className='text-xl font-bold'>Publier un trajet</h3>
              </div>
              <form onSubmit={handleSubmitTrajet} className='space-y-3'>
                <input type='text' placeholder='Départ' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                <input type='text' placeholder='Arrivée' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                <div className='flex gap-3'>
                  <input type='date' placeholder='Date' className='flex-1 p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                  <input type='time' placeholder='Heure' className='flex-1 p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                </div>
                <div className='flex gap-3'>
                  <input type='number' placeholder='Places' className='flex-1 p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                  <input type='number' placeholder='Prix (FCFA)' className='flex-1 p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                </div>
                <input type='text' placeholder='Modèle de voiture' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 focus:border-green-400 focus:outline-none transition' required />
                <div className='flex gap-3 pt-3'>
                  <button type='button' onClick={() => setShowModal(false)} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>Annuler</button>
                  <button type='submit' className='flex-1 py-2 rounded-xl bg-gradient-to-r from-green-500 to-green-700 hover:from-green-400 hover:to-green-600 transition font-bold'>Publier</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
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
          animation: fade-in 0.2s ease-out;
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
      `}</style>
      
    </div>
  );
}