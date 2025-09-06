import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Avatar,
  Divider,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton
} from '@mui/material';
import { 
  Person as PersonIcon, 
  Email as EmailIcon, 
  CalendarToday as CalendarIcon, 
  Edit as EditIcon,
  Save as SaveIcon,
  Lock as LockIcon,
  Book as BookIcon,
  History as HistoryIcon
} from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import userService from '../services/userService';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `profile-tab-${index}`,
    'aria-controls': `profile-tabpanel-${index}`,
  };
}

const UserProfilePage: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
  });
  const [error, setError] = useState('');
  
  const { user: currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Fetch user data
  const { data: user, isLoading } = useQuery({
    queryKey: ['user', currentUser?.id],
    queryFn: () => userService.getUserById(currentUser?.id || 0),
    enabled: !!currentUser?.id,
    onSuccess: (data) => {
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        username: data.username || '',
      });
    },
  });

  // Update profile mutation
  const updateMutation = useMutation({
    mutationFn: (data: any) => userService.updateUser(currentUser?.id || 0, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', currentUser?.id] });
      setEditMode(false);
    },
    onError: (error: any) => {
      setError(error.response?.data?.message || 'Failed to update profile');
    },
  });

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    updateMutation.mutate(formData);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Paper elevation={3}>
          {/* Profile Header */}
          <Box 
            sx={{ 
              p: 4, 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: 'center',
              gap: 3,
              borderBottom: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Avatar 
              sx={{ 
                width: 120, 
                height: 120, 
                fontSize: '3rem',
                bgcolor: 'primary.main'
              }}
            >
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            
            <Box sx={{ flexGrow: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Typography variant="h4" component="h1">
                {user?.firstName} {user?.lastName}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                @{user?.username}
              </Typography>
              <Typography variant="body1">
                {user?.email}
              </Typography>
              <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Button 
                  variant="outlined" 
                  startIcon={<LockIcon />}
                  onClick={() => setTabValue(2)}
                >
                  Change Password
                </Button>
                <Button 
                  variant="outlined" 
                  color="error"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange} 
              aria-label="profile tabs"
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab label="Profile" {...a11yProps(0)} />
              <Tab label="Borrowed Books" {...a11yProps(1)} />
              <Tab label="Account Settings" {...a11yProps(2)} />
            </Tabs>
          </Box>

          {/* Profile Tab */}
          <TabPanel value={tabValue} index={0}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h5">Personal Information</Typography>
              {!editMode ? (
                <Button 
                  startIcon={<EditIcon />} 
                  onClick={() => setEditMode(true)}
                >
                  Edit Profile
                </Button>
              ) : (
                <Box display="flex" gap={1}>
                  <Button 
                    variant="outlined" 
                    onClick={() => {
                      setEditMode(false);
                      // Reset form
                      if (user) {
                        setFormData({
                          firstName: user.firstName || '',
                          lastName: user.lastName || '',
                          email: user.email || '',
                          username: user.username || '',
                        });
                      }
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="contained" 
                    startIcon={<SaveIcon />}
                    onClick={handleSubmit}
                    disabled={updateMutation.isPending}
                  >
                    {updateMutation.isPending ? <CircularProgress size={24} /> : 'Save Changes'}
                  </Button>
                </Box>
              )}
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={!editMode}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={!editMode}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!editMode}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={!editMode}
                  margin="normal"
                />
              </Grid>
              <Grid item xs={12}>
                <Box mt={2}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Member since {new Date(user?.createdAt || '').toLocaleDateString()}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </TabPanel>

          {/* Borrowed Books Tab */}
          <TabPanel value={tabValue} index={1}>
            <Typography variant="h5" gutterBottom>
              My Borrowed Books
            </Typography>
            
            <Paper variant="outlined" sx={{ p: 2, mt: 2 }}>
              <List>
                {[].length > 0 ? (
                  // Map through borrowed books when implemented
                  <></>
                ) : (
                  <Box textAlign="center" py={4}>
                    <BookIcon color="action" sx={{ fontSize: 60, opacity: 0.5, mb: 2 }} />
                    <Typography variant="subtitle1" color="text.secondary">
                      You haven't borrowed any books yet.
                    </Typography>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      sx={{ mt: 2 }}
                      onClick={() => navigate('/books')}
                    >
                      Browse Books
                    </Button>
                  </Box>
                )}
              </List>
            </Paper>
          </TabPanel>

          {/* Account Settings Tab */}
          <TabPanel value={tabValue} index={2}>
            <Typography variant="h5" gutterBottom>
              Change Password
            </Typography>
            
            <Paper variant="outlined" sx={{ p: 3, maxWidth: 600 }}>
              <form>
                <TextField
                  fullWidth
                  margin="normal"
                  label="Current Password"
                  type="password"
                  required
                />
                <TextField
                  fullWidth
                  margin="normal"
                  label="New Password"
                  type="password"
                  required
                />
                <TextField
                  fullWidth
                  margin="normal"
                  label="Confirm New Password"
                  type="password"
                  required
                />
                <Box mt={3}>
                  <Button 
                    variant="contained" 
                    color="primary"
                    type="submit"
                  >
                    Update Password
                  </Button>
                </Box>
              </form>
            </Paper>

            <Box mt={4}>
              <Typography variant="h6" gutterBottom color="error">
                Danger Zone
              </Typography>
              <Paper variant="outlined" sx={{ p: 2, borderColor: 'error.main' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography fontWeight="bold">Delete Account</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Permanently delete your account and all associated data.
                    </Typography>
                  </Box>
                  <Button 
                    variant="outlined" 
                    color="error"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                        // Handle account deletion
                      }
                    }}
                  >
                    Delete Account
                  </Button>
                </Box>
              </Paper>
            </Box>
          </TabPanel>
        </Paper>
      </Box>
    </Container>
  );
};

export default UserProfilePage;
