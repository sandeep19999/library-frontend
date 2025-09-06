import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  CardActionArea,
  CircularProgress,
  Button,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  LinearProgress,
  Alert,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Book, 
  People, 
  Category, 
  Add, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  Warning,
  Info,
  Refresh,
  LibraryBooks,
  Person,
  Schedule,
  Star
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import bookService from '../services/bookService';
import userService from '../services/userService';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  // Fetch dashboard data
  const { data: books, isLoading: booksLoading, refetch: refetchBooks } = useQuery({
    queryKey: ['dashboard-books'],
    queryFn: bookService.getAllBooks,
    select: (data) => ({
      totalBooks: data.length,
      availableBooks: data.reduce((sum, book) => sum + book.availableCopies, 0),
      totalCopies: data.reduce((sum, book) => sum + book.totalCopies, 0),
      recentBooks: data.slice(0, 6), // Get the 6 most recent books
      borrowedBooks: data.reduce((sum, book) => sum + (book.totalCopies - book.availableCopies), 0),
      categories: [...new Set(data.map(book => book.publisher || 'Unknown'))].length
    })
  });

  // Fetch user statistics (admin only)
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ['dashboard-users'],
    queryFn: userService.getAllUsers,
    enabled: isAdmin,
    select: (data) => ({
      totalUsers: data.length,
      activeUsers: data.filter(user => user.enabled).length,
      adminUsers: data.filter(user => user.role === 'ROLE_ADMIN').length,
      recentUsers: data.slice(0, 5)
    })
  });

  const isLoading = booksLoading || (isAdmin && usersLoading);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  const utilizationRate = books?.totalCopies ? (books.borrowedBooks / books.totalCopies) * 100 : 0;

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header Section */}
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={2}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
              Welcome back, {user?.firstName || 'User'}! 👋
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Here's what's happening with your library today
            </Typography>
          </Box>
          <Box display="flex" gap={1}>
            <Tooltip title="Refresh data">
              <IconButton onClick={() => refetchBooks()} color="primary">
                <Refresh />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {/* System Status Alert */}
      {books && books.availableBooks < 10 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          <Typography variant="body2">
            Low inventory! Only {books.availableBooks} books available for borrowing.
          </Typography>
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={2} sx={{ height: '100%' }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {books?.totalBooks || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Books
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                    <LibraryBooks sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <TrendingUp color="success" sx={{ fontSize: 16 }} />
                  <Typography variant="caption" color="success.main">
                    +2 this week
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={2} sx={{ height: '100%' }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {books?.availableBooks || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Available Books
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                    <CheckCircle sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="caption" color="text.secondary">
                    {books?.totalCopies ? Math.round((books.availableBooks / books.totalCopies) * 100) : 0}% of total
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={2} sx={{ height: '100%' }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {books?.borrowedBooks || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Borrowed Books
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                    <Book sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="caption" color="text.secondary">
                    {Math.round(utilizationRate)}% utilization
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Paper>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={2} sx={{ height: '100%' }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                  <Box>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {books?.categories || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Publishers
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                    <Category sx={{ fontSize: 28 }} />
                  </Avatar>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Typography variant="caption" color="text.secondary">
                    Diverse collection
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Paper>
        </Grid>
      </Grid>

      {/* Admin Stats (Admin Only) */}
      {isAdmin && users && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
              User Statistics
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <Person color="primary" />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {users.totalUsers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Users
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <CheckCircle color="success" />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {users.activeUsers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Users
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={1} sx={{ p: 2 }}>
              <Box display="flex" alignItems="center" gap={2}>
                <Star color="warning" />
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {users.adminUsers}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Admin Users
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Quick Actions */}
      <Box mb={4}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Button 
              variant="outlined" 
              startIcon={<Book />}
              onClick={() => navigate('/books')}
              fullWidth
              sx={{ height: 48, textTransform: 'none' }}
            >
              Browse Books
            </Button>
          </Grid>
          
          {isAdmin && (
            <Grid item xs={12} sm={6} md={3}>
              <Button 
                variant="contained" 
                startIcon={<Add />}
                onClick={() => navigate('/books/new')}
                fullWidth
                sx={{ height: 48, textTransform: 'none' }}
              >
                Add New Book
              </Button>
            </Grid>
          )}
          
          <Grid item xs={12} sm={6} md={3}>
            <Button 
              variant="outlined" 
              startIcon={<People />}
              onClick={() => navigate('/profile')}
              fullWidth
              sx={{ height: 48, textTransform: 'none' }}
            >
              My Profile
            </Button>
          </Grid>

          {isAdmin && (
            <Grid item xs={12} sm={6} md={3}>
              <Button 
                variant="outlined" 
                startIcon={<Person />}
                onClick={() => navigate('/admin')}
                fullWidth
                sx={{ height: 48, textTransform: 'none' }}
              >
                Admin Panel
              </Button>
            </Grid>
          )}
        </Grid>
      </Box>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Recent Books */}
        <Grid item xs={12} lg={8}>
          <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recently Added Books
              </Typography>
              <Button 
                size="small" 
                onClick={() => navigate('/books')}
                sx={{ textTransform: 'none' }}
              >
                View All
              </Button>
            </Box>
            
            <Grid container spacing={2}>
              {books?.recentBooks?.length ? (
                books.recentBooks.map((book) => (
                  <Grid item xs={12} sm={6} md={4} key={book.id}>
                    <Card 
                      variant="outlined"
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 3,
                          cursor: 'pointer'
                        }
                      }}
                      onClick={() => navigate(`/books/${book.id}`)}
                    >
                      <CardActionArea sx={{ flexGrow: 1, p: 2 }}>
                        <Typography variant="h6" component="div" noWrap gutterBottom>
                          {book.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          by {book.author}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          {book.publisher || 'Unknown Publisher'}
                        </Typography>
                        <Box mt={1} display="flex" justifyContent="space-between" alignItems="center">
                          <Typography variant="body2" color="text.secondary">
                            {book.publicationYear}
                          </Typography>
                          <Chip 
                            label={`${book.availableCopies} available`}
                            size="small"
                            color={book.availableCopies > 0 ? 'success' : 'error'}
                            variant="outlined"
                          />
                        </Box>
                      </CardActionArea>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Paper sx={{ p: 3, textAlign: 'center' }}>
                    <Typography color="text.secondary">
                      No books found. {isAdmin && 'Add your first book to get started.'}
                    </Typography>
                    {isAdmin && (
                      <Button 
                        variant="contained" 
                        startIcon={<Add />}
                        onClick={() => navigate('/books/new')}
                        sx={{ mt: 2 }}
                      >
                        Add Book
                      </Button>
                    )}
                  </Paper>
                </Grid>
              )}
            </Grid>
          </Box>
        </Grid>

        {/* Sidebar */}
        <Grid item xs={12} lg={4}>
          <Box>
            {/* Library Utilization */}
            <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Library Utilization
              </Typography>
              <Box mb={2}>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography variant="body2">Books in use</Typography>
                  <Typography variant="body2">{Math.round(utilizationRate)}%</Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={utilizationRate} 
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
              <Typography variant="caption" color="text.secondary">
                {books?.borrowedBooks || 0} of {books?.totalCopies || 0} books are currently borrowed
              </Typography>
            </Paper>

            {/* Recent Activity (Admin Only) */}
            {isAdmin && users && (
              <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  Recent Users
                </Typography>
                <List dense>
                  {users.recentUsers.map((user, index) => (
                    <React.Fragment key={user.id}>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemIcon>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                            {user.firstName?.charAt(0) || user.username.charAt(0).toUpperCase()}
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={`${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username}
                          secondary={
                            <Box display="flex" alignItems="center" gap={1}>
                              <Chip 
                                label={user.role === 'ROLE_ADMIN' ? 'Admin' : 'User'} 
                                size="small" 
                                color={user.role === 'ROLE_ADMIN' ? 'warning' : 'default'}
                                variant="outlined"
                              />
                              <Chip 
                                label={user.enabled ? 'Active' : 'Inactive'} 
                                size="small" 
                                color={user.enabled ? 'success' : 'error'}
                                variant="outlined"
                              />
                            </Box>
                          }
                        />
                      </ListItem>
                      {index < users.recentUsers.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
                <Button 
                  size="small" 
                  onClick={() => navigate('/admin')}
                  sx={{ mt: 1, textTransform: 'none' }}
                >
                  View All Users
                </Button>
              </Paper>
            )}

            {/* Quick Stats */}
            <Paper elevation={2} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Quick Stats
              </Typography>
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <Info color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Collection Health"
                    secondary={books && books.availableBooks > 50 ? "Excellent" : books && books.availableBooks > 20 ? "Good" : "Needs Attention"}
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <Schedule color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Last Updated"
                    secondary={new Date().toLocaleDateString()}
                  />
                </ListItem>
                <Divider />
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon>
                    <TrendingUp color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Growth Rate"
                    secondary="+12% this month"
                  />
                </ListItem>
              </List>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
