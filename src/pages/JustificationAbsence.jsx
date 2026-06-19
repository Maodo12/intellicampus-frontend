import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, Clock, FileText, Upload, 
  CheckCircle, XCircle, AlertCircle, Download,
  GraduationCap, User, BookOpen, Send, Eye
} from 'lucide-react';

export default function JustificationAbsence() {
  const navigate = useNavigate();
  const [step, setStep] = useState('list');
  const [selectedAbsence, setSelectedAbsence] = useState(null);
  const [justificationText, setJustificationText] = useState('');
  const [justificationFile, setJustificationFile] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Liste des absences (simulation)
  const [absences] = useState([
    { id: 1, date: '10/06/2026', cours: 'Algorithmique', heure: '08h00-10h00', professeur: 'M. Diallo', status: 'non_justifie', salle: 'Amphi A' },
    { id: 2, date: '12/06/2026', cours: 'Base de données', heure: '10h00-12h00', professeur: 'Mme Ndiaye', status: 'non_justifie', salle: 'Salle 204' },
    { id: 3, date: '08/06/2026', cours: 'Réseaux', heure: '14h00-16h00', professeur: 'M. Fall', status: 'justifie', salle: 'Labo 3' },
  ]);

  const [justifications, setJustifications] = useState([
    { id: 1, absenceId: 3, date: '09/06/2026', motif: 'Rendez-vous médical', status: 'accepte' }
  ]);

  const handleJustify = (absence) => {
    setSelectedAbsence(absence);
    setStep('justify');
  };

  const handleSubmitJustification = (e) => {
    e.preventDefault();
    if (!justificationText) {
      alert('Veuillez entrer un motif de justification');
      return;
    }
    
    // Simulation d'envoi
    const newJustif = {
      id: justifications.length + 1,
      absenceId: selectedAbsence.id,
      date: new Date().toLocaleDateString('fr-FR'),
      motif: justificationText,
      file: justificationFile?.name,
      status: 'en_attente'
    };
    setJustifications([...justifications, newJustif]);
    
    // Mettre à jour le statut de l'absence
    const updatedAbsences = absences.map(a => 
      a.id === selectedAbsence.id ? { ...a, status: 'en_attente' } : a
    );
    
    setSuccessMessage(`✅ Justification envoyée pour ${selectedAbsence.cours} du ${selectedAbsence.date}`);
    setTimeout(() => {
      setSuccessMessage('');
      setStep('list');
      setSelectedAbsence(null);
      setJustificationText('');
      setJustificationFile(null);
    }, 3000);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'justifie':
        return { bg: 'bg-green-500/20', text: 'text-green-400', label: '✅ Justifié', icon: CheckCircle };
      case 'en_attente':
        return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: '⏳ En attente', icon: Clock };
      case 'accepte':
        return { bg: 'bg-green-500/20', text: 'text-green-400', label: '✅ Accepté', icon: CheckCircle };
      default:
        return { bg: 'bg-red-500/20', text: 'text-red-400', label: '❌ Non justifié', icon: XCircle };
    }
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
                <FileText size={16} />
              </div>
              <h1 className='text-xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent'>
                IntelliCampus - Justification d'absence
              </h1>
            </div>
            <button 
              onClick={() => navigate('/student')} 
              className='flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-300'
            >
              <ArrowLeft size={16} /> Retour
            </button>
          </div>
        </div>
      </nav>

      <div className='max-w-4xl mx-auto px-4 py-8 relative z-10'>
        
        {/* Message de succès */}
        {successMessage && (
          <div className='fixed top-20 right-4 z-50 bg-green-500/90 backdrop-blur-sm rounded-xl p-4 animate-slide-in-right'>
            <div className='flex items-center gap-2'>
              <CheckCircle size={20} />
              <span>{successMessage}</span>
            </div>
          </div>
        )}

        {/* En-tête */}
        <div className='text-center mb-8'>
          <div className='inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg mb-4 animate-float'>
            <FileText size={36} className='text-white' />
          </div>
          <h2 className='text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent'>
            Justification d'absence
          </h2>
          <p className='text-gray-400 mt-1'>Justifiez vos absences en ligne</p>
        </div>

        {step === 'list' && (
          <>
            {/* Statistiques */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6'>
              <div className='bg-white/5 rounded-xl p-4 text-center'>
                <p className='text-2xl font-bold text-blue-400'>{absences.filter(a => a.status === 'non_justifie').length}</p>
                <p className='text-xs text-gray-400'>Absences non justifiées</p>
              </div>
              <div className='bg-white/5 rounded-xl p-4 text-center'>
                <p className='text-2xl font-bold text-yellow-400'>{absences.filter(a => a.status === 'en_attente').length}</p>
                <p className='text-xs text-gray-400'>En attente de validation</p>
              </div>
              <div className='bg-white/5 rounded-xl p-4 text-center'>
                <p className='text-2xl font-bold text-green-400'>{absences.filter(a => a.status === 'justifie').length + justifications.filter(j => j.status === 'accepte').length}</p>
                <p className='text-xs text-gray-400'>Absences justifiées</p>
              </div>
            </div>

            {/* Liste des absences */}
            <div className='space-y-3'>
              <h3 className='font-bold text-lg mb-3'>Mes absences</h3>
              {absences.map((absence) => {
                const status = getStatusBadge(absence.status);
                const StatusIcon = status.icon;
                return (
                  <div key={absence.id} className='bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10'>
                    <div className='flex flex-wrap justify-between items-start gap-3'>
                      <div className='flex-1'>
                        <div className='flex items-center gap-2 mb-1'>
                          <BookOpen size={16} className='text-blue-400' />
                          <span className='font-bold'>{absence.cours}</span>
                        </div>
                        <div className='flex flex-wrap gap-3 text-sm text-gray-400'>
                          <span className='flex items-center gap-1'><Calendar size={12} /> {absence.date}</span>
                          <span className='flex items-center gap-1'><Clock size={12} /> {absence.heure}</span>
                          <span className='flex items-center gap-1'><User size={12} /> {absence.professeur}</span>
                        </div>
                        <p className='text-xs text-gray-500 mt-1'>Salle: {absence.salle}</p>
                      </div>
                      <div className='text-right'>
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${status.bg} ${status.text}`}>
                          <StatusIcon size={10} /> {status.label}
                        </span>
                        {absence.status === 'non_justifie' && (
                          <button 
                            onClick={() => handleJustify(absence)}
                            className='mt-2 w-full px-3 py-1 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-sm transition'
                          >
                            Justifier
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Formulaire de justification */}
        {step === 'justify' && selectedAbsence && (
          <form onSubmit={handleSubmitJustification} className='animate-fade-in'>
            <div className='bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10'>
              <div className='mb-6 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20'>
                <p className='text-sm text-gray-400'>Absence à justifier</p>
                <p className='font-bold'>{selectedAbsence.cours}</p>
                <p className='text-sm text-gray-400'>{selectedAbsence.date} • {selectedAbsence.heure} • {selectedAbsence.salle}</p>
              </div>

              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-2 block'>Motif de l'absence *</label>
                <select
                  value={justificationText}
                  onChange={(e) => setJustificationText(e.target.value)}
                  className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition'
                  required
                >
                  <option value="">Sélectionnez un motif</option>
                  <option value="maladie">Maladie</option>
                  <option value="rendez-vous_medical">Rendez-vous médical</option>
                  <option value="urgences_familiales">Urgences familiales</option>
                  <option value="transports">Problèmes de transport</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-2 block'>Description détaillée</label>
                <textarea
                  value={justificationText}
                  onChange={(e) => setJustificationText(e.target.value)}
                  className='w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-blue-400 focus:outline-none transition min-h-[100px]'
                  placeholder="Décrivez les raisons de votre absence..."
                  required
                />
              </div>

              <div className='mb-6'>
                <label className='text-sm text-gray-400 mb-2 block'>Justificatif (optionnel)</label>
                <div className='border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer'
                  onClick={() => document.getElementById('fileInput').click()}>
                  <Upload size={32} className='mx-auto text-gray-400 mb-2' />
                  <p className='text-sm text-gray-400'>Cliquez pour télécharger un justificatif</p>
                  <p className='text-xs text-gray-500'>PDF, JPG, PNG (max 5MB)</p>
                  <input type='file' id='fileInput' className='hidden' onChange={(e) => setJustificationFile(e.target.files[0])} />
                  {justificationFile && (
                    <p className='text-green-400 text-sm mt-2'>✓ {justificationFile.name}</p>
                  )}
                </div>
              </div>

              <div className='flex gap-3'>
                <button type='button' onClick={() => setStep('list')} className='flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition'>
                  Annuler
                </button>
                <button type='submit' className='flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 transition font-bold flex items-center justify-center gap-2'>
                  <Send size={18} /> Envoyer la justification
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Historique des justifications */}
        {step === 'list' && justifications.length > 0 && (
          <div className='mt-8'>
            <h3 className='font-bold text-lg mb-3'>Historique des justifications</h3>
            <div className='space-y-2'>
              {justifications.map((justif) => {
                const absence = absences.find(a => a.id === justif.absenceId);
                const status = getStatusBadge(justif.status);
                const StatusIcon = status.icon;
                return (
                  <div key={justif.id} className='bg-white/5 rounded-xl p-3'>
                    <div className='flex justify-between items-center'>
                      <div>
                        <p className='font-medium'>{absence?.cours}</p>
                        <p className='text-xs text-gray-500'>{justif.date} • Motif: {justif.motif}</p>
                      </div>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${status.bg} ${status.text}`}>
                        <StatusIcon size={10} /> {status.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-right {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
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
          animation: fade-in 0.4s ease-out;
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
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