import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useDispatch, useSelector } from 'react-redux'
import { getCurrentUser } from './store/slices/authSlice'
import { getAllBooks } from './store/slices/bookSlice'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import OTP from './pages/OTP'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import Books from './pages/Books'
import MyBorrowedBooks from './pages/MyBorrowedBooks'
import AdminDashboard from './pages/AdminDashboard'
import BookManagement from './pages/BookManagement'
import UserManagement from './pages/UserManagement'
import BorrowManagement from './pages/BorrowManagement'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated, loading, user } = useSelector((state) => state.auth)

  useEffect(() => {
    // Check if user is authenticated on app load
    // Skip API call for now since backend might not be running
    // if (!isAuthenticated && !loading) {
    //   dispatch(getCurrentUser())
    // }
  }, [dispatch, isAuthenticated, loading])

  useEffect(() => {
    // Load books when authenticated
    // Skip for now since backend might not be running
    // if (isAuthenticated) {
    //   dispatch(getAllBooks())
    // }
  }, [dispatch, isAuthenticated])

  // Skip loading check for now since we're not making API calls
  // if (loading) {
  //   return <LoadingSpinner />
  // }

  return (
    <>
      <Helmet>
        <title>DigiLibrary - Digital Library Management System</title>
        <meta name="description" content="A comprehensive digital library management system" />
      </Helmet>
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
        <Route path="/otp" element={!isAuthenticated ? <OTP /> : <Navigate to="/dashboard" />} />
        <Route path="/forgot-password" element={!isAuthenticated ? <ForgotPassword /> : <Navigate to="/dashboard" />} />
        <Route path="/password/reset/:token" element={!isAuthenticated ? <ResetPassword /> : <Navigate to="/dashboard" />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/books" element={
          <ProtectedRoute>
            <Books />
          </ProtectedRoute>
        } />
        <Route path="/my-books" element={
          <ProtectedRoute>
            <MyBorrowedBooks />
          </ProtectedRoute>
        } />
        
        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } />
        <Route path="/admin/books" element={
          <AdminRoute>
            <BookManagement />
          </AdminRoute>
        } />
        <Route path="/admin/users" element={
          <AdminRoute>
            <UserManagement />
          </AdminRoute>
        } />
        <Route path="/admin/borrows" element={
          <AdminRoute>
            <BorrowManagement />
          </AdminRoute>
        } />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App