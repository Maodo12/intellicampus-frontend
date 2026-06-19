import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, LogOut, Search, Filter, Calendar, Clock,
  Wallet, CheckCircle, XCircle, Clock as ClockIcon,
  Utensils, BookOpen, Printer, Coffee, Bus,
  TrendingUp, Download, ChevronLeft, ChevronRight,
  GraduationCap, CreditCard, Zap, Shield
} from 'lucide-react';

const transactionsData = [
  { id: 1, date: '06/06/2026', heure: '12:30', service: 'Restaurant universitaire', montant: 1500, statut: 'success', icon: Utensils, lieu: 'Resto U UCAD' },
  { id: 2, date: '05/06/2026', heure: '10:15', service: 'Photocopie', montant: 500, statut: 'success', icon: Printer, lieu: 'Cyber ESP' },
  { id: 3, date: '04/06/2026', heure: '14:00', service: 'Bibliothèque', montant: 750, statut: 'pending', icon: BookOpen, lieu: 'Bibliothèque UCAD' },
  { id: 4, date: '03/06/2026', heure: '08:45', service: 'Restaurant universitaire', montant: 1500, statut: 'success', icon: Utensils, lieu: 'Resto U UCAD' },
  { id: 5, date: '02/06/2026', heure: '16:20', service: 'Transport', montant: 200, statut: 'success', icon: Bus, lieu: 'Navette UCAD' },
  { id: 6, date: '01/06/2026', heure: '11:00', service: 'Photocopie', montant: 300, statut: 'failed', icon: Printer, lieu: 'Cyber ESP' },
  { id: 7, date: '30/05/2026', heure: '13:15', service: 'Cafétéria', montant: 1200, statut: 'success', icon: Coffee, lieu: 'Cafétéria ESP' },
  { id: 8, date: '29/05/2026', heure: '09:30', service: 'Bibliothèque', montant: 250, statut: 'success', icon: BookOpen, lieu: 'Bibliothèque UCAD' },
];

export default function Historique() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredTransactions = transactionsData.filter(t => {
    if (filter !== 'all' && t.statut !== filter) return false;
    if (searchTerm && !t.service.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalDepenses = filteredTransactions.reduce((sum, t) => sum + t.montant, 0);
  const successCount = filteredTransactions.filter(t => t.statut === 'success').length;
  const pendingCount = filteredTransactions.filter(t => t.statut === 'pending').length;

  const getStatutConfig = (statut) => {
    switch(statut) {
      case 'success':
        return { color: 'green', text: 'Réussi', icon: CheckCircle, bg: 'bg-green-500/20', border: 'border-green-500/30', textColor: 'text-green-400' };
      case 'pending':
        return { color: 'yellow', text: 'En attente', icon: ClockIcon, bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', textColor: 'text-yellow-400' };
      default:
        return { color: 'red', text: 'Échoué', icon: XCircle, bg: 'bg-red-500/20', border: 'border-red-500/30', textColor: 'text-red-400' };
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Date', 'Heure', 'Service', 'Montant (FCFA)', 'Statut', 'Lieu'];
    const csvData = filteredTransactions.map(t => [
      t.id, t.date, t.heure, t.service, t.montant, t.statut, t.lieu
    ]);
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `historique_transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden'>
      
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000'></div>
        <div className='absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse-slow animation-delay-2000'></div>
      </div>

      <nav className='bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg'>
                <GraduationCap size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent'>
                IntelliCampus - Historique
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

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10'>
        
        <div className='mb-8'>
          <div className='flex justify-between items-end flex-wrap gap-4'>
            <div>
              <h2 className='text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
                Historique des transactions
              </h2>
              <p className='text-gray-400 mt-1'>Toutes vos transactions sur le campus</p>
            </div>
            <div className='flex gap-2'>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <CreditCard size={14} /> Carte NFC
              </div>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <Calendar size={14} /> {new Date().toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8'>
          <div className='bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total transactions</p>
                <p className='text-2xl font-bold text-cyan-400'>{filteredTransactions.length}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center'>
                <CreditCard size={20} className='text-cyan-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Total dépensé</p>
                <p className='text-2xl font-bold text-green-400'>{totalDepenses.toLocaleString()} FCFA</p>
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
                <p className='text-gray-400 text-xs'>En attente / Échoué</p>
                <p className='text-2xl font-bold text-yellow-400'>{pendingCount + filteredTransactions.filter(t => t.statut === 'failed').length}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center'>
                <Clock size={20} className='text-yellow-400' />
              </div>
            </div>
          </div>
        </div>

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
                placeholder='Rechercher un service...' 
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className='w-64 px-4 py-2 pl-10 rounded-xl bg-white/10 border border-white/20 focus:border-cyan-400 focus:outline-none transition-all text-sm placeholder-gray-400'
              />
              <Search size={16} className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' />
            </div>
            <button 
              onClick={exportToCSV}
              className='px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
            >
              <Download size={14} /> Exporter
            </button>
          </div>
        </div>

        <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
          <div className='overflow-x-auto'>
            <table className='w-full'>
              <thead className='bg-white/5 border-b border-white/10'>
                <tr>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Service</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Date & Heure</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Montant</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Lieu</th>
                  <th className='p-4 text-left text-sm font-medium text-gray-400'>Statut</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.length === 0 ? (
                  <tr>
                    <td colSpan="5" className='p-12 text-center text-gray-400'>
                      <div className='flex flex-col items-center gap-3'>
                        <Zap size={48} className='text-gray-600' />
                        <p>Aucune transaction trouvée</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedTransactions.map((t, index) => {
                    const Icon = t.icon;
                    const statutConfig = getStatutConfig(t.statut);
                    const StatutIcon = statutConfig.icon;
                    return (
                      <tr key={t.id} className='border-b border-white/5 hover:bg-white/5 transition-all duration-300 group' style={{ animationDelay: `${index * 0.05}s` }}>
                        <td className='p-4'>
                          <div className='flex items-center gap-3'>
                            <div className='w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                              <Icon size={18} />
                            </div>
                            <span className='font-medium group-hover:text-cyan-400 transition'>{t.service}</span>
                          </div>
                        </td>
                        <td className='p-4'>
                          <div className='flex items-center gap-2'>
                            <Calendar size={12} className='text-gray-500' />
                            <span className='text-gray-300'>{t.date}</span>
                            <Clock size={12} className='text-gray-500 ml-2' />
                            <span className='text-gray-400 text-sm'>{t.heure}</span>
                          </div>
                        </td>
                        <td className='p-4'>
                          <span className='font-bold text-cyan-400'>{t.montant.toLocaleString()} FCFA</span>
                        </td>
                        <td className='p-4'>
                          <span className='text-gray-400 text-sm flex items-center gap-1'>
                            <TrendingUp size={12} /> {t.lieu}
                          </span>
                        </td>
                        <td className='p-4'>
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statutConfig.bg} ${statutConfig.border} ${statutConfig.textColor}`}>
                            <StatutIcon size={10} />
                            {statutConfig.text}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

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

        <div className='mt-6 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Shield size={12} />
            Transactions sécurisées par NFC Encryption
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