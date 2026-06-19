import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Search, Navigation, Building2,
  GraduationCap, BookOpen, Coffee, Utensils, Smartphone,
  ChevronRight, Compass, Info, School, Users,
  Clock, CheckCircle, XCircle, Filter, Calendar,
  User, Eye, Wifi, Wind, Sun, Moon
} from 'lucide-react';

export default function PlanCampus() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [filterType, setFilterType] = useState('all'); // all, free, occupied
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedHour, setSelectedHour] = useState('10:00');

  // Liste des salles avec leurs disponibilités
  const rooms = [
    { 
      id: 1, 
      name: 'Amphi A', 
      building: 'ESP - Bâtiment Principal',
      type: 'amphi',
      capacity: 200,
      equipment: ['Tableau numérique', 'Vidéoprojecteur', 'Climatisation'],
      location: 'Nord',
      coordinates: { x: 200, y: 100 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '12:00', status: 'libre' }, { start: '14:00', end: '18:00', status: 'occupe' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '12:00', status: 'occupe' }, { start: '14:00', end: '18:00', status: 'libre' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '12:00', status: 'libre' }, { start: '14:00', end: '18:00', status: 'occupe' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '13:00', status: 'libre' }] },
      ]
    },
    { 
      id: 2, 
      name: 'Salle 204 - Informatique', 
      building: 'ESP - Bâtiment Principal',
      type: 'labo',
      capacity: 30,
      equipment: ['Ordinateurs', 'Vidéoprojecteur', 'Tableau blanc', 'WiFi'],
      location: 'Nord',
      coordinates: { x: 220, y: 140 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '12:00', status: 'occupe' }, { start: '14:00', end: '18:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '12:00', status: 'libre' }, { start: '14:00', end: '18:00', status: 'occupe' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '13:00', status: 'libre' }] },
      ]
    },
    { 
      id: 3, 
      name: 'Salle d\'étude - Travail en groupe', 
      building: 'Bibliothèque UCAD',
      type: 'etude',
      capacity: 50,
      equipment: ['Tables', 'WiFi', 'Climatisation', 'Prise électrique'],
      location: 'Est',
      coordinates: { x: 400, y: 80 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '13:00', status: 'libre' }] },
      ]
    },
    { 
      id: 4, 
      name: 'Salle 101 - TD', 
      building: 'ESP - Bâtiment Principal',
      type: 'td',
      capacity: 40,
      equipment: ['Tableau blanc', 'Vidéoprojecteur', 'Climatisation'],
      location: 'Nord-Ouest',
      coordinates: { x: 150, y: 150 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '12:00', status: 'occupe' }, { start: '14:00', end: '18:00', status: 'libre' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '12:00', status: 'libre' }, { start: '14:00', end: '18:00', status: 'occupe' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '12:00', status: 'occupe' }, { start: '14:00', end: '18:00', status: 'libre' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '13:00', status: 'libre' }] },
      ]
    },
    { 
      id: 5, 
      name: 'Coworking ESP', 
      building: 'Laboratoires ESP',
      type: 'coworking',
      capacity: 20,
      equipment: ['WiFi', 'Prise électrique', 'Tableau blanc', 'Climatisation'],
      location: 'Nord-Ouest',
      coordinates: { x: 120, y: 120 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '13:00', status: 'libre' }] },
      ]
    },
    { 
      id: 6, 
      name: 'Bibliothèque - Salle silence', 
      building: 'Bibliothèque UCAD',
      type: 'silence',
      capacity: 100,
      equipment: ['WiFi', 'Climatisation', 'Bureaux individuels', 'Prise électrique'],
      location: 'Est',
      coordinates: { x: 380, y: 100 },
      disponibilites: [
        { day: 'Lundi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mardi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Mercredi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Jeudi', hours: [{ start: '08:00', end: '20:00', status: 'libre' }] },
        { day: 'Vendredi', hours: [{ start: '08:00', end: '18:00', status: 'libre' }] },
        { day: 'Samedi', hours: [{ start: '09:00', end: '17:00', status: 'libre' }] },
      ]
    },
  ];

  // Obtenir le jour de la semaine sélectionné
  const getDayOfWeek = (date) => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return days[new Date(date).getDay()];
  };

  const currentDay = getDayOfWeek(selectedDate);
  const selectedDayData = rooms.flatMap(room => 
    room.disponibilites.filter(d => d.day === currentDay).map(d => ({ room, dayData: d }))
  );

  // Vérifier si une salle est disponible à l'heure sélectionnée
  const isRoomAvailable = (room) => {
    const dayData = room.disponibilites.find(d => d.day === currentDay);
    if (!dayData) return false;
    
    const currentHourNum = parseInt(selectedHour.split(':')[0]);
    const isAvailable = dayData.hours.some(hour => {
      const startHour = parseInt(hour.start.split(':')[0]);
      const endHour = parseInt(hour.end.split(':')[0]);
      return currentHourNum >= startHour && currentHourNum < endHour && hour.status === 'libre';
    });
    return isAvailable;
  };

  // Filtrer les salles
  const filteredRooms = rooms.filter(room => {
    if (filterType === 'free') return isRoomAvailable(room);
    if (filterType === 'occupied') return !isRoomAvailable(room);
    return true;
  }).filter(room => 
    room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.building.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeLabel = (type) => {
    switch(type) {
      case 'amphi': return 'Amphithéâtre';
      case 'labo': return 'Laboratoire';
      case 'td': return 'Salle de TD';
      case 'etude': return 'Salle d\'étude';
      case 'coworking': return 'Coworking';
      case 'silence': return 'Salle silence';
      default: return 'Salle';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'amphi': return Users;
      case 'labo': return Smartphone;
      case 'td': return Users;
      case 'etude': return BookOpen;
      case 'coworking': return Users;
      case 'silence': return BookOpen;
      default: return Building2;
    }
  };

  const getTypeColor = (type) => {
    switch(type) {
      case 'amphi': return 'text-purple-400 bg-purple-500/20';
      case 'labo': return 'text-cyan-400 bg-cyan-500/20';
      case 'td': return 'text-blue-400 bg-blue-500/20';
      case 'etude': return 'text-green-400 bg-green-500/20';
      case 'coworking': return 'text-orange-400 bg-orange-500/20';
      case 'silence': return 'text-indigo-400 bg-indigo-500/20';
      default: return 'text-gray-400 bg-white/10';
    }
  };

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
                <MapPin size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent'>
                IntelliCampus - Plan UCAD/ESP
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

      <div className='max-w-7xl mx-auto px-4 py-8 relative z-10'>
        
        {/* En-tête */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg mb-4 animate-float'>
            <Compass size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Plan du campus UCAD/ESP
          </h2>
          <p className='text-gray-400 mt-1'>Trouvez une salle disponible pour vos cours ou votre travail</p>
        </div>

        {/* Filtres de recherche */}
        <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 mb-6'>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
            {/* Barre de recherche */}
            <div className='relative'>
              <Search size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Rechercher une salle...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
              />
            </div>

            {/* Filtre de disponibilité */}
            <div className='relative'>
              <Filter size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition appearance-none'
              >
                <option value="all">Toutes les salles</option>
                <option value="free">Salles disponibles</option>
                <option value="occupied">Salles occupées</option>
              </select>
            </div>

            {/* Sélecteur de date */}
            <div className='relative'>
              <Calendar size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <input
                type='date'
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
              />
            </div>

            {/* Sélecteur d'heure */}
            <div className='relative'>
              <Clock size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <select
                value={selectedHour}
                onChange={(e) => setSelectedHour(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition appearance-none'
              >
                {Array.from({ length: 13 }, (_, i) => i + 8).map(h => (
                  <option key={h} value={`${h}:00`}>{h}:00 - {h+1}:00</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Résumé des disponibilités */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
          <div className='bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-3 text-center border border-green-500/30'>
            <p className='text-2xl font-bold text-green-400'>{rooms.filter(r => isRoomAvailable(r)).length}</p>
            <p className='text-xs text-gray-400'>Salles disponibles</p>
          </div>
          <div className='bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl p-3 text-center border border-red-500/30'>
            <p className='text-2xl font-bold text-red-400'>{rooms.filter(r => !isRoomAvailable(r)).length}</p>
            <p className='text-xs text-gray-400'>Salles occupées</p>
          </div>
          <div className='bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-3 text-center border border-blue-500/30'>
            <p className='text-2xl font-bold text-blue-400'>{rooms.length}</p>
            <p className='text-xs text-gray-400'>Total salles</p>
          </div>
        </div>

        {/* Liste des salles */}
        <div className='space-y-4'>
          {filteredRooms.length === 0 ? (
            <div className='text-center py-12 bg-white/5 rounded-2xl'>
              <Building2 size={48} className='mx-auto text-gray-600 mb-3' />
              <p className='text-gray-400'>Aucune salle trouvée</p>
            </div>
          ) : (
            filteredRooms.map((room) => {
              const Icon = getTypeIcon(room.type);
              const typeColor = getTypeColor(room.type);
              const isAvailable = isRoomAvailable(room);
              
              return (
                <div 
                  key={room.id} 
                  className={`bg-white/5 backdrop-blur-sm rounded-2xl p-5 border transition-all duration-300 hover:scale-[1.01] ${
                    isAvailable ? 'border-green-500/30 hover:border-green-500/50' : 'border-red-500/30 hover:border-red-500/50'
                  }`}
                >
                  <div className='flex flex-wrap gap-4'>
                    <div className='flex-1'>
                      <div className='flex items-start gap-3'>
                        <div className={`p-2 rounded-xl ${typeColor}`}>
                          <Icon size={20} />
                        </div>
                        <div className='flex-1'>
                          <div className='flex items-center gap-2 flex-wrap'>
                            <h3 className='font-bold text-lg'>{room.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${typeColor}`}>
                              {getTypeLabel(room.type)}
                            </span>
                            {isAvailable ? (
                              <span className='text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full flex items-center gap-1'>
                                <CheckCircle size={10} /> Disponible
                              </span>
                            ) : (
                              <span className='text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full flex items-center gap-1'>
                                <XCircle size={10} /> Occupée
                              </span>
                            )}
                          </div>
                          <p className='text-sm text-gray-400 mt-1'>{room.building}</p>
                          <div className='flex flex-wrap gap-3 mt-2 text-xs text-gray-500'>
                            <span className='flex items-center gap-1'><Users size={12} /> {room.capacity} places</span>
                            <span className='flex items-center gap-1'><MapPin size={12} /> {room.location}</span>
                          </div>
                          <div className='flex flex-wrap gap-2 mt-3'>
                            {room.equipment.map((eq, idx) => (
                              <span key={idx} className='text-xs bg-white/10 px-2 py-0.5 rounded-full'>{eq}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className='text-right min-w-[120px]'>
                      <p className='text-sm text-gray-400 mb-2'>Disponibilité</p>
                      <div className='space-y-1 text-xs'>
                        {room.disponibilites.find(d => d.day === currentDay)?.hours.map((hour, idx) => (
                          <div key={idx} className='flex items-center gap-2 justify-end'>
                            <span className='text-gray-500'>{hour.start} - {hour.end}</span>
                            {hour.status === 'libre' ? (
                              <CheckCircle size={12} className='text-green-400' />
                            ) : (
                              <XCircle size={12} className='text-red-400' />
                            )}
                          </div>
                        ))}
                      </div>
                      <button className='mt-3 px-3 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-xs transition w-full'>
                        Réserver
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Légende */}
        <div className='mt-6 bg-white/5 rounded-xl p-4'>
          <p className='text-sm text-gray-400 text-center flex items-center justify-center gap-4 flex-wrap'>
            <span className='flex items-center gap-1'><CheckCircle size={12} className='text-green-400' /> Salle disponible</span>
            <span className='flex items-center gap-1'><XCircle size={12} className='text-red-400' /> Salle occupée</span>
            <span className='flex items-center gap-1'><Users size={12} className='text-blue-400' /> Capacité</span>
            <span className='flex items-center gap-1'><Wifi size={12} className='text-cyan-400' /> WiFi inclus</span>
          </p>
        </div>

      </div>

      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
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