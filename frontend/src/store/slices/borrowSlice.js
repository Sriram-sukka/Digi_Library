import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { borrowAPI } from '../../utils/api'

// Async thunks
export const getMyBorrowedBooks = createAsyncThunk(
  'borrow/getMyBorrowedBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await borrowAPI.getMyBorrowedBooks()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch borrowed books')
    }
  }
)

export const getAllBorrowedBooks = createAsyncThunk(
  'borrow/getAllBorrowedBooks',
  async (_, { rejectWithValue }) => {
    try {
      const response = await borrowAPI.getAllBorrowedBooks()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch all borrowed books')
    }
  }
)

export const recordBorrowedBook = createAsyncThunk(
  'borrow/recordBorrowedBook',
  async ({ bookId, email }, { rejectWithValue }) => {
    try {
      const response = await borrowAPI.recordBorrowedBook(bookId, email)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to record borrowed book')
    }
  }
)

export const returnBorrowedBook = createAsyncThunk(
  'borrow/returnBorrowedBook',
  async ({ bookId, email }, { rejectWithValue }) => {
    try {
      const response = await borrowAPI.returnBorrowedBook(bookId, email)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to return book')
    }
  }
)

const initialState = {
  myBorrowedBooks: [],
  allBorrowedBooks: [],
  loading: false,
  error: null,
  message: null,
}

const borrowSlice = createSlice({
  name: 'borrow',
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
      // Get My Borrowed Books
      .addCase(getMyBorrowedBooks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getMyBorrowedBooks.fulfilled, (state, action) => {
        state.loading = false
        state.myBorrowedBooks = action.payload.borrowedBooks
      })
      .addCase(getMyBorrowedBooks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Get All Borrowed Books
      .addCase(getAllBorrowedBooks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getAllBorrowedBooks.fulfilled, (state, action) => {
        state.loading = false
        state.allBorrowedBooks = action.payload.borrowRecords
      })
      .addCase(getAllBorrowedBooks.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Record Borrowed Book
      .addCase(recordBorrowedBook.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(recordBorrowedBook.fulfilled, (state, action) => {
        state.loading = false
        state.message = action.payload.message
      })
      .addCase(recordBorrowedBook.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Return Borrowed Book
      .addCase(returnBorrowedBook.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(returnBorrowedBook.fulfilled, (state, action) => {
        state.loading = false
        state.message = action.payload.message
      })
      .addCase(returnBorrowedBook.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearMessage } = borrowSlice.actions
export default borrowSlice
