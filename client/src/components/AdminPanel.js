import React, { useState, useEffect } from 'react';
import { 
  Box, Typography, TextField, Button, Paper, Table, TableBody, 
  TableCell, TableHead, TableRow, IconButton 
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import UpdateIcon from '@mui/icons-material/Update';

const emptyForm = {
  title: '',
  location: '',
  price: '',
  type: '',
  bhk: '',
  image: '',
  lat: '',
  lng: '',
  datePosted: new Date().toISOString().split('T')[0], 
};

export default function AdminPanel({ properties, onAdd, onUpdate, onDelete }) {
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (editingId) {
      const propertyToEdit = properties.find(p => p.id === editingId);
      if (propertyToEdit) {
        setFormData(propertyToEdit);
      }
    } else {
      setFormData(emptyForm);
    }
  }, [editingId, properties]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const propertyData = {
      ...formData,
      price: Number(formData.price),
      bhk: Number(formData.bhk),
      lat: Number(formData.lat),
      lng: Number(formData.lng),
    };

    if (editingId) {
      onUpdate(propertyData);
    } else {
      onAdd(propertyData);
    }
    handleCancel();
  };

  const handleEdit = (id) => {
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  const handleDelete = (id) => {
    onDelete(id);
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData(emptyForm);
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Paper 
        elevation={3}
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ 
          p: 3, 
          mb: 4, 
          borderRadius: 3, 
          background: 'linear-gradient(145deg, #f9f9f9, #ffffff)' 
        }}
      >
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700, color: 'primary.main' }}>
          {editingId ? 'Edit Property Details' : 'Add New Property'}
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 2 }}>
          <TextField name="title" label="Title" value={formData.title} onChange={handleChange} required variant="outlined" />
          <TextField name="location" label="Location" value={formData.location} onChange={handleChange} required variant="outlined" />
          <TextField name="price" label="Price" type="number" value={formData.price} onChange={handleChange} required variant="outlined" />
          <TextField name="type" label="Type (e.g., Apartment)" value={formData.type} onChange={handleChange} required variant="outlined" />
          <TextField name="bhk" label="BHK" type="number" value={formData.bhk} onChange={handleChange} required variant="outlined" />
          <TextField name="image" label="Image URL" value={formData.image} onChange={handleChange} required variant="outlined" />
          <TextField name="lat" label="Latitude" type="number" value={formData.lat} onChange={handleChange} variant="outlined" />
          <TextField name="lng" label="Longitude" type="number" value={formData.lng} onChange={handleChange} variant="outlined" />
          <TextField name="datePosted" label="Date Posted" type="date" value={formData.datePosted} onChange={handleChange} InputLabelProps={{ shrink: true }} variant="outlined"/>
          <Box sx={{ gridColumn: '1 / -1', display: 'flex', gap: 2, mt: 2 }}>
            <Button 
              type="submit" 
              variant="contained" 
              size="large"
              startIcon={editingId ? <UpdateIcon /> : <AddCircleOutlineIcon />}
            >
              {editingId ? 'Update Property' : 'Add Property'}
            </Button>
            {editingId && <Button onClick={handleCancel} variant="outlined" size="large">Cancel Edit</Button>}
          </Box>
        </Box>
      </Paper>

      <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>Manage Existing Properties</Typography>
      <Paper sx={{ borderRadius: 3, overflow: 'hidden', elevation: 3 }}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Title</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Location</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Price</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold', textAlign:'center' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {properties.map(p => (
              <TableRow 
                key={p.id}
                sx={{
                  '&:nth-of-type(odd)': { backgroundColor: 'action.hover' },
                  '&:hover': { backgroundColor: 'action.selected' },
                  transition: 'background-color 0.2s'
                }}
              >
                <TableCell>{p.title}</TableCell>
                <TableCell>{p.location}</TableCell>
                <TableCell>₹{Number(p.price).toLocaleString()}</TableCell>
                <TableCell sx={{ textAlign:'center' }}>
                  <IconButton onClick={() => handleEdit(p.id)} color="primary" aria-label="edit"><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDelete(p.id)} color="error" aria-label="delete"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

