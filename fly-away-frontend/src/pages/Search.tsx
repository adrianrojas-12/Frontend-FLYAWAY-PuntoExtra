import React, { useState } from 'react';
import api from '../api/axios';
import type { Flight } from '../types';

export default function Search() {
  const [flightNumber, setFlightNumber] = useState('');
  const [airlineName, setAirlineName] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [flights, setFlights] = useState<Flight[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const token = localStorage.getItem('token');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setHasSearched(true);

    try {
      const params: Record<string, string> = {};
      if (flightNumber) params.flightNumber = flightNumber;
      if (airlineName) params.airlineName = airlineName;
      if (dateFrom) params.estDepartureTimeFrom = new Date(dateFrom).toISOString();
      if (dateTo) params.estDepartureTimeTo = new Date(dateTo).toISOString();

      const response = await api.get('/flights/search', { params });
      setFlights(response.data.items || []);
    } catch (err: any) {
      setError('Ocurrió un error al buscar los vuelos.');
    }
  };

  const handleBook = async (flightId: number) => {
    if (!token) {
      setError('Debes iniciar sesión para reservar un vuelo.');
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await api.post('/flights/book', { flightId });
      const bookingId = response.data.id;
      
      setSuccess(`¡Vuelo reservado con éxito! Tu ID de reserva es: ${bookingId}`);
      
      const savedBookings = JSON.parse(localStorage.getItem('myBookings') || '[]');
      savedBookings.push(bookingId);
      localStorage.setItem('myBookings', JSON.stringify(savedBookings));
      
      setFlights(flights.map(f => f.id === flightId ? { ...f, availableSeats: f.availableSeats - 1 } : f));
    } catch (err: any) {
      const backendError = err.response?.data?.detail || 'Error al reservar el vuelo.';
      setError(backendError);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>Buscar Vuelos 🔍</h2>

      <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <div>
          <label>Número de Vuelo:</label>
          <input type="text" value={flightNumber} onChange={e => setFlightNumber(e.target.value)} style={{ width: '100%', padding: '8px' }} placeholder="Ej: LA123" />
        </div>
        <div>
          <label>Aerolínea:</label>
          <input type="text" value={airlineName} onChange={e => setAirlineName(e.target.value)} style={{ width: '100%', padding: '8px' }} placeholder="Ej: LATAM" />
        </div>
        <div>
          <label>Salida desde:</label>
          <input type="datetime-local" value={dateFrom} onChange={e => setDateFrom(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        </div>
        <div>
          <label>Salida hasta:</label>
          <input type="datetime-local" value={dateTo} onChange={e => setDateTo(e.target.value)} style={{ width: '100%', padding: '8px' }} />
        </div>
        <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Buscar
        </button>
      </form>

      {error && <p style={{ color: 'red', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '4px' }}>{error}</p>}
      {success && <p style={{ color: 'green', padding: '10px', backgroundColor: '#e6f9e6', borderRadius: '4px' }}>{success}</p>}

      {hasSearched && flights.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>No se encontraron vuelos con esos criterios. Intenta con otros filtros.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#e9ecef', textAlign: 'left' }}>
              <th style={{ padding: '10px', border: '1px solid #ccc' }}>Vuelo</th>
              <th style={{ padding: '10px', border: '1px solid #ccc' }}>Aerolínea</th>
              <th style={{ padding: '10px', border: '1px solid #ccc' }}>Salida</th>
              <th style={{ padding: '10px', border: '1px solid #ccc' }}>Asientos</th>
              <th style={{ padding: '10px', border: '1px solid #ccc' }}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {flights.map(flight => (
              <tr key={flight.id}>
                <td style={{ padding: '10px', border: '1px solid #ccc' }}>{flight.flightNumber}</td>
                <td style={{ padding: '10px', border: '1px solid #ccc' }}>{flight.airlineName}</td>
                <td style={{ padding: '10px', border: '1px solid #ccc' }}>{new Date(flight.estDepartureTime).toLocaleString()}</td>
                <td style={{ padding: '10px', border: '1px solid #ccc' }}>{flight.availableSeats}</td>
                <td style={{ padding: '10px', border: '1px solid #ccc', textAlign: 'center' }}>
                  <button onClick={() => handleBook(flight.id)} disabled={flight.availableSeats === 0 || !token} style={{ padding: '5px 10px', backgroundColor: flight.availableSeats === 0 ? '#ccc' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: flight.availableSeats === 0 ? 'not-allowed' : 'pointer' }}>
                    Reservar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}