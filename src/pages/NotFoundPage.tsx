import React from 'react';
import { Button, Container, Box, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const NotFoundPage: React.FC = () => {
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
          <ErrorOutlineIcon 
            sx={{ 
              fontSize: 80, 
              color: 'error.main',
              mb: 2 
            }} 
          />
          <Typography variant="h3" component="h1" gutterBottom>
            404 - Page Not Found
          </Typography>
          <Typography variant="h6" color="text.secondary" paragraph>
            Oops! The page you're looking for doesn't exist or has been moved.
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            The requested URL was not found on this server. You may have mistyped the address or the page may have been moved.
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

export default NotFoundPage;
