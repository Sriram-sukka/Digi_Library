import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiBookOpen, FiUsers, FiClock, FiShield } from 'react-icons/fi'
import Header from '../components/layout/Header'

const Home = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  const features = [
    {
      icon: <FiBookOpen className="h-8 w-8 text-primary-600" />,
      title: 'Digital Book Management',
      description: 'Efficiently manage your digital library with our comprehensive book management system.'
    },
    {
      icon: <FiUsers className="h-8 w-8 text-primary-600" />,
      title: 'User Management',
      description: 'Admin tools for managing users, roles, and permissions with ease.'
    },
    {
      icon: <FiClock className="h-8 w-8 text-primary-600" />,
      title: 'Borrowing System',
      description: 'Track book borrows, returns, and fines with our automated system.'
    },
    {
      icon: <FiShield className="h-8 w-8 text-primary-600" />,
      title: 'Secure & Reliable',
      description: 'Built with security in mind, ensuring your data is always protected.'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to <span className="text-yellow-300">DigiLibrary</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Your comprehensive digital library management system
            </p>
            {isAuthenticated ? (
              <div className="space-y-4">
                <p className="text-lg text-primary-200">
                  Welcome back, {user?.name}!
                </p>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
                >
                  Go to Dashboard
                </Link>
              </div>
            ) : (
              <div className="space-x-4">
                <Link
                  to="/register"
                  className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose DigiLibrary?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of library management with our feature-rich platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              Trusted by Libraries Worldwide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">1000+</div>
                <div className="text-primary-200">Books Managed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">500+</div>
                <div className="text-primary-200">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-300 mb-2">99.9%</div>
                <div className="text-primary-200">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of users who trust DigiLibrary for their library management needs
            </p>
            <div className="space-x-4">
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
              >
                Create Account
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center px-8 py-3 border-2 border-primary-600 text-base font-medium rounded-md text-primary-600 hover:bg-primary-600 hover:text-white transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <FiBookOpen className="h-8 w-8 text-primary-400" />
              <span className="text-2xl font-bold">DigiLibrary</span>
            </div>
            <p className="text-gray-400 mb-4">
              Digital Library Management System
            </p>
            <p className="text-sm text-gray-500">
              © 2024 DigiLibrary. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
