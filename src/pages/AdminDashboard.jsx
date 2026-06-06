import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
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
          <span className='text-gray-300'>Admin</span>
          <button onClick={handleLogout} className='bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg text-sm font-bold'>Deconnexion</button>
        </div>
      </nav>
      <div className='p-8'>
        <h2 className='text-2xl font-bold mb-6'>Tableau de bord Admin</h2>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          <div className='bg-gray-800 rounded-xl p-6 border border-cyan-500'>
            <p className='text-gray-400 text-sm mb-1'>Etudiants actifs</p>
            <p className='text-3xl font-bold text-cyan-400'>142</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-green-500'>
            <p className='text-gray-400 text-sm mb-1'>Transactions aujourd hui</p>
            <p className='text-3xl font-bold text-green-400'>37</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-orange-500'>
            <p className='text-gray-400 text-sm mb-1'>Alertes actives</p>
            <p className='text-3xl font-bold text-orange-400'>3</p>
          </div>
          <div className='bg-gray-800 rounded-xl p-6 border border-purple-500'>
            <p className='text-gray-400 text-sm mb-1'>Cartes NFC actives</p>
            <p className='text-3xl font-bold text-purple-400'>138</p>
          </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className='bg-gray-800 rounded-xl p-6'>
            <h3 className='text-lg font-bold text-cyan-400 mb-4'>Derniers etudiants</h3>
            <table className='w-full text-sm'>
              <thead>
                <tr className='text-gray-400 border-b border-gray-700'>
                  <th className='text-left py-2'>Nom</th>
                  <th className='text-left py-2'>Email</th>
                  <th className='text-left py-2'>Statut</th>
                </tr>
              </thead>
              <tbody>
                <tr className='border-b border-gray-700'>
                  <td className='py-3'>Amadou Diallo</td>
                  <td className='py-3'>amadou@esp.sn</td>
                  <td className='py-3'><span className='bg-green-500 text-white px-2 py-1 rounded text-xs'>Actif</span></td>
                </tr>
                <tr className='border-b border-gray-700'>
                  <td className='py-3'>Fatou Ndiaye</td>
                  <td className='py-3'>fatou@esp.sn</td>
                  <td className='py-3'><span className='bg-green-500 text-white px-2 py-1 rounded text-xs'>Actif</span></td>
                </tr>
                <tr>
                  <td className='py-3'>Moussa Sow</td>
                  <td className='py-3'>moussa@esp.sn</td>
                  <td className='py-3'><span className='bg-red-500 text-white px-2 py-1 rounded text-xs'>Bloque</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='bg-gray-800 rounded-xl p-6'>
            <div className='flex justify-between items-center mb-4'>
              <h3 className='text-lg font-bold text-orange-400'>Alertes recentes</h3>
              <button onClick={() => navigate('/alertes')} className='bg-orange-500 hover:bg-orange-400 px-4 py-2 rounded-lg text-sm font-bold'>Voir toutes les alertes</button>
            </div>
            <div className='space-y-3'>
              <div className='bg-gray-700 rounded-lg p-4 border-l-4 border-red-500'>
                <p className='font-bold text-red-400'>Fraude detectee</p>
                <p className='text-gray-400 text-sm'>Etudiant ID-0042 · 3 transactions en 2 min</p>
                <p className='text-gray-500 text-xs mt-1'>06/06/2026 21:30</p>
              </div>
              <div className='bg-gray-700 rounded-lg p-4 border-l-4 border-yellow-500'>
                <p className='font-bold text-yellow-400'>Comportement suspect</p>
                <p className='text-gray-400 text-sm'>Etudiant ID-0078 · Montant inhabituel</p>
                <p className='text-gray-500 text-xs mt-1'>06/06/2026 20:15</p>
              </div>
              <div className='bg-gray-700 rounded-lg p-4 border-l-4 border-orange-500'>
                <p className='font-bold text-orange-400'>Carte non reconnue</p>
                <p className='text-gray-400 text-sm'>Terminal Bibliotheque · Tentative acces</p>
                <p className='text-gray-500 text-xs mt-1'>06/06/2026 19:45</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
