import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { userAPI } from '../../utils/api'

// Async thunks
export const getAllUsers = createAsyncThunk(
  'user/getAllUsers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await userAPI.getAllUsers()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch users')
    }
  }
)

export const registerNewAdmin = createAsyncThunk(
  'user/registerNewAdmin',
  async (adminData, { rejectWithValue }) => {
    try {
      const response = await userAPI.registerNewAdmin(adminData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to register admin')
    }
  }
)

const initialState = {
  users: [],
  loading: false,
  error: null,
  message: null,
}

const userSlice = createSlice({
  name: 'user',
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
      // Get All Users
      .addCase(getAllUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload.users
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      
      // Register New Admin
      .addCase(registerNewAdmin.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(registerNewAdmin.fulfilled, (state, action) => {
        state.loading = false
        state.users.push(action.payload.admin)
        state.message = action.payload.message
      })
      .addCase(registerNewAdmin.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError, clearMessage } = userSlice.actions
export default userSlice
