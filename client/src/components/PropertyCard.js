import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActions, Button, Chip, IconButton, Box } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import SquareFootIcon from '@mui/icons-material/SquareFoot'; 
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

export default function PropertyCard({ property, onToggleFav, isFav, onToggleCompare, isComparing }) {
  if (!property) return null;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
      layout
      style={{ height: '100%' }}
    >
      <Card sx={{ borderRadius: 2, boxShadow:'0 6px 18px rgba(2,6,23,0.06)', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {property.image && <CardMedia component="img" height="180" image={property.image} alt={property.title} />}
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6">{property.title}</Typography>
          <Typography variant="body2" color="text.secondary">{property.location}</Typography>
          <Typography variant="subtitle1" sx={{ mt:1, fontWeight:700 }}>₹ {Number(property.price).toLocaleString('en-IN')}</Typography>
          
          {}
          <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {property.type && <Chip label={property.type} size="small" />}
            {property.bhk > 0 && <Chip label={`${property.bhk} BHK`} size="small" />}
            {}
            {property.size && <Chip icon={<SquareFootIcon />} label={`${property.size} sqft`} size="small" variant="outlined" />}
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: 'space-between' }}>
          <div>
            <Button size="small" component={Link} to={`/property/${property.id}`}>View</Button>
            <Button size="small" onClick={()=>{ window.dispatchEvent(new CustomEvent('openChat', { detail: property })); }}>Negotiate</Button>
          </div>
          <div>
            <Button 
              size="small" 
              variant={isComparing ? "contained" : "outlined"}
              onClick={() => onToggleCompare(property.id)}
              startIcon={<CompareArrowsIcon />}
              sx={{ mr: 1 }}
            >
              {isComparing ? 'Remove' : 'Compare'}
            </Button>
            <IconButton onClick={() => onToggleFav(property.id)} color={isFav ? 'error' : 'default'}><FavoriteIcon /></IconButton>
          </div>
        </CardActions>
      </Card>
    </motion.div>
  );
}

