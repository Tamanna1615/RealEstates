import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import initialPropertyData from '../data/propertyData'; 
import AdminPanel from '../components/AdminPanel';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState(initialPropertyData);

  const addProperty = (newProperty) => {
    setProperties(prev => [...prev, { ...newProperty, id: Date.now() }]);
  };

  const updateProperty = (updatedProperty) => {
    setProperties(prev => prev.map(p => p.id === updatedProperty.id ? updatedProperty : p));
  };

  const deleteProperty = (id) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Admin Dashboard</Typography>
      
      {}
      <AdminPanel
        properties={properties}
        onAdd={addProperty}
        onUpdate={updateProperty}
        onDelete={deleteProperty}
      />
    </Box>
  );
}
