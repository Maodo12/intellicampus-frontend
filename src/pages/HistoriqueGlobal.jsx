import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, LogOut, Search, Download, Filter, Calendar,
  TrendingUp, Wallet, Clock, CheckCircle, XCircle,
  Users, Building2, Utensils, BookOpen, Printer, Coffee,
  CircleDollarSign, Zap, Shield, ChevronLeft, ChevronRight,
  GraduationCap, BarChart3, Activity
} from 'lucide-react';

export default function HistoriqueGlobal() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setTimeout(() => {
      const allTransactions = [
        { id: 1, student: 'Amadou Diallo', email: 'amadou@esp.sn', service: 'Restaurant UCAD', amount: 1500, date: '06/06/2026', time: '12:30', status: 'success', location: 'Resto U UCAD', icon: Utensils },
        { id: 2, student: 'Fatou Ndiaye', email: 'fatou@esp.sn', service: 'Photocopie ESP', amount: 500, date: '06/06/2026', time: '10:15', status: 'success', location: 'Bibliothèque ESP', icon: Printer },
        { id: 3, student: 'Moussa Sow', email: 'moussa@esp.sn', service: 'Bibliothèque UCAD', amount: 750, date: '05/06/2026', time: '14:45', status: 'pending', location: 'Bibliothèque centrale', icon: BookOpen },
        { id: 4, student: 'Aissatou Ba', email: 'aissatou@esp.sn', service: 'Cafétéria ESP', amount: 1200, date: '05/06/2026', time: '09:00', status: 'success', location: 'Cafétéria ESP', icon: Coffee },
        { id: 5, student: 'Amadou Diallo', email: 'amadou@esp.sn', service: 'Restaurant UCAD', amount: 2000, date: '04/06/2026', time: '13:00', status: 'success', location: 'Resto U UCAD', icon: Utensils },
        { id: 6, student: 'Fatou Ndiaye', email: 'fatou@esp.sn', service: 'Distributeur', amount: 300, date: '04/06/2026', time: '16:30', status: 'success', location: 'Hall ESP', icon: CircleDollarSign },
        { id: 7, student: 'Ibrahima Fall', email: 'ibrahima@esp.sn', service: 'Restaurant UCAD', amount: 1800, date: '03/06/2026', time: '12:00', status: 'success', location: 'Resto U UCAD', icon: Utensils },
        { id: 8, student: 'Mariama Sy', email: 'mariama@esp.sn', service: 'Bibliothèque UCAD', amount: 250, date: '03/06/2026', time: '15:20', status: 'success', location: 'Bibliothèque centrale', icon: BookOpen },
        { id: 9, student: 'Oumar Fall', email: 'oumar@esp.sn', service: 'Photocopie ESP', amount: 150, date: '02/06/2026', time: '11:00', status: 'success', location: 'Cyber ESP', icon: Printer },
        { id: 10, student: 'Aminata Diop', email: 'aminata@esp.sn', service: 'Cafétéria ESP', amount: 800, date: '02/06/2026', time: '14:30', status: 'success', location: 'Cafétéria ESP', icon: Coffee },
        { id: 11, student: 'Cheikh Ndiaye', email: 'cheikh@esp.sn', service: 'Distributeur', amount: 500, date: '01/06/2026', time: '09:45', status: 'pending', location: 'Hall ESP', icon: CircleDollarSign },
        { id: 12, student: 'Mamadou Diallo', email: 'mamadou@esp.sn', service: 'Bibliothèque UCAD', amount: 300, date: '01/06/2026', time: '16:00', status: 'success', location: 'Bibliothèque centrale', icon: BookOpen },
      ];
      setTransactions(allTransactions);
      setLoading(false);
    }, 500);
  }, []);

  // Filtrer les transactions
  const filteredTransactions = transactions.filter(t => {
    if (filter !== 'all' && t.status !== filter) return false;
    if (searchTerm && !t.student.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !t.email.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !t.service.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalMontant = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  const successCount = filteredTransactions.filter(t => t.status === 'success').length;
  const pendingCount = filteredTransactions.filter(t => t.status === 'pending').length;
  const averageAmount = filteredTransactions.length > 0 ? totalMontant / filteredTransactions.length : 0;

  const exportToCSV = () => {
    const headers = ['Étudiant', 'Email', 'Service', 'Montant (FCFA)', 'Date', 'Heure', 'Statut', 'Lieu'];
    const csvData = filteredTransactions.map(t => [
      t.student, t.email, t.service, t.amount, t.date, t.time, t.status, t.location
    ]);
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_UCAD_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getServiceIcon = (serviceName) => {
    if (serviceName.includes('Restaurant')) return Utensils;
    if (serviceName.includes('Bibliothèque')) return BookOpen;
    if (serviceName.includes('Photocopie')) return Printer;
    if (serviceName.includes('Cafétéria')) return Coffee;
    return CircleDollarSign;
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
                IntelliCampus - Historique Global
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
                <LogOut size={14} /> Déconnexion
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
                Historique global
              </h2>
              <p className='text-gray-400 mt-1'>Toutes les transactions du campus UCAD et ESP</p>
            </div>
            <div className='flex gap-2'>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <Building2 size={14} /> UCAD / ESP
              </div>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <Calendar size={14} /> {new Date().toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8'>
          <div className='bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total transactions</p>
                <p className='text-2xl font-bold text-cyan-400'>{filteredTransactions.length}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center'>
                <Activity size={20} className='text-cyan-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Montant total</p>
                <p className='text-2xl font-bold text-green-400'>{totalMontant.toLocaleString()} FCFA</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center'>
                <Wallet size={20} className='text-green-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Transactions réussies</p>
                <p className='text-2xl font-bold text-green-400'>{successCount}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center'>
                <CheckCircle size={20} className='text-green-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>En attente</p>
                <p className='text-2xl font-bold text-yellow-400'>{pendingCount}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center'>
                <Clock size={20} className='text-yellow-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Moyenne par transaction</p>
                <p className='text-2xl font-bold text-purple-400'>{Math.round(averageAmount).toLocaleString()} FCFA</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center'>
                <TrendingUp size={20} className='text-purple-400' />
              </div>
            </div>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className='flex flex-wrap justify-between items-center gap-4 mb-6'>
          <div className='flex gap-2'>
            <button 
              onClick={() => { setFilter('all'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'all' 
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Filter size={14} /> Toutes
            </button>
            <button 
              onClick={() => { setFilter('success'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'success' 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <CheckCircle size={14} /> Réussies
            </button>
            <button 
              onClick={() => { setFilter('pending'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'pending' 
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Clock size={14} /> En attente
            </button>
          </div>
          
          <div className='flex gap-3'>
            <div className='relative'>
              <input 
                type='text' 
                placeholder='Rechercher étudiant, email ou service...' 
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
        </div>

        {/* Tableau des transactions */}
        <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-white/5 border-b border-white/10'>
                <tr>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Étudiant</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Service</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Montant</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Date & Heure</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Lieu</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Statut</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className='p-12 text-center text-gray-400'>
                      <div className='flex flex-col items-center gap-3'>
                        <div className='w-10 h-10 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin'></div>
                        <p>Chargement des transactions...</p>
                      </div>
                    </td>
                  </tr>
                ) : paginatedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className='p-12 text-center text-gray-400'>
                      <div className='flex flex-col items-center gap-3'>
                        <Zap size={48} className='text-gray-600' />
                        <p>Aucune transaction trouvée</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedTransactions.map((t, index) => {
                    const Icon = t.icon || getServiceIcon(t.service);
                    return (
                      <tr key={t.id} className='border-b border-white/5 hover:bg-white/5 transition-all duration-300 group animate-slide-up' style={{ animationDelay: `${index * 0.03}s` }}>
                        <td className='p-4'>
                          <div className='font-medium group-hover:text-cyan-400 transition'>{t.student}</div>
                          <div className='text-xs text-gray-500'>{t.email}</div>
                        </td>
                        <td className='p-4'>
                          <div className='flex items-center gap-2'>
                            <div className='w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center group-hover:scale-110 transition'>
                              <Icon size={14} />
                            </div>
                            {t.service}
                          </div>
                        </td>
                        <td className='p-4'>
                          <span className='font-bold text-cyan-400'>{t.amount.toLocaleString()} FCFA</span>
                        </td>
                        <td className='p-4 text-gray-400 text-sm'>
                          <div>{t.date}</div>
                          <div className='text-xs text-gray-500'>{t.time}</div>
                        </td>
                        <td className='p-4 text-gray-400 text-sm flex items-center gap-1'>
                          <Building2 size={12} /> {t.location}
                        </td>
                        <td className='p-4'>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            t.status === 'success' 
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          }`}>
                            {t.status === 'success' ? <CheckCircle size={10} /> : <Clock size={10} />}
                            {t.status === 'success' ? 'Réussi' : 'En attente'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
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

        {/* Footer */}
        <div className='mt-6 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Shield size={12} />
            Toutes les transactions sont sécurisées et certifiées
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