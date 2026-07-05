import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Navbar() {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      api.get('/users/current')
        .then(res => {
          setUserName(`${res.data.firstName} ${res.data.lastName}`);
        })
        .catch(() => {
          handleLogout();
        });
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUserName('');
    navigate('/login');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 20px', backgroundColor: '#343a40', color: 'white', alignItems: 'center' }}>
      <Link to="/search" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Fly Away ✈️</Link>
      
      <div>
        {token ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Link to="/mis-reservas" style={{ color: '#ffc107', textDecoration: 'none', fontWeight: 'bold' }}>
              Mis Reservas
            </Link>
            <span> Hola, <strong>{userName || 'Cargando...'}</strong></span>
            <button onClick={handleLogout} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', marginRight: '10px' }}>Login</Link>
            <Link to="/register" style={{ color: 'white' }}>Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
}