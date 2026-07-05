import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import api from '../api/axios';

interface BookingDetail {
  id: number;
  flightNumber: string;
  airlineName?: string; 
  estDepartureTime: string;
  customerFirstName: string;
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<BookingDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchBookings = async () => {
      const savedBookingsIds: number[] = JSON.parse(localStorage.getItem('myBookings') || '[]');
      
      if (savedBookingsIds.length === 0) {
        setLoading(false);
        return;
      }

      try {
        const promises = savedBookingsIds.map(id => api.get(`/flights/book/${id}`));
        const responses = await Promise.all(promises);
        
        const fetchedBookings = responses.map(res => res.data);
        setBookings(fetchedBookings);
      } catch (error) {
        console.error("Error cargando reservas", error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchBookings();
  }, [token]);

  if (!token) return <Navigate to="/login" replace />;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Mis Reservas 🎫</h2>
      
      {loading ? (
        <p>Cargando tus reservas...</p>
      ) : bookings.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>Aún no has reservado ningún vuelo.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {bookings.map(booking => (
            <li key={booking.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
              <p><strong>Vuelo:</strong> {booking.flightNumber}</p>
              <p><strong>Fecha de Salida:</strong> {new Date(booking.estDepartureTime).toLocaleString()}</p>
              <p><strong>Pasajero:</strong> {booking.customerFirstName}</p>
              <p><strong>ID Reserva:</strong> #{booking.id}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}