import api from './api';
import { Book } from '../types';

class BookService {
  async getAllBooks(): Promise<Book[]> {
    try {
      const response = await api.get<Book[]>('/books');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch books:', error);
      throw error;
    }
  }

  async getBookById(id: number): Promise<Book> {
    try {
      const response = await api.get<Book>(`/books/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch book with id ${id}:`, error);
      throw error;
    }
  }

  async createBook(bookData: Omit<Book, 'id'>): Promise<Book> {
    try {
      const response = await api.post<Book>('/books', bookData);
      return response.data;
    } catch (error) {
      console.error('Failed to create book:', error);
      throw error;
    }
  }

  async updateBook(id: number, bookData: Partial<Book>): Promise<Book> {
    try {
      const response = await api.put<Book>(`/books/${id}`, bookData);
      return response.data;
    } catch (error) {
      console.error(`Failed to update book with id ${id}:`, error);
      throw error;
    }
  }

  async deleteBook(id: number): Promise<void> {
    try {
      await api.delete(`/books/${id}`);
    } catch (error) {
      console.error(`Failed to delete book with id ${id}:`, error);
      throw error;
    }
  }
}

export default new BookService();
