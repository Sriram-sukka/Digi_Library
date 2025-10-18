import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiSearch, FiBookOpen, FiUser, FiCalendar, FiClock, FiDollarSign } from 'react-icons/fi'
import { getAllBorrowedBooks, recordBorrowedBook, returnBorrowedBook, clearMessage } from '../store/slices/borrowSlice'
import { getAllBooks } from '../store/slices/bookSlice'
import Header from '../components/layout/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import toast from 'react-hot-toast'
import { format } from 'date-fns'

const BorrowManagement = () => {
  const dispatch = useDispatch()
  const { allBorrowedBooks, loading, message } = useSelector((state) => state.borrow)
  const { books } = useSelector((state) => state.book)
  const [searchTerm, setSearchTerm] = useState('')
  const [showBorrowForm, setShowBorrowForm] = useState(false)
  const [showReturnForm, setShowReturnForm] = useState(false)
  const [borrowFormData, setBorrowFormData] = useState({
    bookId: '',
    email: '',
  })
  const [returnFormData, setReturnFormData] = useState({
    bookId: '',
    email: '',
  })

  useEffect(() => {
    dispatch(getAllBorrowedBooks())
    dispatch(getAllBooks())
  }, [dispatch])

  useEffect(() => {
    if (message) {
      toast.success(message)
      dispatch(clearMessage())
      setShowBorrowForm(false)
      setShowReturnForm(false)
      setBorrowFormData({ bookId: '', email: '' })
      setReturnFormData({ bookId: '', email: '' })
    }
  }, [message, dispatch])

  const handleBorrowChange = (e) => {
    setBorrowFormData({
      ...borrowFormData,
      [e.target.name]: e.target.value,
    })
  }

  const handleReturnChange = (e) => {
    setReturnFormData({
      ...returnFormData,
      [e.target.name]: e.target.value,
    })
  }

  const handleBorrowSubmit = (e) => {
    e.preventDefault()
    
    if (!borrowFormData.bookId || !borrowFormData.email) {
      toast.error('Please fill in all fields')
      return
    }

    dispatch(recordBorrowedBook({
      bookId: borrowFormData.bookId,
      email: borrowFormData.email,
    }))
  }

  const handleReturnSubmit = (e) => {
    e.preventDefault()
    
    if (!returnFormData.bookId || !returnFormData.email) {
      toast.error('Please fill in all fields')
      return
    }

    dispatch(returnBorrowedBook({
      bookId: returnFormData.bookId,
      email: returnFormData.email,
    }))
  }

  const getStatusColor = (borrow) => {
    if (borrow.returnDate) {
      return 'bg-gray-100 text-gray-800'
    }
    if (new Date(borrow.dueDate) < new Date()) {
      return 'bg-red-100 text-red-800'
    }
    return 'bg-green-100 text-green-800'
  }

  const getStatusText = (borrow) => {
    if (borrow.returnDate) {
      return borrow.fine > 0 ? `Returned (Fine: $${borrow.fine.toFixed(2)})` : 'Returned'
    }
    if (new Date(borrow.dueDate) < new Date()) {
      return 'Overdue'
    }
    return 'Active'
  }

  const filteredBorrows = allBorrowedBooks.filter(borrow =>
    borrow.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    borrow.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    borrow.Book?.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Borrow Management</h1>
              <p className="mt-2 text-gray-600">
                Track and manage book borrows and returns
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowBorrowForm(!showBorrowForm)}
                className="btn btn-primary"
              >
                <FiBookOpen className="h-4 w-4 mr-2" />
                Record Borrow
              </button>
              <button
                onClick={() => setShowReturnForm(!showReturnForm)}
                className="btn btn-secondary"
              >
                <FiClock className="h-4 w-4 mr-2" />
                Return Book
              </button>
            </div>
          </div>
        </div>

        {/* Record Borrow Form */}
        {showBorrowForm && (
          <div className="mb-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Record Book Borrow</h3>
            <form onSubmit={handleBorrowSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Book
                  </label>
                  <select
                    name="bookId"
                    value={borrowFormData.bookId}
                    onChange={handleBorrowChange}
                    className="input"
                    required
                  >
                    <option value="">Choose a book</option>
                    {books.filter(book => book.availability).map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.title} by {book.author} (Qty: {book.quantity})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    User Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={borrowFormData.email}
                    onChange={handleBorrowChange}
                    className="input"
                    placeholder="Enter user email"
                    required
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowBorrowForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? <LoadingSpinner size="sm" /> : 'Record Borrow'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Return Book Form */}
        {showReturnForm && (
          <div className="mb-8 bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Return Book</h3>
            <form onSubmit={handleReturnSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select Book
                  </label>
                  <select
                    name="bookId"
                    value={returnFormData.bookId}
                    onChange={handleReturnChange}
                    className="input"
                    required
                  >
                    <option value="">Choose a book</option>
                    {books.map((book) => (
                      <option key={book.id} value={book.id}>
                        {book.title} by {book.author}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    User Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={returnFormData.email}
                    onChange={handleReturnChange}
                    className="input"
                    placeholder="Enter user email"
                    required
                  />
                </div>
              </div>
              
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowReturnForm(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-secondary"
                >
                  {loading ? <LoadingSpinner size="sm" /> : 'Return Book'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search borrows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
        </div>

        {/* Borrows Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Borrow Records ({filteredBorrows.length})
            </h3>
          </div>
          
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <LoadingSpinner size="lg" />
            </div>
          ) : filteredBorrows.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Book
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Borrow Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Return Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fine
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredBorrows.map((borrow) => (
                    <tr key={borrow.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                              <FiBookOpen className="h-5 w-5 text-gray-400" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {borrow.Book?.title}
                            </div>
                            <div className="text-sm text-gray-500">
                              by {borrow.Book?.author}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                              <FiUser className="h-5 w-5 text-gray-400" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {borrow.userName}
                            </div>
                            <div className="text-sm text-gray-500">
                              {borrow.userEmail}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(new Date(borrow.borrowDate), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(new Date(borrow.dueDate), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {borrow.returnDate ? format(new Date(borrow.returnDate), 'MMM dd, yyyy') : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {borrow.fine > 0 ? (
                          <div className="flex items-center text-red-600">
                            <FiDollarSign className="h-4 w-4 mr-1" />
                            {borrow.fine.toFixed(2)}
                          </div>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(borrow)}`}>
                          {getStatusText(borrow)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No borrow records found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchTerm ? 'Try adjusting your search terms.' : 'No books have been borrowed yet.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BorrowManagement
