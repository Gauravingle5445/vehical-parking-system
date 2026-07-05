import React, { useState, useEffect } from 'react';
import api from './api';
import { useNavigate } from 'react-router-dom';
import "../Styling/stylingforparking.css";
import {notification} from "./ShowNotification.jsx"
const Home = () => {
  const navigate = useNavigate();
  const [occupiedSlots, setOccupiedSlots] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    owner_name: '',
    vehicle_type: 'car',
    vehicle_number: '',
    slot_number: '' // Start empty
  });

  // 1. Fetch current status from Backend
  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await api.get('/api/book-slot/'); 
        // Ensure we are getting the list of strings like ["S1", "S7"]
        const taken = response.data.occupied_slots || [];
        setOccupiedSlots(taken);

        // Find the first available slot to set as default
        const allSlots = Array.from({ length: 30 }, (_, i) => `S${i + 1}`);
        const firstAvailable = allSlots.find(s => !taken.includes(s));
        
        setFormData(prev => ({ ...prev, slot_number: firstAvailable || '' }));
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStatus();
  }, []);

  // 2. Generate the VACANT slots only
  const availableSlots = Array.from({ length: 30 }, (_, i) => `S${i + 1}`)
    .filter(slot => !occupiedSlots.includes(slot));

   const handleBooking = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      notification("Please login to book a slot.");
      navigate('/login');
      return;
    }

    try {
      // Use the relative path since your api.js likely has the /api/ prefix
      const response = await api.post('/api/book-slot/', formData);
      notification("Slot booked, See details in manage")
      setFormData({...formData,owner_name:'',vehicle_type:'',vehicle_number:'',slot_number:''})
    // 2. SweetAlert uses 'isConfirmed'
    } catch (err) {
      notification(err.response?.data?.error || "Booking failed.");
    }
  };

  if (loading) return <div className="auth-page"><h3>Checking available slots...</h3></div>;

  return (
    <div className="auth-page">
      <div className="compact-card booking-card">
        <h3>Book a Parking Slot</h3>
        
        <form onSubmit={handleBooking} className="auth-form">
          <input 
            className="small-input"
            type="text" 
            placeholder="Owner Name" 
            value={formData.owner_name}
            onChange={e => setFormData({...formData, owner_name: e.target.value})} 
            required 
          />
          
          <select 
            className="small-input"
            value={formData.vehicle_type}
            onChange={e => setFormData({...formData, vehicle_type: e.target.value})}
          >
            <option value="car">Car</option>
            <option value="bike">Bike</option>
            <option value="truck">Truck</option>
          </select>

          <input 
            className="small-input"
            type="text" 
            placeholder="Vehicle Number (MH-12-AB-1234)"
            value={formData.vehicle_number}
            onChange={e => setFormData({...formData, vehicle_number: e.target.value})} 
            required 
          />

          <label className="slot-label">Select Vacant Slot:</label>
          <select 
            className="small-input"
            value={formData.slot_number}
            onChange={e => setFormData({...formData, slot_number: e.target.value})}
            required
          >
            {availableSlots.length > 0 ? (
              availableSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))
            ) : (
              <option value="" disabled>Parking Full</option>
            )}
          </select>

          <button 
            className="btn-auth-compact" 
            type="submit" 
            disabled={availableSlots.length === 0}
          >
            {availableSlots.length === 0 ? "No Slots Available" : "Book Slot"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;