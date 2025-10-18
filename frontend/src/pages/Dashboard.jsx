import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiBookOpen, FiUsers, FiClock, FiTrendingUp } from 'react-icons/fi'
import { getAllBooks } from '../store/slices/bookSlice'
import { getMyBorrowedBooks } from '../store/slices/borrowSlice'
import Header from '../components/layout/Header'
import LoadingSpinner from '../components/LoadingSpinner'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { books, loading: booksLoading } = useSelector((state) => state.book)
  const { myBorrowedBooks, loading: borrowsLoading } = useSelector((state) => state.borrow)

  useEffect(() => {
    dispatch(getAllBooks())
    dispatch(getMyBorrowedBooks())
  }, [dispatch])

  const stats = [
    {
      name: 'Total Books',
      value: books.length,
      icon: <FiBookOpen className="h-8 w-8 text-blue-600" />,
      color: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      name: 'Available Books',
      value: books.filter(book => book.availability).length,
      icon: <FiTrendingUp className="h-8 w-8 text-green-600" />,
      color: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      name: 'My Borrowed Books',
      value: myBorrowedBooks.length,
      icon: <FiClock className="h-8 w-8 text-yellow-600" />,
      color: 'bg-yellow-100',
      textColor: 'text-yellow-600',
    },
    {
      name: 'Overdue Books',
      value: myBorrowedBooks.filter(book => 
        new Date(book.dueDate) < new Date() && !book.returnDate
      ).length,
      icon: <FiUsers className="h-8 w-8 text-red-600" />,
      color: 'bg-red-100',
      textColor: 'text-red-600',
    },
  ]

  const recentBorrows = myBorrowedBooks.slice(0, 5)

  if (booksLoading || borrowsLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's what's happening with your library today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Borrows */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Recent Borrows</h3>
            </div>
            <div className="p-6">
              {recentBorrows.length > 0 ? (
                <div className="space-y-4">
                  {recentBorrows.map((borrow) => (
                    <div key={borrow.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{borrow.Book?.title}</p>
                        <p className="text-sm text-gray-600">by {borrow.Book?.author}</p>
                        <p className="text-xs text-gray-500">
                          Due: {new Date(borrow.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          borrow.returnDate 
                            ? 'bg-gray-100 text-gray-800'
                            : new Date(borrow.dueDate) < new Date()
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {borrow.returnDate 
                            ? (borrow.fine > 0 ? `Returned (Fine: $${borrow.fine.toFixed(2)})` : 'Returned')
                            : new Date(borrow.dueDate) < new Date() 
                            ? 'Overdue' 
                            : 'Active'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No borrowed books</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    You haven't borrowed any books yet.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <a
                  href="/books"
                  className="flex items-center p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                >
                  <FiBookOpen className="h-6 w-6 text-primary-600 mr-3" />
                  <div>
                    <p className="font-medium text-primary-900">Browse Books</p>
                    <p className="text-sm text-primary-700">Explore our book collection</p>
                  </div>
                </a>
                
                <a
                  href="/my-books"
                  className="flex items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
                >
                  <FiClock className="h-6 w-6 text-yellow-600 mr-3" />
                  <div>
                    <p className="font-medium text-yellow-900">My Borrowed Books</p>
                    <p className="text-sm text-yellow-700">View your borrowed books</p>
                  </div>
                </a>

                {user?.role === 'Admin' && (
                  <a
                    href="/admin"
                    className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <FiUsers className="h-6 w-6 text-green-600 mr-3" />
                    <div>
                      <p className="font-medium text-green-900">Admin Dashboard</p>
                      <p className="text-sm text-green-700">Manage library operations</p>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
