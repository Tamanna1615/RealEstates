import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import propertyData from '../data/propertyData';
import heroImage from '../images (3).jpeg';
import Footer from '../components/Footer'; 

export default function Home() {
  const featured = propertyData.slice(0, 4);

  return (
    <div>
      {}
      <div className="app-hero" style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 40 }}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 800 }}>
            Find your home across India
          </Typography>
          <Typography sx={{ color: 'var(--muted)', mt: 1 }}>
            Search properties, filter, compare, and negotiate directly with sellers.
          </Typography>
          <Button component={Link} to="/properties" variant="contained" sx={{ mt: 3 }}>
            Explore Properties
          </Button>
        </Box>
        <img src={heroImage} alt="home" style={{ width: 380, borderRadius: 12 }} />
      </div>

      {}
      <section style={{ marginTop: 24 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Featured Listings</Typography>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
          }}
        >
          {featured.map(p => (
            <div key={p.id} style={{ background: '#fff', padding: 12, borderRadius: 8 }}>
              <img
                src={p.image}
                alt={p.title}
                style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 8 }}
              />
              <div style={{ marginTop: 8 }}>
                <b>{p.title}</b>
                <div style={{ color: '#6b7280' }}>{p.location}</div>
                <div style={{ color: '#0ea5a4', fontWeight: 700 }}>
                  ₹{Number(p.price).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {}
      <Footer />
    </div>
  );
}
