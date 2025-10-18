import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { FiMail, FiArrowLeft } from 'react-icons/fi'
import { verifyOTP, clearError, clearMessage } from '../store/slices/authSlice'
import toast from 'react-hot-toast'
import LoadingSpinner from '../components/LoadingSpinner'

const OTP = () => {
  const [otp, setOtp] = useState('')
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes in seconds

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, message, isAuthenticated } = useSelector((state) => state.auth)

  const email = location.state?.email

  useEffect(() => {
    if (!email) {
      navigate('/register')
      return
    }
  }, [email, navigate])

  useEffect(() => {
    if (error) {
      toast.error(error)
      dispatch(clearError())
    }
    if (message) {
      toast.success(message)
      dispatch(clearMessage())
    }
  }, [error, message, dispatch])

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleChange = (e) => {
    const value = e.target.value.replace(/\D/g, '') // Only allow digits
    if (value.length <= 6) {
      setOtp(value)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!otp) {
      toast.error('Please enter the verification code')
      return
    }

    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit code')
      return
    }

    dispatch(verifyOTP({
      email,
      otp,
    }))
  }

  const handleResend = () => {
    // This would typically trigger a resend OTP API call
    toast.success('Verification code sent to your email')
    setTimeLeft(600)
  }

  if (!email) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Verify your email</h2>
          <p className="mt-2 text-sm text-gray-600">
            We've sent a verification code to
          </p>
          <p className="text-sm font-medium text-primary-600">{email}</p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                Verification Code
              </label>
              <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiMail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  required
                  value={otp}
                  onChange={handleChange}
                  className="input pl-10 text-center text-2xl tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Enter the 6-digit code sent to your email
              </p>
            </div>

            {timeLeft > 0 && (
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Code expires in <span className="font-medium text-red-600">{formatTime(timeLeft)}</span>
                </p>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading || timeLeft === 0}
                className="btn btn-primary btn-lg w-full"
              >
                {loading ? <LoadingSpinner size="sm" /> : 'Verify Email'}
              </button>
            </div>

            {timeLeft === 0 && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-sm font-medium text-primary-600 hover:text-primary-500"
                >
                  Resend verification code
                </button>
              </div>
            )}
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Need help?</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                onClick={() => navigate('/register')}
                className="w-full flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
              >
                <FiArrowLeft className="h-4 w-4 mr-2" />
                Back to registration
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OTP
