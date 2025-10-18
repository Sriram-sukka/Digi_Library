import axios from 'axios'
import Cookies from 'js-cookie'

// Create axios instance
const api = axios.create({
  baseURL: '/api/v1',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      Cookies.remove('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  verifyOTP: (otpData) => api.post('/auth/verify-otp', otpData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.get('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/password/forgot', { email }),
  resetPassword: (token, passwordData) => api.put(`/auth/password/reset/${token}`, passwordData),
  updatePassword: (passwordData) => api.put('/auth/password/update', passwordData),
}

// Book API
export const bookAPI = {
  getAllBooks: () => api.get('/book/all'),
  addBook: (bookData) => api.post('/book/admin/add', bookData),
  deleteBook: (bookId) => api.delete(`/book/delete/${bookId}`),
}

// Borrow API
export const borrowAPI = {
  getMyBorrowedBooks: () => api.get('/borrow/my-borrowed-books'),
  getAllBorrowedBooks: () => api.get('/borrow/borrowed-books-by-users'),
  recordBorrowedBook: (bookId, email) => api.post(`/borrow/record-borrow-book/${bookId}`, { email }),
  returnBorrowedBook: (bookId, email) => api.put(`/borrow/return-borrowed-book/${bookId}`, { email }),
}

// User API
export const userAPI = {
  getAllUsers: () => api.get('/user/all'),
  registerNewAdmin: (adminData) => {
    const formData = new FormData()
    formData.append('name', adminData.name)
    formData.append('email', adminData.email)
    formData.append('password', adminData.password)
    formData.append('avatar', adminData.avatar)
    
    return api.post('/user/add/new-admin', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default api
