import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Historique from './pages/Historique';
import Alertes from './pages/Alertes';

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
      </Routes>
    </BrowserRouter>
  );
}
