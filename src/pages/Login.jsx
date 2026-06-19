import { useState } from 'react';
// import api from '../services/api'; // Commentez temporairement
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // MODE DÉVELOPPEMENT : Accepter n'importe quel email/mdp
    // ou vérifiez des credentials spécifiques
    if (email && password) { // Accepte toute connexion non vide
      // Simulez un token et un rôle
      localStorage.setItem('token', 'fake-token-dev');
      
      // Déterminez le rôle basé sur l'email ou fixez-le
      let role = 'STUDENT'; // Rôle par défaut
      if (email.includes('admin')) role = 'ADMIN';
      
      localStorage.setItem('role', role);
      
      // Redirection
      if (role === 'ADMIN') navigate('/admin');
      else navigate('/student');
    } else {
      setError('Veuillez entrer un email et mot de passe');
    }
    
    /* Code original commenté
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      if (res.data.role === 'ADMIN') navigate('/admin');
      else navigate('/student');
    } catch (err) {
      setError('Email ou mot de passe incorrect');
    }
    */
  };

  return (
    // ... le reste du JSX reste identique
    <div className='min-h-screen bg-gray-900 flex items-center justify-center'>
      <div className='bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md'>
        <h1 className='text-3xl font-bold text-cyan-400 text-center mb-2'>IntelliCampus</h1>
        <p className='text-gray-400 text-center mb-6'>Connectez-vous à votre espace</p>
        {error && <p className='text-red-400 text-center mb-4'>{error}</p>}
        <form onSubmit={handleLogin} className='space-y-4'>
          <input type='email' placeholder='Email' value={email} onChange={e => setEmail(e.target.value)} className='w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400' required />
          <input type='password' placeholder='Mot de passe' value={password} onChange={e => setPassword(e.target.value)} className='w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400' required />
          <button type='submit' className='w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-white font-bold rounded-lg transition'>Se connecter</button>
        </form>
      </div>
    </div>
  );
}