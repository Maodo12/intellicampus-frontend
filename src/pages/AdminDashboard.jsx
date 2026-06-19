import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  LogOut, Users, TrendingUp, AlertTriangle, Smartphone,
  UserPlus, History, Bell, ChevronRight, Shield,
  GraduationCap, Calendar, Clock, Eye, Ban,
  Mail, CheckCircle, XCircle, Activity, Home
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const formatTime = () => {
    return currentTime.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const stats = [
    { title: 'Étudiants actifs', value: '142', icon: Users, color: 'cyan', change: '+12%', changeType: 'up' },
    { title: 'Transactions aujourd\'hui', value: '37', icon: TrendingUp, color: 'green', change: '+8%', changeType: 'up' },
    { title: 'Alertes actives', value: '3', icon: AlertTriangle, color: 'orange', change: '-2%', changeType: 'down' },
    { title: 'Cartes NFC actives', value: '138', icon: Smartphone, color: 'purple', change: '+5%', changeType: 'up' },
  ];

  const recentStudents = [
    { id: 1, name: 'Amadou Diallo', email: 'amadou@esp.sn', status: 'active', cardId: 'NFC-001' },
    { id: 2, name: 'Fatou Ndiaye', email: 'fatou@esp.sn', status: 'active', cardId: 'NFC-002' },
    { id: 3, name: 'Moussa Sow', email: 'moussa@esp.sn', status: 'blocked', cardId: 'NFC-003' },
    { id: 4, name: 'Aissatou Ba', email: 'aissatou@esp.sn', status: 'active', cardId: 'NFC-004' },
    { id: 5, name: 'Ibrahima Fall', email: 'ibrahima@esp.sn', status: 'pending', cardId: 'NFC-005' },
  ];

  const recentAlerts = [
    { id: 1, type: 'Fraude détectée', description: '3 transactions en 2 minutes', student: 'ID-0042', severity: 'high', time: '21:30', date: '06/06/2026' },
    { id: 2, type: 'Comportement suspect', description: 'Montant anormalement élevé', student: 'ID-0078', severity: 'medium', time: '20:15', date: '06/06/2026' },
    { id: 3, type: 'Carte non reconnue', description: 'Tentative d\'accès échouée', student: 'ID-0091', severity: 'low', time: '19:45', date: '06/06/2026' },
    { id: 4, type: 'Paiement refusé', description: 'Solde insuffisant répété', student: 'ID-0034', severity: 'medium', time: '18:30', date: '06/06/2026' },
  ];

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'high': return 'border-red-500 bg-red-500/10';
      case 'medium': return 'border-orange-500 bg-orange-500/10';
      default: return 'border-yellow-500 bg-yellow-500/10';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'blocked': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    }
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
                IntelliCampus - Administration
              </h1>
            </div>
            
            <div className='flex items-center gap-3'>
              <div className='hidden md:block text-right'>
                <p className='text-xs text-gray-400'>{formatDate()}</p>
                <p className='text-sm font-mono text-cyan-400 font-bold'>{formatTime()}</p>
              </div>
              
              <div className='flex items-center gap-2'>
                <div className='w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center'>
                  <Shield size={14} />
                </div>
                <span className='text-sm hidden sm:inline'>Admin</span>
              </div>
              
              <button 
                onClick={handleLogout} 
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
                Tableau de bord Admin
              </h2>
              <p className='text-gray-400 mt-1'>Gestion complète du campus UCAD/ESP</p>
            </div>
            <div className='flex flex-wrap gap-2'>
              <button 
                onClick={() => navigate('/admin/students')}
                className='px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
              >
                <Users size={16} /> Gérer étudiants
              </button>
              <button 
                onClick={() => navigate('/admin/historique')}
                className='px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
              >
                <History size={16} /> Historique global
              </button>
              <button 
                onClick={() => navigate('/alertes')}
                className='px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
              >
                <Bell size={16} /> Alertes IA
              </button>
              <button 
                onClick={() => navigate('/gestion-chambres')}
                className='px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 transition-all duration-300 flex items-center gap-2 shadow-lg'
              >
                <Home size={16} /> Gestion chambres
              </button>
            </div>
          </div>
        </div>

        {/* Cartes statistiques */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8'>
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.title}
                className='bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-5 hover:scale-105 transition-all duration-300 animate-slide-up'
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className='flex justify-between items-start mb-3'>
                  <div className={`p-2 rounded-lg bg-${stat.color}-500/20`}>
                    <Icon size={20} className={`text-${stat.color}-400`} />
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${stat.changeType === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className='text-3xl font-bold'>{stat.value}</p>
                <p className='text-gray-400 text-sm mt-1'>{stat.title}</p>
              </div>
            );
          })}
        </div>

        {/* Grille principale */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          
          {/* Derniers étudiants */}
          <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
            <div className='p-5 border-b border-white/10 flex justify-between items-center'>
              <div className='flex items-center gap-2'>
                <Users size={18} className='text-cyan-400' />
                <h3 className='font-bold'>Derniers étudiants</h3>
              </div>
              <button 
                onClick={() => navigate('/admin/students')}
                className='text-sm text-cyan-400 hover:text-cyan-300 transition flex items-center gap-1'
              >
                Voir tout <ChevronRight size={14} />
              </button>
            </div>
            <div className='divide-y divide-white/10'>
              {recentStudents.map((student, index) => (
                <div key={student.id} className='p-4 hover:bg-white/5 transition-all duration-300'>
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center'>
                        <span className='text-sm font-bold'>{student.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className='font-medium'>{student.name}</p>
                        <p className='text-xs text-gray-500'>{student.email}</p>
                      </div>
                    </div>
                    <div className='flex items-center gap-2'>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(student.status)}`}>
                        {student.status === 'active' ? <CheckCircle size={10} className="inline mr-1" /> : student.status === 'blocked' ? <Ban size={10} className="inline mr-1" /> : <Clock size={10} className="inline mr-1" />}
                        {student.status === 'active' ? 'Actif' : student.status === 'blocked' ? 'Bloqué' : 'En attente'}
                      </span>
                      <button className='p-1 hover:bg-white/10 rounded-lg transition' title="Voir détails">
                        <Eye size={14} className='text-gray-400' />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alertes récentes */}
          <div className='bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden'>
            <div className='p-5 border-b border-white/10 flex justify-between items-center'>
              <div className='flex items-center gap-2'>
                <Bell size={18} className='text-orange-400' />
                <h3 className='font-bold'>Alertes récentes</h3>
              </div>
              <button 
                onClick={() => navigate('/alertes')}
                className='text-sm text-orange-400 hover:text-orange-300 transition flex items-center gap-1'
              >
                Voir tout <ChevronRight size={14} />
              </button>
            </div>
            <div className='divide-y divide-white/10'>
              {recentAlerts.map((alert, index) => (
                <div key={alert.id} className={`p-4 hover:bg-white/5 transition-all duration-300 border-l-4 ${getSeverityColor(alert.severity)}`}>
                  <div className='flex items-start justify-between'>
                    <div className='flex items-start gap-3'>
                      <div className='mt-1'>
                        {alert.severity === 'high' ? <AlertTriangle size={16} className='text-red-400' /> : 
                         alert.severity === 'medium' ? <Activity size={16} className='text-orange-400' /> : 
                         <Bell size={16} className='text-yellow-400' />}
                      </div>
                      <div>
                        <p className='font-bold text-sm'>{alert.type}</p>
                        <p className='text-xs text-gray-400 mt-0.5'>{alert.description}</p>
                        <div className='flex items-center gap-3 mt-2'>
                          <span className='text-xs text-gray-500'>{alert.student}</span>
                          <span className='text-xs text-gray-500'>{alert.date} à {alert.time}</span>
                        </div>
                      </div>
                    </div>
                    <button className='px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition text-xs'>
                      Traiter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section activité rapide */}
        <div className='mt-6 grid grid-cols-1 md:grid-cols-4 gap-4'>
          <div className='bg-gradient-to-r from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl border border-cyan-500/30 p-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center'>
                <UserPlus size={20} className='text-cyan-400' />
              </div>
              <div>
                <p className='font-bold text-cyan-400'>Ajout récent</p>
                <p className='text-sm text-gray-300'>+12 nouveaux étudiants</p>
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-2xl border border-green-500/30 p-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center'>
                <TrendingUp size={20} className='text-green-400' />
              </div>
              <div>
                <p className='font-bold text-green-400'>Transactions</p>
                <p className='text-sm text-gray-300'>+8% ce mois</p>
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl border border-purple-500/30 p-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center'>
                <Shield size={20} className='text-purple-400' />
              </div>
              <div>
                <p className='font-bold text-purple-400'>Sécurité</p>
                <p className='text-sm text-gray-300'>Transactions sécurisées</p>
              </div>
            </div>
          </div>
          <div className='bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-sm rounded-2xl border border-orange-500/30 p-4'>
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center'>
                <Home size={20} className='text-orange-400' />
              </div>
              <div>
                <p className='font-bold text-orange-400'>Chambres</p>
                <p className='text-sm text-gray-300'>Attribution automatique</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className='mt-8 pt-6 border-t border-white/10 text-center text-gray-500 text-xs'>
          <p>© 2026 IntelliCampus - UCAD / ESP | Administration sécurisée</p>
        </div>

      </div>

      <style jsx>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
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