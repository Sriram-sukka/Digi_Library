import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiBookOpen, FiCalendar, FiClock, FiDollarSign } from 'react-icons/fi'
import { getMyBorrowedBooks } from '../store/slices/borrowSlice'
import Header from '../components/layout/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import { format } from 'date-fns'

const MyBorrowedBooks = () => {
  const dispatch = useDispatch()
  const { myBorrowedBooks, loading } = useSelector((state) => state.borrow)

  useEffect(() => {
    dispatch(getMyBorrowedBooks())
  }, [dispatch])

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

  const calculateDaysOverdue = (dueDate) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = today - due
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  if (loading) {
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
          <h1 className="text-3xl font-bold text-gray-900">My Borrowed Books</h1>
          <p className="mt-2 text-gray-600">
            Track your borrowed books and their due dates
          </p>
        </div>

        {/* Books List */}
        {myBorrowedBooks.length > 0 ? (
          <div className="space-y-6">
            {myBorrowedBooks.map((borrow) => (
              <div key={borrow.id} className="bg-white rounded-lg shadow-md">
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <FiBookOpen className="h-5 w-5 text-gray-400 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {borrow.Book?.title}
                        </h3>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">
                        by {borrow.Book?.author}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <FiCalendar className="h-4 w-4 mr-2" />
                          <div>
                            <p className="font-medium">Borrowed</p>
                            <p>{format(new Date(borrow.borrowDate), 'MMM dd, yyyy')}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center text-sm text-gray-600">
                          <FiClock className="h-4 w-4 mr-2" />
                          <div>
                            <p className="font-medium">Due Date</p>
                            <p>{format(new Date(borrow.dueDate), 'MMM dd, yyyy')}</p>
                          </div>
                        </div>
                        
                        {borrow.returnDate && (
                          <div className="flex items-center text-sm text-gray-600">
                            <FiCalendar className="h-4 w-4 mr-2" />
                            <div>
                              <p className="font-medium">Returned</p>
                              <p>{format(new Date(borrow.returnDate), 'MMM dd, yyyy')}</p>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {borrow.fine > 0 && (
                        <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                          <div className="flex items-center">
                            <FiDollarSign className="h-4 w-4 text-yellow-600 mr-2" />
                            <span className="text-sm font-medium text-yellow-800">
                              Fine: ${borrow.fine.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="ml-6 flex flex-col items-end">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(borrow)}`}>
                        {getStatusText(borrow)}
                      </span>
                      
                      {!borrow.returnDate && new Date(borrow.dueDate) < new Date() && (
                        <div className="mt-2 text-sm text-red-600">
                          {calculateDaysOverdue(borrow.dueDate)} days overdue
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiBookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No borrowed books</h3>
            <p className="mt-1 text-sm text-gray-500">
              You haven't borrowed any books yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyBorrowedBooks
