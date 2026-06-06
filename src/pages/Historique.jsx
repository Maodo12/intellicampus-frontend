import { useNavigate } from 'react-router-dom';

const transactions = [
  { id: 1, date: '06/06/2026', heure: '12:30', service: 'Restaurant universitaire', montant: '1 500 FCFA', statut: 'OK' },
  { id: 2, date: '05/06/2026', heure: '10:15', service: 'Photocopie', montant: '500 FCFA', statut: 'OK' },
  { id: 3, date: '04/06/2026', heure: '14:00', service: 'Bibliotheque', montant: '750 FCFA', statut: 'En attente' },
  { id: 4, date: '03/06/2026', heure: '08:45', service: 'Restaurant universitaire', montant: '1 500 FCFA', statut: 'OK' },
  { id: 5, date: '02/06/2026', heure: '16:20', service: 'Transport', montant: '200 FCFA', statut: 'OK' },
  { id: 6, date: '01/06/2026', heure: '11:00', service: 'Photocopie', montant: '300 FCFA', statut: 'Echoue' },
];

function getStatutColor(statut) {
  if (statut === 'OK') return 'bg-green-500';
  if (statut === 'En attente') return 'bg-yellow-500';
  return 'bg-red-500';
}

export default function Historique() {
  const navigate = useNavigate();
  return (
    <div className='min-h-screen bg-gray-900 text-white'>
      <nav className='bg-gray-800 px-8 py-4 flex justify-between items-center'>
        <h1 className='text-xl font-bold text-cyan-400'>IntelliCampus</h1>
        <div className='flex items-center gap-4'>
          <button onClick={() => navigate('/student')} className='text-gray-300 hover:text-cyan-400 text-sm'>retour</button>
          <button onClick={() => { localStorage.clear(); navigate('/login'); }} className='bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg text-sm font-bold'>Deconnexion</button>
        </div>
      </nav>
      <div className='p-8'>
        <h2 className='text-2xl font-bold mb-2'>Historique des transactions</h2>
        <p className='text-gray-400 mb-6'>Toutes vos transactions campus</p>
        <div className='bg-gray-800 rounded-xl p-6'>
          <table className='w-full text-sm'>
            <thead>
              <tr className='text-gray-400 border-b border-gray-700'>
                <th className='text-left py-3'>ID</th>
                <th className='text-left py-3'>Date</th>
                <th className='text-left py-3'>Heure</th>
                <th className='text-left py-3'>Service</th>
                <th className='text-left py-3'>Montant</th>
                <th className='text-left py-3'>Statut</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id} className='border-b border-gray-700 hover:bg-gray-700 transition'>
                  <td className='py-3 text-gray-400'>#{t.id}</td>
                  <td className='py-3'>{t.date}</td>
                  <td className='py-3'>{t.heure}</td>
                  <td className='py-3'>{t.service}</td>
                  <td className='py-3 font-bold text-cyan-400'>{t.montant}</td>
                  <td className='py-3'><span className={getStatutColor(t.statut) + ' px-2 py-1 rounded text-xs font-bold text-white'}>{t.statut}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
