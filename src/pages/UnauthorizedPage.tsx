import React from 'react';
import { Button, Container, Box, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import NotInterestedIcon from '@mui/icons-material/NotInterested';

const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '70vh',
          textAlign: 'center',
          py: 4,
        }}
      >
        <Paper elevation={3} sx={{ p: 6, maxWidth: 600, width: '100%' }}>
          <NotInterestedIcon 
            sx={{ 
              fontSize: 80, 
              color: 'warning.main',
              mb: 2 
            }} 
          />
          <Typography variant="h3" component="h1" gutterBottom>
            403 - Access Denied
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            You don't have permission to access this page.
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            The page you are trying to access requires administrator privileges or a different user role.
            Please contact your system administrator if you believe this is a mistake.
          </Typography>
          <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button 
              variant="contained" 
              color="primary" 
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
            <Button 
              variant="outlined" 
              color="primary" 
              onClick={() => navigate('/')}
            >
              Go to Home
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default UnauthorizedPage;
