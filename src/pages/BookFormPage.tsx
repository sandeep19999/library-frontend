import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Save, ArrowBack } from '@mui/icons-material';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import bookService from '../services/bookService';

type BookFormData = {
  title: string;
  author: string;
  isbn: string;
  publicationYear: number | '';
  totalCopies: number | '';
};

const BookFormPage: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState<BookFormData>({
    title: '',
    author: '',
    isbn: '',
    publicationYear: '',
    totalCopies: 1,
  });
  
  const [error, setError] = useState('');

  // Fetch book data if in edit mode
  const { isLoading: isLoadingBook } = useQuery({
    queryKey: ['book', id],
    queryFn: () => bookService.getBookById(Number(id)),
    enabled: isEditMode,
    onSuccess: (data) => {
      setFormData({
        title: data.title,
        author: data.author,
        isbn: data.isbn,
        publicationYear: data.publicationYear,
        totalCopies: data.totalCopies,
      });
    },
    onError: () => {
      setError('Failed to load book data');
    },
  });

  // Create or update book mutation
  const mutation = useMutation({
    mutationFn: (data: Omit<BookFormData, 'id'>) => 
      isEditMode 
        ? bookService.updateBook(Number(id), data)
        : bookService.createBook(data as any),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      navigate('/books');
    },
    onError: (error: any) => {
      setError(error.response?.data?.message || 'An error occurred');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'publicationYear' || name === 'totalCopies' 
        ? value === '' ? '' : Number(value)
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Basic validation
    if (!formData.title || !formData.author || !formData.isbn) {
      setError('Please fill in all required fields');
      return;
    }
    
    if (formData.publicationYear === '' || formData.totalCopies === '') {
      setError('Please fill in all required fields');
      return;
    }
    
    // Submit the form
    mutation.mutate(formData);
  };

  if (isLoadingBook) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Box display="flex" alignItems="center" mb={3}>
          <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" component="h1">
            {isEditMode ? 'Edit Book' : 'Add New Book'}
          </Typography>
        </Box>

        <Paper sx={{ p: 3 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <TextField
              margin="normal"
              required
              fullWidth
              id="title"
              label="Title"
              name="title"
              autoComplete="off"
              value={formData.title}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            
            <TextField
              margin="normal"
              required
              fullWidth
              id="author"
              label="Author"
              name="author"
              autoComplete="off"
              value={formData.author}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            
            <TextField
              margin="normal"
              required
              fullWidth
              id="isbn"
              label="ISBN"
              name="isbn"
              autoComplete="off"
              value={formData.isbn}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
            
            <Box display="flex" gap={2} sx={{ mb: 2 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="publicationYear"
                label="Publication Year"
                name="publicationYear"
                type="number"
                inputProps={{ min: 1000, max: new Date().getFullYear() }}
                value={formData.publicationYear}
                onChange={handleChange}
              />
              
              <TextField
                margin="normal"
                required
                fullWidth
                id="totalCopies"
                label="Total Copies"
                name="totalCopies"
                type="number"
                inputProps={{ min: 1 }}
                value={formData.totalCopies}
                onChange={handleChange}
              />
            </Box>
            
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                variant="outlined"
                onClick={() => navigate('/books')}
                disabled={mutation.isPending}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={mutation.isPending ? <CircularProgress size={20} /> : <Save />}
                disabled={mutation.isPending}
              >
                {mutation.isPending ? 'Saving...' : 'Save Book'}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default BookFormPage;
