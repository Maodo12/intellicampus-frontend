import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Home, Users, Calendar, Clock, Building2,
  CheckCircle, XCircle, Search, Filter, Download,
  UserPlus, UserMinus, Key, DoorOpen, MapPin,
  AlertCircle, TrendingUp, Shield, Bell, Send,
  GraduationCap, Bed, Wifi, Droplets, Zap, Eye
} from 'lucide-react';

export default function GestionChambres() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('disponibles');
  const [selectedAnnee, setSelectedAnnee] = useState('2025-2026');
  const [selectedPavillon, setSelectedPavillon] = useState('all');
  const [selectedEtage, setSelectedEtage] = useState('all');
  const [selectedChambre, setSelectedChambre] = useState(null);
  const [showReservationModal, setShowReservationModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Configuration des pavillons
  const pavillons = [
    { id: 'A', name: 'Pavillon A', etages: ['1er', '2ème', '3ème'], niveaux: ['3ème année', '4ème année', '5ème année'] },
    { id: 'B', name: 'Pavillon B', etages: ['1er', '2ème', '3ème'], niveaux: ['3ème année', '4ème année', '5ème année'] },
    { id: 'C', name: 'Pavillon C', etages: ['1er', '2ème', '3ème'], niveaux: ['3ème année', '4ème année', '5ème année'] },
    { id: 'G', name: 'Pavillon G', etages: ['1er', '2ème'], niveaux: ['1ère année', '2ème année'] },
  ];

  // Liste des chambres avec codification
  const [rooms, setRooms] = useState([
    { id: 1, code: 'A-101', pavillon: 'A', etage: '1er', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 2, code: 'A-102', pavillon: 'A', etage: '1er', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 3, code: 'A-103', pavillon: 'A', etage: '1er', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 4, code: 'A-201', pavillon: 'A', etage: '2ème', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 5, code: 'A-202', pavillon: 'A', etage: '2ème', type: 'Individuelle', capacity: 1, status: 'reservee', etudiant: 'Amadou Diallo', equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 6, code: 'B-101', pavillon: 'B', etage: '1er', type: 'Double', capacity: 2, status: 'libre', etudiant: null, equipement: ['2 Lits', '2 Bureaux', 'Armoire', 'Wifi'] },
    { id: 7, code: 'B-102', pavillon: 'B', etage: '1er', type: 'Double', capacity: 2, status: 'libre', etudiant: null, equipement: ['2 Lits', '2 Bureaux', 'Armoire', 'Wifi'] },
    { id: 8, code: 'C-101', pavillon: 'C', etage: '1er', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 9, code: 'G-101', pavillon: 'G', etage: '1er', type: 'Individuelle', capacity: 1, status: 'libre', etudiant: null, equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 10, code: 'G-102', pavillon: 'G', etage: '1er', type: 'Individuelle', capacity: 1, status: 'reservee', etudiant: 'Fatou Ndiaye', equipement: ['Lit', 'Bureau', 'Armoire', 'Wifi'] },
    { id: 11, code: 'G-201', pavillon: 'G', etage: '2ème', type: 'Double', capacity: 2, status: 'libre', etudiant: null, equipement: ['2 Lits', '2 Bureaux', 'Armoire', 'Wifi'] },
    { id: 12, code: 'G-202', pavillon: 'G', etage: '2ème', type: 'Double', capacity: 2, status: 'libre', etudiant: null, equipement: ['2 Lits', '2 Bureaux', 'Armoire', 'Wifi'] },
  ]);

  // Liste des étudiants en attente
  const [waitingStudents] = useState([
    { id: 1, name: 'Mariama Sy', studentId: 'ESP-2025-1001', class: 'L1 Informatique', niveau: '1ère année', phone: '77 678 90 12', priorite: 'boursier' },
    { id: 2, name: 'Cheikh Ndiaye', studentId: 'ESP-2025-1002', class: 'L1 Génie civil', niveau: '1ère année', phone: '77 789 01 23', priorite: 'normal' },
    { id: 3, name: 'Aminata Diop', studentId: 'ESP-2025-1003', class: 'L3 Mathématiques', niveau: '3ème année', phone: '77 890 12 34', priorite: 'boursier' },
    { id: 4, name: 'Oumar Fall', studentId: 'ESP-2025-1004', class: 'L4 Physique', niveau: '4ème année', phone: '77 901 23 45', priorite: 'normal' },
    { id: 5, name: 'Fatou Bintou', studentId: 'ESP-2025-1005', class: 'L2 Droit', niveau: '2ème année', phone: '77 012 34 56', priorite: 'boursier' },
    { id: 6, name: 'Moussa Diop', studentId: 'ESP-2025-1006', class: 'L5 Génie civil', niveau: '5ème année', phone: '77 123 45 67', priorite: 'normal' },
  ]);

  // Génération de code de réservation unique
  const generateReservationCode = (roomCode, studentId) => {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const random = Math.floor(Math.random() * 999).toString().padStart(3, '0');
    return `RES-${roomCode}-${studentId.slice(-4)}-${date}-${random}`;
  };

  // Filtrer les chambres par pavillon, étage et recherche
  const filteredRooms = rooms.filter(room => {
    if (selectedPavillon !== 'all' && room.pavillon !== selectedPavillon) return false;
    if (selectedEtage !== 'all' && room.etage !== selectedEtage) return false;
    if (searchTerm && !room.code.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const disponibilites = {
    libres: rooms.filter(r => r.status === 'libre').length,
    reservees: rooms.filter(r => r.status === 'reservee').length,
    total: rooms.length
  };

  // Obtenir les pavillons uniques
  const uniquePavillons = ['all', ...new Set(rooms.map(r => r.pavillon))];
  
  // Obtenir les étages disponibles pour le pavillon sélectionné
  const availableEtages = selectedPavillon !== 'all' 
    ? ['all', ...new Set(rooms.filter(r => r.pavillon === selectedPavillon).map(r => r.etage))]
    : ['all', ...new Set(rooms.map(r => r.etage))];

  // Réserver une chambre
  const handleReserveRoom = (room) => {
    setSelectedRoom(room);
    setShowReservationModal(true);
  };

  const confirmReservation = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const studentName = formData.get('studentName');
    const studentId = formData.get('studentId');
    const studentClass = formData.get('studentClass');
    const studentPhone = formData.get('studentPhone');

    if (!studentName || !studentId) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    // Vérifier si la chambre est déjà réservée
    if (selectedRoom.status === 'reservee') {
      alert(`❌ ÉCHEC : La chambre ${selectedRoom.code} est déjà réservée !`);
      setShowReservationModal(false);
      return;
    }

    // Générer le code de réservation
    const reservationCode = generateReservationCode(selectedRoom.code, studentId);

    // Mettre à jour le statut de la chambre
    setRooms(rooms.map(r => 
      r.id === selectedRoom.id 
        ? { ...r, status: 'reservee', etudiant: studentName, reservationCode: reservationCode, reservationDate: new Date().toLocaleDateString('fr-FR') }
        : r
    ));

    alert(`✅ RÉSERVATION CONFIRMÉE !\n\n📋 Détails :\n- Chambre : ${selectedRoom.code}\n- Pavillon : ${selectedRoom.pavillon}\n- Étage : ${selectedRoom.etage}\n- Étudiant : ${studentName}\n- ID : ${studentId}\n\n🔑 Code d'accès : ${reservationCode}\n\n📧 Notification envoyée par email/SMS.`);
    
    setShowReservationModal(false);
    setSelectedRoom(null);
  };

  // Annuler une réservation
  const handleCancelReservation = (room) => {
    if (window.confirm(`Voulez-vous vraiment annuler la réservation de la chambre ${room.code} ?`)) {
      setRooms(rooms.map(r => 
        r.id === room.id 
          ? { ...r, status: 'libre', etudiant: null, reservationCode: null, reservationDate: null }
          : r
      ));
      alert(`✅ Réservation de la chambre ${room.code} annulée avec succès !`);
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'libre') {
      return { bg: 'bg-green-500/20', text: 'text-green-400', label: '✅ Libre', icon: CheckCircle };
    }
    return { bg: 'bg-red-500/20', text: 'text-red-400', label: '🔒 Réservée', icon: XCircle };
  };

  const getPavillonInfo = (pavillon) => {
    const info = pavillons.find(p => p.id === pavillon);
    return info || { name: `Pavillon ${pavillon}`, etages: [], niveaux: [] };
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
                <Home size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent'>
                IntelliCampus - Gestion des chambres
              </h1>
            </div>
            <button 
              onClick={() => navigate('/admin')} 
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
            <Home size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Gestion des chambres
          </h2>
          <p className='text-gray-400 mt-1'>Recherchez, réservez ou annulez une chambre - Année {selectedAnnee}</p>
        </div>

        {/* Statistiques */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
          <div className='bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl p-4 border border-green-500/30'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Chambres disponibles</p>
                <p className='text-2xl font-bold text-green-400'>{disponibilites.libres}</p>
              </div>
              <DoorOpen size={28} className='text-green-400' />
            </div>
            <p className='text-xs text-gray-500 mt-2'>Prêtes à être réservées</p>
          </div>
          <div className='bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl p-4 border border-red-500/30'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Chambres réservées</p>
                <p className='text-2xl font-bold text-red-400'>{disponibilites.reservees}</p>
              </div>
              <Key size={28} className='text-red-400' />
            </div>
            <p className='text-xs text-gray-500 mt-2'>Déjà attribuées</p>
          </div>
          <div className='bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl p-4 border border-blue-500/30'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total chambres</p>
                <p className='text-2xl font-bold text-blue-400'>{disponibilites.total}</p>
              </div>
              <Building2 size={28} className='text-blue-400' />
            </div>
            <p className='text-xs text-gray-500 mt-2'>Capacité totale du campus</p>
          </div>
        </div>

        {/* Année académique */}
        <div className='bg-white/5 rounded-xl p-3 mb-6 flex justify-between items-center flex-wrap gap-3'>
          <div className='flex items-center gap-2'>
            <Calendar size={18} className='text-blue-400' />
            <span className='text-sm'>Année académique</span>
          </div>
          <select 
            value={selectedAnnee}
            onChange={(e) => setSelectedAnnee(e.target.value)}
            className='px-3 py-1 rounded-lg bg-white/10 border border-white/20'
          >
            <option>2024-2025</option>
            <option>2025-2026</option>
            <option>2026-2027</option>
          </select>
        </div>

        {/* Filtres de recherche */}
        <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 mb-6'>
          <h3 className='font-bold mb-4 flex items-center gap-2'>
            <Search size={18} /> Rechercher une chambre
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
            <div className='relative'>
              <Search size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <input
                type='text'
                placeholder='Code chambre (ex: A-101)...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
              />
            </div>
            <div className='relative'>
              <Building2 size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <select
                value={selectedPavillon}
                onChange={(e) => setSelectedPavillon(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
              >
                <option value="all">Tous les pavillons</option>
                {pavillons.map(p => (
                  <option key={p.id} value={p.id}>Pavillon {p.id} ({p.name})</option>
                ))}
              </select>
            </div>
            <div className='relative'>
              <MapPin size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
              <select
                value={selectedEtage}
                onChange={(e) => setSelectedEtage(e.target.value)}
                className='w-full pl-10 pr-4 py-2 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
              >
                <option value="all">Tous les étages</option>
                {availableEtages.filter(e => e !== 'all').map(e => (
                  <option key={e} value={e}>{e} étage</option>
                ))}
              </select>
            </div>
            <button 
              onClick={() => {
                setSearchTerm('');
                setSelectedPavillon('all');
                setSelectedEtage('all');
              }}
              className='px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {/* Liste des chambres */}
        <div className='space-y-4'>
          <div className='flex justify-between items-center'>
            <h3 className='font-bold text-lg'>Liste des chambres ({filteredRooms.length})</h3>
            <button className='px-3 py-1 rounded-lg bg-white/10 text-sm flex items-center gap-1'><Download size={14} /> Exporter</button>
          </div>
          
          {filteredRooms.length === 0 ? (
            <div className='text-center py-12 bg-white/5 rounded-2xl'>
              <Home size={48} className='mx-auto text-gray-600 mb-3' />
              <p className='text-gray-400'>Aucune chambre trouvée</p>
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {filteredRooms.map((room) => {
                const statusConfig = getStatusBadge(room.status);
                const StatusIcon = statusConfig.icon;
                const pavillonInfo = getPavillonInfo(room.pavillon);
                
                return (
                  <div key={room.id} className={`bg-white/5 rounded-xl p-5 border transition-all duration-300 hover:scale-[1.01] ${
                    room.status === 'libre' ? 'border-green-500/30 hover:border-green-500/50' : 'border-red-500/30 hover:border-red-500/50'
                  }`}>
                    <div className='flex justify-between items-start'>
                      <div className='flex-1'>
                        <div className='flex items-center gap-3 mb-2'>
                          <div className={`p-2 rounded-lg ${statusConfig.bg}`}>
                            <DoorOpen size={18} className={statusConfig.text} />
                          </div>
                          <div>
                            <p className='font-bold text-xl'>{room.code}</p>
                            <p className='text-xs text-gray-400'>{pavillonInfo.name} • {room.etage} étage</p>
                          </div>
                        </div>
                        
                        <div className='flex flex-wrap gap-2 mt-2'>
                          <span className='text-xs bg-white/10 px-2 py-0.5 rounded-full'>{room.type}</span>
                          <span className='text-xs bg-white/10 px-2 py-0.5 rounded-full'>{room.capacity} personne(s)</span>
                        </div>
                        
                        <div className='flex gap-2 mt-3 text-xs text-gray-500'>
                          {room.equipement.map((eq, i) => (
                            <span key={i} className='flex items-center gap-1'>
                              {eq === 'Wifi' ? <Wifi size={10} /> : eq === 'Lit' ? <Bed size={10} /> : null} {eq}
                            </span>
                          ))}
                        </div>

                        {room.status === 'reservee' && room.etudiant && (
                          <div className='mt-3 p-2 bg-white/5 rounded-lg'>
                            <p className='text-xs text-gray-400'>Réservé par :</p>
                            <p className='text-sm font-medium'>{room.etudiant}</p>
                            {room.reservationCode && (
                              <p className='text-xs text-cyan-400 font-mono mt-1'>Code: {room.reservationCode}</p>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className='text-right'>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${statusConfig.bg} ${statusConfig.text}`}>
                          <StatusIcon size={10} /> {statusConfig.label}
                        </span>
                        
                        {room.status === 'libre' ? (
                          <button 
                            onClick={() => handleReserveRoom(room)}
                            className='mt-3 w-full px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition text-sm font-bold'
                          >
                            Réserver
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleCancelReservation(room)}
                            className='mt-3 w-full px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 transition text-sm'
                          >
                            Annuler réservation
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Liste des étudiants en attente */}
        <div className='mt-8'>
          <h3 className='font-bold text-lg mb-4 flex items-center gap-2'>
            <Users size={18} /> Étudiants en attente de chambre ({waitingStudents.length})
          </h3>
          <div className='bg-white/5 rounded-xl overflow-hidden'>
            <div className='overflow-x-auto'>
              <table className='w-full'>
                <thead className='bg-white/10'>
                  <tr className='text-left text-sm'>
                    <th className='p-3'>Étudiant</th>
                    <th className='p-3'>ID</th>
                    <th className='p-3'>Classe/Niveau</th>
                    <th className='p-3'>Contact</th>
                    <th className='p-3'>Priorité</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-white/10'>
                  {waitingStudents.map((student) => (
                    <tr key={student.id} className='hover:bg-white/5 transition'>
                      <td className='p-3 font-medium'>{student.name}</td>
                      <td className='p-3 text-sm text-gray-400'>{student.studentId}</td>
                      <td className='p-3 text-sm'>{student.class}</td>
                      <td className='p-3 text-sm text-gray-400'>{student.phone}</td>
                      <td className='p-3'>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${student.priorite === 'boursier' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-gray-500/20 text-gray-400'}`}>
                          {student.priorite === 'boursier' ? '⭐ Boursier' : 'Normal'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal de réservation */}
        {showReservationModal && selectedRoom && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
            <div className='bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 w-full max-w-md border border-white/20 animate-fade-in'>
              <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center'>
                    <Key size={18} />
                  </div>
                  <h3 className='text-xl font-bold'>Réserver une chambre</h3>
                </div>
                <button onClick={() => setShowReservationModal(false)} className='text-gray-400 hover:text-white'>✕</button>
              </div>
              
              <div className='mb-4 p-3 bg-white/10 rounded-lg'>
                <p className='text-sm text-gray-400'>Chambre sélectionnée</p>
                <p className='font-bold text-lg'>{selectedRoom.code}</p>
                <p className='text-xs text-gray-500'>Pavillon {selectedRoom.pavillon} • {selectedRoom.etage} étage • {selectedRoom.type}</p>
              </div>

              <form onSubmit={confirmReservation} className='space-y-4'>
                <div>
                  <label className='text-sm text-gray-400 mb-1 block'>Nom complet de l'étudiant *</label>
                  <input
                    type='text'
                    name='studentName'
                    required
                    className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                    placeholder='Ex: Amadou Diallo'
                  />
                </div>
                <div>
                  <label className='text-sm text-gray-400 mb-1 block'>Numéro de carte étudiant *</label>
                  <input
                    type='text'
                    name='studentId'
                    required
                    className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                    placeholder='Ex: ESP-2025-1001'
                  />
                </div>
                <div>
                  <label className='text-sm text-gray-400 mb-1 block'>Classe / Niveau</label>
                  <input
                    type='text'
                    name='studentClass'
                    className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                    placeholder='Ex: L1 Informatique'
                  />
                </div>
                <div>
                  <label className='text-sm text-gray-400 mb-1 block'>Numéro de téléphone</label>
                  <input
                    type='tel'
                    name='studentPhone'
                    className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                    placeholder='Ex: 77 123 45 67'
                  />
                </div>
                <div className='flex gap-3 pt-4'>
                  <button type='button' onClick={() => setShowReservationModal(false)} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>
                    Annuler
                  </button>
                  <button type='submit' className='flex-1 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 transition font-bold'>
                    Confirmer la réservation
                  </button>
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