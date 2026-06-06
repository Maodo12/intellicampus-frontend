import { useNavigate } from 'react-router-dom';

const alertes = [
  { id: 1, type: 'Fraude detectee', description: 'Etudiant ID-0042 · 3 transactions en 2 min', date: '06/06/2026', heure: '21:30', niveau: 'danger' },
  { id: 2, type: 'Comportement suspect', description: 'Etudiant ID-0078 · Montant inhabituel detecte', date: '06/06/2026', heure: '20:15', niveau: 'warning' },
  { id: 3, type: 'Carte non reconnue', description: 'Terminal Bibliotheque · Tentative acces echouee', date: '06/06/2026', heure: '19:45', niveau: 'orange' },
  { id: 4, type: 'Fraude detectee', description: 'Etudiant ID-0015 · Localisation anormale', date: '05/06/2026', heure: '14:20', niveau: 'danger' },
  { id: 5, type: 'Solde insuffisant', description: 'Etudiant ID-0033 · Tentative paiement restaurant', date: '05/06/2026', heure: '12:05', niveau: 'info' },
];

function getNiveau(niveau) {
  if (niveau === 'danger') return { bg: 'border-red-500', badge: 'bg-red-500', label: 'CRITIQUE' };
  if (niveau === 'warning') return { bg: 'border-yellow-500', badge: 'bg-yellow-500', label: 'ATTENTION' };
  if (niveau === 'orange') return { bg: 'border-orange-500', badge: 'bg-orange-500', label: 'ALERTE' };
  return { bg: 'border-blue-500', badge: 'bg-blue-500', label: 'INFO' };
}

export default function Alertes() {
  const navigate = useNavigate();
  return (
    <div className='min-h-screen bg-gray-900 text-white'>
      <nav className='bg-gray-800 px-8 py-4 flex justify-between items-center'>
        <h1 className='text-xl font-bold text-cyan-400'>IntelliCampus</h1>
        <div className='flex items-center gap-4'>
          <button onClick={() => navigate('/admin')} className='text-gray-300 hover:text-cyan-400 text-sm'>retour</button>
          <button onClick={() => { localStorage.clear(); navigate('/login'); }} className='bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg text-sm font-bold'>Deconnexion</button>
        </div>
      </nav>
      <div className='p-8'>
        <h2 className='text-2xl font-bold mb-2'>Alertes IA</h2>
        <p className='text-gray-400 mb-6'>Anomalies et comportements suspects detectes</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          <div className='bg-gray-800 rounded-xl p-6 border border-red-500'>
            <p className='text-gray-400 text-sm mb-1'>Alertes critiques</p>
            <p className='text-3xl font-bold text-red-400'>2</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-yellow-500'>
            <p className='text-gray-400 text-sm mb-1'>Alertes en cours</p>
            <p className='text-3xl font-bold text-yellow-400'>3</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-green-500'>
            <p className='text-gray-400 text-sm mb-1'>Resolues aujourd hui</p>
            <p className='text-3xl font-bold text-green-400'>7</p>
          </div>
        </div>
        <div className='space-y-4'>
          {alertes.map(a => {
            const n = getNiveau(a.niveau);
            return (
              <div key={a.id} className={'bg-gray-800 rounded-xl p-6 border-l-4 ' + n.bg}>
                <div className='flex justify-between items-start'>
                  <div>
                    <div className='flex items-center gap-3 mb-2'>
                      <span className={n.badge + ' text-white text-xs font-bold px-2 py-1 rounded'}>{n.label}</span>
                      <span className='font-bold text-white'>{a.type}</span>
                    </div>
                    <p className='text-gray-400 text-sm'>{a.description}</p>
                  </div>
                  <div className='text-right text-xs text-gray-500'>
                    <p>{a.date}</p>
                    <p>{a.heure}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
