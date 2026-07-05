import React, { useState, useEffect } from 'react';
import api from './api';
import "../Styling/stylingforparking.css";

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/api/profile/');
        setUserData(response.data);
      } catch (err) {
        setError("Failed to load profile data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <div className="auth-page"><h3>Loading...</h3></div>;
  if (error) return <div className="auth-page"><h3>{error}</h3></div>;

  return (
    <div className="auth-page">
      <div className="compact-card profile-card">
        <div className="profile-icon">
          {userData.username.charAt(0).toUpperCase()}
        </div>
        <h2>User Profile</h2>
        <hr />
        <div className="profile-details">
          <p><strong>Username:</strong> {userData.username}</p>
          <p><strong>Email:</strong> {userData.email}</p>
          <p><strong>Member Since:</strong> {userData.date_joined}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;