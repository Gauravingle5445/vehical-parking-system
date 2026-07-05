import React, { useState, useEffect } from 'react';
import api from './api';
import { notification } from "./ShowNotification.jsx";

const Manage = () => {
  const [bookings, setBookings] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [filterDate, setFilterDate] = useState(""); // State for the search bar

  const fetchBookings = async () => {
    try {
      const res = await api.get('/api/book-slot/');
      setBookings(res.data.my_bookings);
      setIsAdmin(res.data.is_admin);
    } catch (err) {
      notification("Error loading parking data.");
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  // Filter logic: If a date is selected, only show matches for 'parked_at'
  const filteredBookings = bookings.filter((b) => {
    if (!filterDate) return true; // Show all if no date selected
    const bookingDate = new Date(b.parked_at).toISOString().split('T')[0];
    return bookingDate === filterDate;
  });

  const handleUnpark = async (id, slot, owner) => {
    if (!window.confirm(`Unpark ${owner} from ${slot}?`)) return;
    try {
      const res = await api.patch(`/api/book-slot/${id}/`);
      notification(res.data.message);
      fetchBookings();
    } catch (err) {
      notification("Failed to unpark.");
    }
  };

  return (
    <div className="manage-page">
      <div className="manage-header">
        <h2>{isAdmin ? "Admin Control Panel" : "My Parking History"}</h2>
        
        {/* Search Bar for Admin */}
        {isAdmin && (
          <div className="search-container">
            <label>Filter by Date: </label>
            <input 
              type="date" 
              className="date-search-input"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
            <button className="btn-clear" onClick={() => setFilterDate("")}>Clear</button>
          </div>
        )}
      </div>

      <div className="table-container">
        <table className="parking-table">
          <thead>
            <tr>
              {isAdmin && <th>Booked By</th>}
              <th>Owner Name</th>
              <th>Vehicle No.</th>
              <th>Slot</th>
              <th>Parked At</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((b) => (
                <tr key={b.id}>
                  {isAdmin && <td className="admin-text">{b.user_name}</td>}
                  <td>{b.owner_name}</td>
                  <td>{b.vehicle_number}</td>
                  <td><strong>{b.slot_number}</strong></td>
                  <td>{new Date(b.parked_at).toLocaleString()}</td>
                  <td>
                    {b.is_active ? 
                      <span className="badge-active">Parked</span> : 
                      <span className="badge-cleared">Cleared</span>
                    }
                  </td>
                  <td>
                    {b.is_active && (
                      <button className="btn-unpark" onClick={() => handleUnpark(b.id, b.slot_number, b.owner_name)}>
                        Unpark
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isAdmin ? 7 : 6} style={{textAlign: 'center', padding: '20px'}}>
                  {isAdmin ? "No bookings found for this date.":"No booking Found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Manage;