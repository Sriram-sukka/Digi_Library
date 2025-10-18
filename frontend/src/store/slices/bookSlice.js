import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { bookAPI } from '../../utils/api'

// Async thunks
export const getAllBooks = createAsyncThunk(
  'book/getAllBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await bookAPI.getAllBooks()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch books')
    }
  }
)

export const addBook = createAsyncThunk(
  'book/addBook',
  async (bookData, { rejectWithValue }) => {
    try {
      const response = await bookAPI.addBook(bookData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add book')
    }
  }
)

export const deleteBook = createAsyncThunk(
  'book/deleteBook',
  async (bookId, { rejectWithValue }) => {
    try {
      const response = await bookAPI.deleteBook(bookId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete book')
    }
  }
)

const initialState = {
  books: [],
  loading: false,
  error: null,
  message: null,
}

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
    clearMessage: (state) => {
      state.message = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Books
      .addCase(getAllBooks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getAllBooks.fulfilled, (state, action) => {
        state.loading = false
        state.books = action.payload.books
      })
      .addCase(getAllBooks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Add Book
      .addCase(addBook.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(addBook.fulfilled, (state, action) => {
        state.loading = false
        state.books.push(action.payload.book)
        state.message = action.payload.message
      })
      .addCase(addBook.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Delete Book
      .addCase(deleteBook.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.loading = false
        state.books = state.books.filter(book => book.id !== action.meta.arg)
        state.message = action.payload.message
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearMessage } = bookSlice.actions
export default bookSlice
