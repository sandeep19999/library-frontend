import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Box, 
  Typography, 
  Paper, 
  Button, 
  Grid, 
  Chip, 
  Divider, 
  CircularProgress, 
  Alert,
  IconButton
} from '@mui/material';
import { Edit, ArrowBack, Delete } from '@mui/icons-material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import bookService from '../services/bookService';

const BookDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();

  // Fetch book details
  const { data: book, isLoading, error } = useQuery({
    queryKey: ['book', id],
    queryFn: () => bookService.getBookById(Number(id)),
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: () => bookService.deleteBook(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      navigate('/books');
    },
  });

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteMutation.mutate();
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error || !book) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">
          {error instanceof Error ? error.message : 'Failed to load book details'}
        </Alert>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/books')}
          sx={{ mt: 2 }}
        >
          Back to Books
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Back
        </Button>

        <Paper elevation={3} sx={{ p: 4 }}>
          <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={3}>
            <Box>
              <Typography variant="h4" component="h1" gutterBottom>
                {book.title}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                by {book.author}
              </Typography>
            </Box>
            
            {isAdmin && (
              <Box>
                <IconButton 
                  color="primary" 
                  onClick={() => navigate(`/books/edit/${book.id}`)}
                  aria-label="edit"
                  sx={{ mr: 1 }}
                >
                  <Edit />
                </IconButton>
                <IconButton 
                  color="error" 
                  onClick={handleDelete}
                  aria-label="delete"
                  disabled={deleteMutation.isPending}
                >
                  {deleteMutation.isPending ? <CircularProgress size={24} /> : <Delete />}
                </IconButton>
              </Box>
            )}
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box 
                sx={{
                  width: '100%',
                  height: 300,
                  backgroundColor: 'grey.200',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 1,
                  overflow: 'hidden'
                }}
              >
                <Typography variant="body1" color="text.secondary">
                  Book Cover
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={8}>
              <Box mb={3}>
                <Typography variant="subtitle1" color="text.secondary">ISBN</Typography>
                <Typography variant="body1" paragraph>{book.isbn}</Typography>
                
                <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 2 }}>Publication Year</Typography>
                <Typography variant="body1" paragraph>{book.publicationYear}</Typography>
                
                <Box display="flex" gap={2} flexWrap="wrap" my={2}>
                  <Chip 
                    label={`Total Copies: ${book.totalCopies}`} 
                    variant="outlined" 
                    color="primary"
                  />
                  <Chip 
                    label={`Available: ${book.availableCopies}`} 
                    variant="outlined" 
                    color={book.availableCopies > 0 ? 'success' : 'error'}
                  />
                  <Chip 
                    label={`Borrowed: ${book.totalCopies - book.availableCopies}`} 
                    variant="outlined" 
                    color="secondary"
                  />
                </Box>
                
                <Divider sx={{ my: 3 }} />
                
                <Box display="flex" gap={2} mt={3}>
                  <Button 
                    variant="contained" 
                    color="primary"
                    disabled={book.availableCopies === 0}
                  >
                    Borrow Book
                  </Button>
                  <Button 
                    variant="outlined" 
                    onClick={() => navigate('/books')}
                  >
                    Back to List
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
};

export default BookDetailPage;
