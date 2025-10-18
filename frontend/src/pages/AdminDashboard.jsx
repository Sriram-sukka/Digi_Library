import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiBookOpen, FiUsers, FiClock, FiTrendingUp, FiAlertTriangle } from 'react-icons/fi'
import { getAllBooks } from '../store/slices/bookSlice'
import { getAllBorrowedBooks } from '../store/slices/borrowSlice'
import { getAllUsers } from '../store/slices/userSlice'
import Header from '../components/layout/Header'
import LoadingSpinner from '../components/LoadingSpinner'

const AdminDashboard = () => {
  const dispatch = useDispatch()
  const { books, loading: booksLoading } = useSelector((state) => state.book)
  const { allBorrowedBooks, loading: borrowsLoading } = useSelector((state) => state.borrow)
  const { users, loading: usersLoading } = useSelector((state) => state.user)

  useEffect(() => {
    dispatch(getAllBooks())
    dispatch(getAllBorrowedBooks())
    dispatch(getAllUsers())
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
      name: 'Total Users',
      value: users.length,
      icon: <FiUsers className="h-8 w-8 text-green-600" />,
      color: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      name: 'Active Borrows',
      value: allBorrowedBooks.filter(borrow => !borrow.returnDate).length,
      icon: <FiClock className="h-8 w-8 text-yellow-600" />,
      color: 'bg-yellow-100',
      textColor: 'text-yellow-600',
    },
    {
      name: 'Overdue Books',
      value: allBorrowedBooks.filter(borrow => 
        new Date(borrow.dueDate) < new Date() && !borrow.returnDate
      ).length,
      icon: <FiAlertTriangle className="h-8 w-8 text-red-600" />,
      color: 'bg-red-100',
      textColor: 'text-red-600',
    },
  ]

  const recentBorrows = allBorrowedBooks.slice(0, 5)
  const overdueBooks = allBorrowedBooks.filter(borrow => 
    new Date(borrow.dueDate) < new Date() && !borrow.returnDate
  ).slice(0, 5)

  if (booksLoading || borrowsLoading || usersLoading) {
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Overview of library operations and statistics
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
                        <p className="text-sm text-gray-600">by {borrow.userName}</p>
                        <p className="text-xs text-gray-500">
                          Due: {new Date(borrow.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          new Date(borrow.dueDate) < new Date() && !borrow.returnDate
                            ? 'bg-red-100 text-red-800'
                            : borrow.returnDate
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {borrow.returnDate ? 'Returned' : 
                           new Date(borrow.dueDate) < new Date() ? 'Overdue' : 'Active'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No recent borrows</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    No books have been borrowed recently.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Overdue Books */}
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Overdue Books</h3>
            </div>
            <div className="p-6">
              {overdueBooks.length > 0 ? (
                <div className="space-y-4">
                  {overdueBooks.map((borrow) => (
                    <div key={borrow.id} className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{borrow.Book?.title}</p>
                        <p className="text-sm text-gray-600">by {borrow.userName}</p>
                        <p className="text-xs text-red-600">
                          Overdue since: {new Date(borrow.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Overdue
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiTrendingUp className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No overdue books</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    All books are returned on time!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="/admin/books"
                className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <FiBookOpen className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="font-medium text-blue-900">Manage Books</p>
                  <p className="text-sm text-blue-700">Add, edit, or delete books</p>
                </div>
              </a>
              
              <a
                href="/admin/users"
                className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <FiUsers className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="font-medium text-green-900">Manage Users</p>
                  <p className="text-sm text-green-700">View and manage users</p>
                </div>
              </a>

              <a
                href="/admin/borrows"
                className="flex items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors"
              >
                <FiClock className="h-6 w-6 text-yellow-600 mr-3" />
                <div>
                  <p className="font-medium text-yellow-900">Borrow Management</p>
                  <p className="text-sm text-yellow-700">Track and manage borrows</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
