import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Users, UserPlus, Edit2, Ban, Mail, 
  Shield, CheckCircle, XCircle, Wallet, Smartphone,
  Search, Filter, Download, ChevronLeft, ChevronRight,
  GraduationCap, TrendingUp, AlertTriangle, Send,
  Lock, Unlock, Eye, Trash2, PlusCircle
} from 'lucide-react';

export default function GestionEtudiants() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [notifyMessage, setNotifyMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  const [students, setStudents] = useState([
    { id: 1, name: 'Amadou Diallo', email: 'amadou@esp.sn', balance: 12500, cardActive: true, cardId: 'NFC-001', class: 'L3 Informatique', phone: '77 123 45 67' },
    { id: 2, name: 'Fatou Ndiaye', email: 'fatou@esp.sn', balance: 8500, cardActive: true, cardId: 'NFC-002', class: 'L2 Mathématiques', phone: '77 234 56 78' },
    { id: 3, name: 'Moussa Sow', email: 'moussa@esp.sn', balance: 3200, cardActive: false, cardId: 'NFC-003', class: 'L1 Physique', phone: '77 345 67 89' },
    { id: 4, name: 'Aissatou Ba', email: 'aissatou@esp.sn', balance: 21000, cardActive: true, cardId: 'NFC-004', class: 'M2 Génie civil', phone: '77 456 78 90' },
    { id: 5, name: 'Ibrahima Fall', email: 'ibrahima@esp.sn', balance: 5000, cardActive: true, cardId: 'NFC-005', class: 'L3 Electronique', phone: '77 567 89 01' },
  ]);

  // Filtrage et pagination
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.cardId.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleToggleCard = (id) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, cardActive: !s.cardActive } : s
    ));
  };

  // UC11 - Bloquer une carte
  const handleBlockCard = (student) => {
    if (window.confirm(`⚠️ Bloquer définitivement la carte de ${student.name} ?\n\nCette action est irréversible et notifiera l'étudiant.`)) {
      setStudents(students.map(s => 
        s.id === student.id ? { ...s, cardActive: false } : s
      ));
      alert(`✅ Carte de ${student.name} bloquée avec succès !\n\n📧 Une notification a été envoyée à ${student.email}`);
    }
  };

  // UC12 - Notifier un étudiant
  const handleNotifyStudent = (student) => {
    setSelectedStudent(student);
    setNotifyMessage(`Bonjour ${student.name},\n\nVotre compte IntelliCampus fait l'objet d'une attention particulière suite à une activité suspecte. Veuillez contacter l'administration.\n\nCordialement,\nL'équipe IntelliCampus`);
    setShowNotifyModal(true);
  };

  const sendNotification = () => {
    if (notifyMessage.trim()) {
      alert(`📧 Notification envoyée à ${selectedStudent.email}\n\nMessage:\n${notifyMessage}`);
      setShowNotifyModal(false);
      setNotifyMessage('');
      setSelectedStudent(null);
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newStudent = {
      id: students.length + 1,
      name: formData.get('name'),
      email: formData.get('email'),
      balance: 0,
      cardActive: true,
      cardId: `NFC-00${students.length + 1}`,
      class: formData.get('class'),
      phone: formData.get('phone')
    };
    setStudents([...students, newStudent]);
    setShowModal(false);
    alert(`✅ Étudiant ${newStudent.name} ajouté avec succès !`);
  };

  const exportToCSV = () => {
    const headers = ['Nom', 'Email', 'Classe', 'Téléphone', 'Solde (FCFA)', 'Statut carte', 'ID Carte'];
    const csvData = students.map(s => [
      s.name, s.email, s.class, s.phone, s.balance, s.cardActive ? 'Active' : 'Bloquée', s.cardId
    ]);
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `etudiants_UCAD_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalBalance = students.reduce((sum, s) => sum + s.balance, 0);
  const activeCards = students.filter(s => s.cardActive).length;
  const blockedCards = students.filter(s => !s.cardActive).length;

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
                IntelliCampus - Gestion étudiants
              </h1>
            </div>
            <div className='flex items-center gap-3'>
              <button 
                onClick={() => navigate('/admin')} 
                className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-300'
              >
                <ArrowLeft size={16} /> Tableau de bord
              </button>
              <button 
                onClick={() => { localStorage.clear(); navigate('/login'); }} 
                className='flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 transition-all duration-300'
              >
                <ArrowLeft size={14} /> Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10'>
        
        {/* En-tête */}
        <div className='mb-8'>
          <div className='flex justify-between items-end flex-wrap gap-4'>
            <div>
              <h2 className='text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
                Gestion des étudiants
              </h2>
              <p className='text-gray-400 mt-1'>Gérer les comptes, bloquer des cartes et notifier les étudiants</p>
            </div>
            <button 
              onClick={() => setShowModal(true)} 
              className='px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
            >
              <UserPlus size={16} /> Nouvel étudiant
            </button>
          </div>
        </div>

        {/* Statistiques */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8'>
          <div className='bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total étudiants</p>
                <p className='text-2xl font-bold text-cyan-400'>{students.length}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center'>
                <Users size={20} className='text-cyan-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Cartes actives</p>
                <p className='text-2xl font-bold text-green-400'>{activeCards}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center'>
                <Smartphone size={20} className='text-green-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Cartes bloquées</p>
                <p className='text-2xl font-bold text-red-400'>{blockedCards}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center'>
                <Ban size={20} className='text-red-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total des soldes</p>
                <p className='text-2xl font-bold text-purple-400'>{totalBalance.toLocaleString()} FCFA</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center'>
                <Wallet size={20} className='text-purple-400' />
              </div>
            </div>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className='flex flex-wrap justify-between items-center gap-4 mb-6'>
          <div className='relative'>
            <input 
              type='text' 
              placeholder='Rechercher par nom, email ou ID carte...' 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className='w-80 px-4 py-2 pl-10 rounded-xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all text-sm placeholder-gray-400'
            />
            <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
          </div>
          <button 
            onClick={exportToCSV}
            className='px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
          >
            <Download size={14} /> Exporter CSV
          </button>
        </div>

        {/* Tableau des étudiants */}
        <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-white/5 border-b border-white/10'>
                <tr>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Étudiant</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Email</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Solde</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Carte NFC</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedStudents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className='p-12 text-center text-gray-400'>
                      <div className='flex flex-col items-center gap-3'>
                        <Users size={48} className='text-gray-600' />
                        <p>Aucun étudiant trouvé</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedStudents.map((student, index) => (
                    <tr key={student.id} className='border-b border-white/5 hover:bg-white/5 transition-all duration-300 group animate-slide-up' style={{ animationDelay: `${index * 0.05}s` }}>
                      <td className='p-4'>
                        <div className='flex items-center gap-3'>
                          <div className='w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center'>
                            <span className='text-sm font-bold'>{student.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className='font-medium group-hover:text-cyan-400 transition'>{student.name}</p>
                            <p className='text-xs text-gray-500'>{student.class}</p>
                          </div>
                        </div>
                      </td>
                      <td className='p-4'>
                        <div>{student.email}</div>
                        <div className='text-xs text-gray-500'>{student.phone}</div>
                      </td>
                      <td className='p-4'>
                        <span className='font-bold text-cyan-400'>{student.balance.toLocaleString()} FCFA</span>
                      </td>
                      <td className='p-4'>
                        <div className='flex items-center gap-2'>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            student.cardActive 
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}>
                            {student.cardActive ? <CheckCircle size={10} /> : <XCircle size={10} />}
                            {student.cardActive ? 'Active' : 'Bloquée'}
                          </span>
                          <span className='text-xs text-gray-500 font-mono'>{student.cardId}</span>
                        </div>
                      </td>
                      <td className='p-4'>
                        <div className='flex items-center gap-2'>
                          <button className='p-2 rounded-lg bg-white/10 hover:bg-white/20 transition' title="Modifier">
                            <Edit2 size={14} />
                          </button>
                          {student.cardActive ? (
                            <button 
                              onClick={() => handleBlockCard(student)}
                              className='p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition' 
                              title="Bloquer la carte (UC11)"
                            >
                              <Lock size={14} className='text-red-400' />
                            </button>
                          ) : (
                            <button 
                              onClick={() => handleToggleCard(student.id)}
                              className='p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition' 
                              title="Débloquer"
                            >
                              <Unlock size={14} className='text-green-400' />
                            </button>
                          )}
                          <button 
                            onClick={() => handleNotifyStudent(student)}
                            className='p-2 rounded-lg bg-orange-500/20 hover:bg-orange-500/30 transition' 
                            title="Notifier l'étudiant (UC12)"
                          >
                            <Send size={14} className='text-orange-400' />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className='flex justify-center items-center gap-2 p-4 border-t border-white/10'>
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg transition-all duration-300 ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`}
              >
                <ChevronLeft size={18} />
              </button>
              <div className='flex gap-1'>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) pageNum = i + 1;
                  else if (currentPage <= 3) pageNum = i + 1;
                  else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                  else pageNum = currentPage - 2 + i;
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg transition-all duration-300 ${
                        currentPage === pageNum
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                          : 'hover:bg-white/10'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg transition-all duration-300 ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Section conseils */}
        <div className='mt-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-5'>
          <div className='flex items-start gap-3'>
            <Shield size={20} className='text-cyan-400' />
            <div>
              <p className='font-bold text-cyan-400'>Sécurité renforcée</p>
              <p className='text-sm text-gray-300'>Le blocage de carte est immédiat et irréversible. Une notification est automatiquement envoyée à l'étudiant.</p>
            </div>
          </div>
        </div>

        {/* Modal ajout étudiant */}
        {showModal && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50'>
            <div className='bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 w-full max-w-md border border-white/20 shadow-2xl animate-fade-in'>
              <div className='flex items-center gap-3 mb-4'>
                <div className='w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center'>
                  <UserPlus size={18} />
                </div>
                <h3 className='text-xl font-bold'>Ajouter un étudiant</h3>
              </div>
              <form onSubmit={handleAddStudent}>
                <input type='text' name='name' placeholder='Nom complet' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 mb-3 focus:border-cyan-400 focus:outline-none transition' required />
                <input type='email' name='email' placeholder='Email' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 mb-3 focus:border-cyan-400 focus:outline-none transition' required />
                <input type='text' name='class' placeholder='Classe' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 mb-3 focus:border-cyan-400 focus:outline-none transition' required />
                <input type='tel' name='phone' placeholder='Téléphone' className='w-full p-3 rounded-xl bg-white/10 border border-white/20 mb-4 focus:border-cyan-400 focus:outline-none transition' required />
                <div className='flex gap-3'>
                  <button type='submit' className='flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition font-bold'>Ajouter</button>
                  <button type='button' onClick={() => setShowModal(false)} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>Annuler</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal notification (UC12) */}
        {showNotifyModal && selectedStudent && (
          <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50'>
            <div className='bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 w-full max-w-lg border border-white/20 shadow-2xl animate-fade-in'>
              <div className='flex items-center justify-between mb-4'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center'>
                    <Send size={18} />
                  </div>
                  <h3 className='text-xl font-bold'>Notifier {selectedStudent.name}</h3>
                </div>
                <button onClick={() => setShowNotifyModal(false)} className='text-gray-400 hover:text-white transition'>✕</button>
              </div>
              <div className='mb-4 p-3 rounded-xl bg-white/10 border border-white/20'>
                <p className='text-sm text-gray-400'>Destinataire :</p>
                <p className='font-medium'>{selectedStudent.email}</p>
              </div>
              <textarea
                value={notifyMessage}
                onChange={(e) => setNotifyMessage(e.target.value)}
                className='w-full p-3 rounded-xl bg-white/10 border border-white/20 text-white min-h-[150px] mb-4 focus:border-cyan-400 focus:outline-none transition'
                placeholder='Votre message...'
              />
              <div className='flex gap-3'>
                <button onClick={sendNotification} className='flex-1 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 transition font-bold flex items-center justify-center gap-2'>
                  <Send size={14} /> Envoyer
                </button>
                <button onClick={() => setShowNotifyModal(false)} className='flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition'>Annuler</button>
              </div>
            </div>
          </div>
        )}

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.4s ease-out forwards;
          opacity: 0;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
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