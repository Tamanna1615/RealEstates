import React from 'react';
import { 
  Box, Paper, TextField, Typography, Slider, FormControl, FormLabel, 
  FormGroup, FormControlLabel, Checkbox, RadioGroup, Radio, Button,
  Grid, InputLabel, Select, MenuItem
} from '@mui/material';

const propertyTypes = ['Apartment', 'Flat', 'Villa', 'Studio', 'PG', 'House', 'Commercial', 'Plot'];
const bhkOptions = ['0', '1', '2', '3', '4+']; 
const amenitiesOptions = ['Swimming Pool', 'Gym', 'Parking', 'Garden', '24/7 Security'];
const furnishedOptions = ['Furnished', 'Semi-Furnished', 'Unfurnished'];

export default function FilterBar({ filters, setFilters, onClear }) {

  const handleCheckboxChange = (field, value) => {
    const currentValues = filters[field];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(item => item !== value)
      : [...currentValues, value];
    setFilters(prev => ({ ...prev, page: 1, [field]: newValues }));
  };

  const handleBhkChange = (value) => {
    const currentValues = filters.bhk;
    const newValues = currentValues.includes(value)
      ? currentValues.filter(item => item !== value)
      : [...currentValues, value];
    setFilters(prev => ({ ...prev, page: 1, bhk: newValues }));
  };

  return (
    <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
      <Grid container spacing={2} alignItems="center">
        {}
        <Grid item xs={12} md={5}>
          <TextField
            label="Search by Location or Title"
            variant="outlined"
            size="small"
            fullWidth
            value={filters.q}
            onChange={(e) => setFilters(prev => ({ ...prev, page: 1, q: e.target.value }))}
          />
        </Grid>
        
        {}
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel>Sort By</InputLabel>
            <Select
              value={filters.sort}
              label="Sort By"
              onChange={(e) => setFilters(prev => ({ ...prev, page: 1, sort: e.target.value }))}
            >
              <MenuItem value=""><em>Default</em></MenuItem>
              <MenuItem value="price_asc">Price: Low to High</MenuItem>
              <MenuItem value="price_desc">Price: High to Low</MenuItem>
              <MenuItem value="date_desc">Newest Listings</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
            <Button onClick={onClear} variant="outlined" fullWidth>Clear All</Button>
        </Grid>
      </Grid>

      {}
      <Box sx={{ my: 2, px: 1 }}>
        <Typography gutterBottom id="price-range-slider">Price Range (₹)</Typography>
        <Slider
          value={filters.priceRange}
          onChange={(e, newValue) => setFilters(prev => ({...prev, priceRange: newValue}))}
          valueLabelDisplay="auto"
          min={0}
          max={250000}
          step={5000}
          aria-labelledby="price-range-slider"
          valueLabelFormat={(value) => `₹${(value / 1000)}k`}
        />
      </Box>

      <Grid container spacing={2}>
        {}
        <Grid item xs={12} md={6}>
            <FormControl component="fieldset">
            <FormLabel component="legend">Property Type</FormLabel>
            <FormGroup row>
                {propertyTypes.map(type => (
                <FormControlLabel
                    key={type}
                    control={<Checkbox checked={filters.type.includes(type)} onChange={() => handleCheckboxChange('type', type)} />}
                    label={type}
                />
                ))}
            </FormGroup>
            </FormControl>
        </Grid>

        {}
        <Grid item xs={12} md={6}>
            <FormControl component="fieldset">
            <FormLabel component="legend">Bedrooms (BHK)</FormLabel>
            <FormGroup row>
                {bhkOptions.map(bhk => (
                <Button 
                    key={bhk}
                    variant={filters.bhk.includes(bhk) ? 'contained' : 'outlined'}
                    onClick={() => handleBhkChange(bhk)}
                    sx={{ mr: 1, mb: 1, textTransform: 'none' }}
                >
                    {bhk}
                </Button>
                ))}
            </FormGroup>
            </FormControl>
        </Grid>

        {}
        <Grid item xs={12}>
            <FormControl component="fieldset">
            <FormLabel component="legend">Amenities</FormLabel>
            <FormGroup row>
                {amenitiesOptions.map(amenity => (
                <FormControlLabel
                    key={amenity}
                    control={<Checkbox checked={filters.amenities.includes(amenity)} onChange={() => handleCheckboxChange('amenities', amenity)} />}
                    label={amenity}
                />
                ))}
            </FormGroup>
            </FormControl>
        </Grid>
        
        {}
        <Grid item xs={12}>
            <FormControl component="fieldset">
            <FormLabel component="legend">Furnishing</FormLabel>
            <RadioGroup
                row
                value={filters.furnished}
                onChange={(e) => setFilters(prev => ({ ...prev, page: 1, furnished: e.target.value }))}
            >
                {furnishedOptions.map(status => (
                <FormControlLabel key={status} value={status} control={<Radio />} label={status} />
                ))}
            </RadioGroup>
            </FormControl>
        </Grid>
      </Grid>
    </Paper>
  );
}

