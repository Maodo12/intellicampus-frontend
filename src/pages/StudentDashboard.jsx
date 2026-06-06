import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className='min-h-screen bg-gray-900 text-white'>
      <nav className='bg-gray-800 px-8 py-4 flex justify-between items-center'>
        <h1 className='text-xl font-bold text-cyan-400'>IntelliCampus</h1>
        <div className='flex items-center gap-4'>
          <span className='text-gray-300'>Etudiant</span>
          <button onClick={handleLogout} className='bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg text-sm font-bold'>Deconnexion</button>
        </div>
      </nav>
      <div className='p-8'>
        <h2 className='text-2xl font-bold mb-6'>Tableau de bord</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
          <div className='bg-gray-800 rounded-xl p-6 border border-cyan-500'>
            <p className='text-gray-400 text-sm mb-1'>Solde disponible</p>
            <p className='text-3xl font-bold text-cyan-400'>12 500 FCFA</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-green-500'>
            <p className='text-gray-400 text-sm mb-1'>Transactions ce mois</p>
            <p className='text-3xl font-bold text-green-400'>8</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-purple-500'>
            <p className='text-gray-400 text-sm mb-1'>Statut carte NFC</p>
            <p className='text-3xl font-bold text-purple-400'>Active</p>
          </div>
        </div>
        <div className='bg-gray-800 rounded-xl p-6'>
          <div className='flex justify-between items-center mb-4'>
            <h3 className='text-lg font-bold text-cyan-400'>Dernieres transactions</h3>
            <button onClick={() => navigate('/historique')} className='bg-cyan-500 hover:bg-cyan-400 px-4 py-2 rounded-lg text-sm font-bold'>Voir tout l historique</button>
          </div>
          <table className='w-full text-sm'>
            <thead>
              <tr className='text-gray-400 border-b border-gray-700'>
                <th className='text-left py-2'>Date</th>
                <th className='text-left py-2'>Service</th>
                <th className='text-left py-2'>Montant</th>
                <th className='text-left py-2'>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr className='border-b border-gray-700'>
                <td className='py-3'>06/06/2026</td>
                <td className='py-3'>Restaurant universitaire</td>
                <td className='py-3'>1 500 FCFA</td>
                <td className='py-3'><span className='bg-green-500 text-white px-2 py-1 rounded text-xs'>OK</span></td>
              </tr>
              <tr className='border-b border-gray-700'>
                <td className='py-3'>05/06/2026</td>
                <td className='py-3'>Photocopie</td>
                <td className='py-3'>500 FCFA</td>
                <td className='py-3'><span className='bg-green-500 text-white px-2 py-1 rounded text-xs'>OK</span></td>
              </tr>
              <tr>
                <td className='py-3'>04/06/2026</td>
                <td className='py-3'>Bibliotheque</td>
                <td className='py-3'>750 FCFA</td>
                <td className='py-3'><span className='bg-yellow-500 text-white px-2 py-1 rounded text-xs'>En attente</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
