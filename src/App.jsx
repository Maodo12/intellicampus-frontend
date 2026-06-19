import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Historique from './pages/Historique';
import Alertes from './pages/Alertes';
import Recharge from './pages/Recharge';
import Profile from './pages/Profile';
import GestionEtudiants from './pages/GestionEtudiants';
import Paiement from './pages/Paiement';
import HistoriqueGlobal from './pages/HistoriqueGlobal';
import PaiementScolarite from './pages/PaiementScolarite';
import JustificationAbsence from './pages/JustificationAbsence';
import PlanCampus from './pages/PlanCampus';
import Covoiturage from './pages/Covoiturage';
import GestionChambres from './pages/GestionChambres';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<Login />} />
        <Route path='/student' element={<StudentDashboard />} />
        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/historique' element={<Historique />} />
        <Route path='/alertes' element={<Alertes />} />
        <Route path='/recharge' element={<Recharge />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/admin/students' element={<GestionEtudiants />} />
        <Route path='/paiement' element={<Paiement />} />
        <Route path='/admin/historique' element={<HistoriqueGlobal />} />
        <Route path='/paiement-scolarite' element={<PaiementScolarite />} />
        <Route path='/justification-absence' element={<JustificationAbsence />} />
        <Route path='/plan-campus' element={<PlanCampus />} />
        <Route path='/covoiturage' element={<Covoiturage />} />
        <Route path='/gestion-chambres' element={<GestionChambres />} />
      </Routes>
    </BrowserRouter>
  );
}