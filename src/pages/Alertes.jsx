import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Bell, AlertTriangle, CheckCircle, Clock,
  Shield, Eye, Filter, Download, ChevronLeft, ChevronRight,
  TrendingUp, Ban, Smartphone, MapPin, CreditCard,
  GraduationCap, Activity, Zap, Calendar, Search
} from 'lucide-react';

export default function Alertes() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [alerts, setAlerts] = useState([
    { 
      id: 1, 
      type: 'Fraude détectée', 
      severity: 'critical',
      description: '3 transactions en 2 minutes',
      studentId: '0042',
      studentName: 'Amadou Diallo',
      location: 'Restaurant UCAD',
      date: '06/06/2026',
      time: '21:30',
      status: 'pending',
      icon: AlertTriangle
    },
    { 
      id: 2, 
      type: 'Comportement suspect', 
      severity: 'warning',
      description: 'Montant anormalement élevé (50 000 FCFA)',
      studentId: '0078',
      studentName: 'Fatou Ndiaye',
      location: 'Bibliothèque UCAD',
      date: '06/06/2026',
      time: '20:15',
      status: 'pending',
      icon: Activity
    },
    { 
      id: 3, 
      type: 'Carte non reconnue', 
      severity: 'info',
      description: 'Tentative d\'accès avec carte invalide',
      studentId: '0091',
      studentName: 'Inconnu',
      location: 'Bibliothèque UCAD',
      date: '06/06/2026',
      time: '19:45',
      status: 'pending',
      icon: Ban
    },
    { 
      id: 4, 
      type: 'Fraude détectée', 
      severity: 'critical',
      description: 'Localisation anormale (hors campus)',
      studentId: '0015',
      studentName: 'Moussa Sow',
      location: 'Dakar Centre',
      date: '05/06/2026',
      time: '14:20',
      status: 'resolved',
      icon: AlertTriangle
    },
    { 
      id: 5, 
      type: 'Solde insuffisant', 
      severity: 'info',
      description: 'Tentative de paiement multiple',
      studentId: '0033',
      studentName: 'Aissatou Ba',
      location: 'Restaurant UCAD',
      date: '05/06/2026',
      time: '12:55',
      status: 'resolved',
      icon: CreditCard
    },
    { 
      id: 6, 
      type: 'Transaction suspecte', 
      severity: 'warning',
      description: 'Heure anormale (3h du matin)',
      studentId: '0056',
      studentName: 'Ibrahima Fall',
      location: 'Distributeur ESP',
      date: '04/06/2026',
      time: '03:15',
      status: 'pending',
      icon: Clock
    },
    { 
      id: 7, 
      type: 'Carte bloquée', 
      severity: 'critical',
      description: 'Tentative d\'utilisation après blocage',
      studentId: '0024',
      studentName: 'Mariama Sy',
      location: 'Cafétéria ESP',
      date: '04/06/2026',
      time: '11:30',
      status: 'resolved',
      icon: Ban
    },
  ]);

  // Statistiques
  const criticalCount = alerts.filter(a => a.severity === 'critical' && a.status === 'pending').length;
  const pendingCount = alerts.filter(a => a.status === 'pending').length;
  const resolvedToday = alerts.filter(a => a.status === 'resolved').length;

  // Filtrage
  const filteredAlerts = alerts.filter(alert => {
    if (filter !== 'all' && alert.severity !== filter) return false;
    if (searchTerm && !alert.studentName.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !alert.type.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !alert.studentId.includes(searchTerm)) return false;
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const paginatedAlerts = filteredAlerts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getSeverityConfig = (severity) => {
    switch(severity) {
      case 'critical':
        return { 
          label: 'CRITIQUE', 
          color: 'red', 
          bg: 'bg-red-500/20', 
          border: 'border-red-500', 
          text: 'text-red-400',
          icon: AlertTriangle
        };
      case 'warning':
        return { 
          label: 'ATTENTION', 
          color: 'orange', 
          bg: 'bg-orange-500/20', 
          border: 'border-orange-500', 
          text: 'text-orange-400',
          icon: Activity
        };
      default:
        return { 
          label: 'ALERTE', 
          color: 'yellow', 
          bg: 'bg-yellow-500/20', 
          border: 'border-yellow-500', 
          text: 'text-yellow-400',
          icon: Bell
        };
    }
  };

  const handleResolve = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: 'resolved' } : alert
    ));
    alert('✅ Alerte marquée comme résolue');
  };

  const handleBlockStudent = (studentId, studentName) => {
    if (window.confirm(`Bloquer la carte de l'étudiant ${studentName} (ID: ${studentId}) ?`)) {
      alert(`🔒 Carte de ${studentName} bloquée avec succès !\n📧 Notification envoyée.`);
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Type', 'Gravité', 'Description', 'Étudiant', 'Lieu', 'Date', 'Heure', 'Statut'];
    const csvData = alerts.map(a => [
      a.id, a.type, a.severity, a.description, `${a.studentName} (${a.studentId})`, a.location, a.date, a.time, a.status
    ]);
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alertes_IA_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden'>
      
      {/* Effet de fond animé */}
      <div className='fixed inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse-slow'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-1000'></div>
        <div className='absolute top-1/2 left-1/2 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl animate-pulse-slow animation-delay-2000'></div>
      </div>

      {/* Navigation */}
      <nav className='bg-black/30 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16'>
            <div className='flex items-center gap-3'>
              <div className='w-8 h-8 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center shadow-lg'>
                <Bell size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent'>
                IntelliCampus - Alertes IA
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
                Alertes IA
              </h2>
              <p className='text-gray-400 mt-1'>Anomalies et comportements suspects détectés par Intelligence Artificielle</p>
            </div>
            <div className='flex gap-2'>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <Shield size={14} /> IsolationForest IA
              </div>
              <div className='px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm flex items-center gap-2'>
                <Calendar size={14} /> {new Date().toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>
        </div>

        {/* Statistiques IA */}
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8'>
          <div className='bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-sm rounded-xl p-4 border border-red-500/20'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Alertes critiques</p>
                <p className='text-2xl font-bold text-red-400'>{criticalCount}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center animate-pulse'>
                <AlertTriangle size={20} className='text-red-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-orange-500/10 to-yellow-500/10 backdrop-blur-sm rounded-xl p-4 border border-orange-500/20'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Alertes en cours</p>
                <p className='text-2xl font-bold text-orange-400'>{pendingCount}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center'>
                <Bell size={20} className='text-orange-400' />
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-xl p-4 border border-green-500/20'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-400 text-xs'>Résolutions aujourd'hui</p>
                <p className='text-2xl font-bold text-green-400'>{resolvedToday}</p>
              </div>
              <div className='w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center'>
                <CheckCircle size={20} className='text-green-400' />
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
              onClick={() => { setFilter('critical'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'critical' 
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <AlertTriangle size={14} /> Critiques
            </button>
            <button 
              onClick={() => { setFilter('warning'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'warning' 
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Activity size={14} /> Attention
            </button>
            <button 
              onClick={() => { setFilter('info'); setCurrentPage(1); }} 
              className={`px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2 ${
                filter === 'info' 
                  ? 'bg-gradient-to-r from-yellow-500 to-green-500 text-white shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <Bell size={14} /> Info
            </button>
          </div>
          
          <div className='flex gap-3'>
            <div className='relative'>
              <input 
                type='text' 
                placeholder='Rechercher étudiant...' 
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

        {/* Liste des alertes */}
        <div className='space-y-4'>
          {paginatedAlerts.length === 0 ? (
            <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-12 text-center'>
              <div className='flex flex-col items-center gap-3'>
                <Shield size={48} className='text-gray-600' />
                <p className='text-gray-400'>Aucune alerte trouvée</p>
              </div>
            </div>
          ) : (
            paginatedAlerts.map((alert, index) => {
              const severityConfig = getSeverityConfig(alert.severity);
              const SeverityIcon = severityConfig.icon;
              const AlertIcon = alert.icon;
              
              return (
                <div 
                  key={alert.id} 
                  className={`bg-white/5 backdrop-blur-sm rounded-2xl border-l-4 ${severityConfig.border} border border-white/10 overflow-hidden hover:scale-[1.01] transition-all duration-300 animate-slide-up`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className='p-5'>
                    <div className='flex flex-wrap justify-between items-start gap-4'>
                      <div className='flex items-start gap-4'>
                        <div className={`p-3 rounded-xl ${severityConfig.bg}`}>
                          <SeverityIcon size={20} className={severityConfig.text} />
                        </div>
                        <div>
                          <div className='flex items-center gap-2 mb-1'>
                            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${severityConfig.bg} ${severityConfig.text}`}>
                              {severityConfig.label}
                            </span>
                            <span className='text-xs text-gray-500'>
                              {alert.date} à {alert.time}
                            </span>
                          </div>
                          <h3 className='text-xl font-bold'>{alert.type}</h3>
                          <p className='text-gray-300 mt-1'>{alert.description}</p>
                          <div className='flex items-center gap-4 mt-3 text-sm'>
                            <div className='flex items-center gap-1 text-gray-400'>
                              <GraduationCap size={14} />
                              ID: {alert.studentId}
                            </div>
                            <div className='flex items-center gap-1 text-gray-400'>
                              <MapPin size={14} />
                              {alert.location}
                            </div>
                            {alert.studentName !== 'Inconnu' && (
                              <div className='flex items-center gap-1 text-gray-400'>
                                <Shield size={14} />
                                {alert.studentName}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className='flex gap-2'>
                        {alert.status === 'pending' && (
                          <>
                            <button 
                              onClick={() => handleResolve(alert.id)}
                              className='px-4 py-2 rounded-xl bg-green-500/20 hover:bg-green-500/30 text-green-400 transition flex items-center gap-2 text-sm'
                            >
                              <CheckCircle size={14} /> Résoudre
                            </button>
                            <button 
                              onClick={() => handleBlockStudent(alert.studentId, alert.studentName)}
                              className='px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 transition flex items-center gap-2 text-sm'
                            >
                              <Ban size={14} /> Bloquer
                            </button>
                          </>
                        )}
                        {alert.status === 'resolved' && (
                          <span className='px-4 py-2 rounded-xl bg-green-500/20 text-green-400 flex items-center gap-2 text-sm'>
                            <CheckCircle size={14} /> Résolue
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className='flex justify-center items-center gap-2 mt-6'>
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

        {/* Footer IA */}
        <div className='mt-8 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400'>
            <Zap size={12} />
            IA IsolationForest - Analyse en temps réel des transactions
            <Activity size={12} className='text-cyan-400 animate-pulse' />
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
        @keyframes pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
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
        .animate-pulse {
          animation: pulse 1.5s ease-in-out infinite;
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