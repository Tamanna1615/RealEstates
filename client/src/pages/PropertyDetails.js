import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Box, Grid, Typography, Paper, Chip, Button, 
  CardMedia, IconButton 
} from '@mui/material';
import propertyData from '../data/propertyData';
import PropertyCard from '../components/PropertyCard';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem('favs') || '[]'));
  const [compareList, setCompareList] = useState(() => JSON.parse(localStorage.getItem('compareList') || '[]'));

  useEffect(() => {
    localStorage.setItem('favs', JSON.stringify(favs));
  }, [favs]);

  useEffect(() => {
    localStorage.setItem('compareList', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    const foundProperty = propertyData.find(p => p.id == id);
    setProperty(foundProperty);
    setMainImageIndex(0);
    window.scrollTo(0, 0);
  }, [id]);

  const onToggleFav = (propertyId) => {
    setFavs(prev => prev.includes(propertyId) ? prev.filter(pId => pId !== propertyId) : [...prev, propertyId]);
  };

  const onToggleCompare = (propertyId) => {
    setCompareList(prev => {
      if (prev.includes(propertyId)) {
        return prev.filter(pId => pId !== propertyId);
      }
      if (prev.length < 3) {
        return [...prev, propertyId];
      }
      alert("You can only compare up to 3 properties.");
      return prev;
    });
  };

  const similarProperties = useMemo(() => {
    if (!property) return [];
    return propertyData
      .filter(p => p.type === property.type && p.id != id)
      .slice(0, 2);
  }, [property, id]);

  if (!property) {
    return <Typography variant="h5" align="center" sx={{ mt: 5 }}>Property not found.</Typography>;
  }

  const gallery = property.gallery || [property.image];

  const handleNextImage = () => {
    setMainImageIndex((prevIndex) => (prevIndex + 1) % gallery.length);
  };

  const handlePrevImage = () => {
    setMainImageIndex((prevIndex) => (prevIndex - 1 + gallery.length) % gallery.length);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1200, mx: 'auto' }}>
      <Grid container spacing={4}>
        {}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}>
            <Box sx={{ mb: 3, position: 'relative' }}>
              <CardMedia
                component="img"
                image={gallery[mainImageIndex]}
                alt={`View ${mainImageIndex + 1} of ${property.title}`}
                sx={{ height: { xs: 280, md: 450 }, borderRadius: 2, objectFit: 'cover' }}
              />
              {gallery.length > 1 && (
                <>
                  <IconButton onClick={handlePrevImage} sx={{ position: 'absolute', top: '50%', left: 8, transform: 'translateY(-50%)', backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
                    <ArrowBackIosNewIcon />
                  </IconButton>
                  <IconButton onClick={handleNextImage} sx={{ position: 'absolute', top: '50%', right: 8, transform: 'translateY(-50%)', backgroundColor: 'rgba(255, 255, 255, 0.8)' }}>
                    <ArrowForwardIosIcon />
                  </IconButton>
                </>
              )}
            </Box>
            
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>{property.title}</Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>{property.location}</Typography>
            <Typography variant="h5" color="primary.main" sx={{ fontWeight: 'bold', my: 2 }}>
              ₹ {Number(property.price).toLocaleString('en-IN')}/month
            </Typography>
            
            <Box sx={{ my: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Chip label={property.type} color="primary" variant="outlined" />
              <Chip label={`${property.bhk} BHK`} />
              <Chip label={property.furnished} />
              <Chip label={`${property.size} sqft`} />
            </Box>

            <Typography variant="h6" sx={{ mt: 3, fontWeight: 700 }}>Description</Typography>
            <Typography sx={{ mt: 1 }}>{property.description}</Typography>

            <Typography variant="h6" sx={{ mt: 3, fontWeight: 700 }}>Amenities</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
              {property.amenities.map(amenity => (
                <Chip key={amenity} label={amenity} variant="outlined" />
              ))}
            </Box>
          </Paper>
        </Grid>

        {}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 2, borderRadius: 2, mb: 3, position: 'sticky', top: 20 }}>
            <Typography variant="h6" gutterBottom>Location on Map</Typography>
            <Box sx={{ height: 300, borderRadius: 2, overflow: 'hidden' }}>
              <iframe
                title="Property Location"
                src={`https://maps.google.com/maps?q=${property.lat},${property.lng}&hl=en&z=15&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Box>
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={() => { window.dispatchEvent(new CustomEvent('openChat', { detail: property })); }}>
              Contact Agent & Negotiate
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {}
      {similarProperties.length > 0 && (
        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>Similar Properties</Typography>
          <Grid container spacing={3}>
            {similarProperties.map(p => (
              <Grid item xs={12} md={6} key={p.id}>
                 <Link to={`/property/${p.id}`} style={{ textDecoration: 'none', height: '100%', display: 'block' }}>
                    {}
                    <PropertyCard 
                      property={p}
                      isFav={favs.includes(p.id)}
                      onToggleFav={onToggleFav}
                      isComparing={compareList.includes(p.id)}
                      onToggleCompare={onToggleCompare}
                    />
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Box>
  );
}

