import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggleButton from './ThemeToggleButton';
import { motion } from 'framer-motion'; 

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const buttonHover = {
    scale: 1.05,
    transition: { duration: 0.2 }
  };

  return (
    <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Toolbar sx={{ display: 'flex', gap: 2 }}>
        <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700, flex: 1 }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            🏠 RealEstate India
          </Link>
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {}
          {!user && (
            <>
              <motion.div whileHover={buttonHover}>
                <Button component={Link} to="/login" variant="contained">Login</Button>
              </motion.div>
              <motion.div whileHover={buttonHover}>
                <Button component={Link} to="/signup" variant="text">Signup</Button>
              </motion.div>
            </>
          )}

          {user && user.role === 'customer' && (
            <>
              <motion.div whileHover={buttonHover}>
                <Button component={Link} to="/properties" variant="outlined">Explore</Button>
              </motion.div>
              <motion.div whileHover={buttonHover}>
                <Button onClick={() => { logout(); nav('/'); }} variant="contained">Logout</Button>
              </motion.div>
            </>
          )}

          {user && user.role === 'admin' && (
            <>
              <motion.div whileHover={buttonHover}>
                <Button component={Link} to="/admin" variant="outlined">Admin Dashboard</Button>
              </motion.div>
              <motion.div whileHover={buttonHover}>
                <Button onClick={() => { logout(); nav('/'); }} variant="contained">Logout</Button>
              </motion.div>
            </>
          )}
        </Box>

        <ThemeToggleButton />
      </Toolbar>
    </AppBar>
  );
}

