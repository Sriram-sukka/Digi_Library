# DigiLibrary Frontend

A comprehensive digital library management system frontend built with React, Redux Toolkit, and Tailwind CSS.

## Features

### Authentication System
- User registration with email verification
- Login/logout functionality
- Forgot password with email reset
- Password update functionality
- Role-based access control (Admin/User)

### Book Management
- Browse book catalog
- Search and filter books
- View book details and availability
- Admin book management (add, delete books)

### Borrowing System
- Track borrowed books
- View due dates and overdue books
- Fine calculation for overdue books
- Admin borrow management (record borrows, process returns)

### User Management
- User profiles and information
- Admin user management
- Add new administrators
- User role management

### Admin Dashboard
- Comprehensive statistics overview
- Recent borrows tracking
- Overdue books monitoring
- Quick action buttons

## Technology Stack

- **React 18** - Frontend framework
- **Redux Toolkit** - State management
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **React Hot Toast** - Toast notifications
- **React Icons** - Icon library
- **Date-fns** - Date manipulation
- **Vite** - Build tool and development server

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── layout/         # Layout components (Header, etc.)
│   └── ...             # Other components
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Login.jsx       # Login page
│   ├── Register.jsx     # Registration page
│   ├── Dashboard.jsx    # User dashboard
│   ├── Books.jsx        # Book catalog
│   ├── MyBorrowedBooks.jsx # User's borrowed books
│   └── admin/          # Admin pages
├── store/              # Redux store
│   ├── slices/        # Redux slices
│   └── store.js       # Store configuration
├── utils/              # Utility functions
│   └── api.js         # API configuration
└── App.jsx            # Main app component
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on port 4000

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd DigiLibrary/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Environment Setup

The frontend is configured to proxy API requests to the backend server running on port 4000. Make sure your backend server is running before starting the frontend.

## API Integration

The frontend integrates with the following backend endpoints:

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/verify-otp` - OTP verification
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/logout` - User logout
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/password/forgot` - Forgot password
- `PUT /api/v1/auth/password/reset/:token` - Reset password
- `PUT /api/v1/auth/password/update` - Update password

### Books
- `GET /api/v1/book/all` - Get all books
- `POST /api/v1/book/admin/add` - Add new book (Admin)
- `DELETE /api/v1/book/delete/:id` - Delete book (Admin)

### Borrowing
- `GET /api/v1/borrow/my-borrowed-books` - Get user's borrowed books
- `GET /api/v1/borrow/borrowed-books-by-users` - Get all borrows (Admin)
- `POST /api/v1/borrow/record-borrow-book/:id` - Record borrow (Admin)
- `PUT /api/v1/borrow/return-borrowed-book/:bookId` - Return book (Admin)

### Users
- `GET /api/v1/user/all` - Get all users (Admin)
- `POST /api/v1/user/add/new-admin` - Add new admin (Admin)

## Features Overview

### User Features
- **Dashboard**: Overview of borrowed books and library statistics
- **Book Catalog**: Browse and search the library collection
- **My Books**: Track personal borrowed books and due dates
- **Profile Management**: Update personal information and password

### Admin Features
- **Admin Dashboard**: Comprehensive library statistics and management
- **Book Management**: Add, edit, and delete books from the collection
- **User Management**: View all users and add new administrators
- **Borrow Management**: Record borrows, process returns, and track fines

## State Management

The application uses Redux Toolkit for state management with the following slices:

- **authSlice**: Authentication state and user information
- **bookSlice**: Book catalog and management
- **borrowSlice**: Borrowing records and management
- **userSlice**: User management and administration

## Styling

The application uses Tailwind CSS for styling with a custom design system:

- **Primary Colors**: Blue color palette for main UI elements
- **Secondary Colors**: Gray color palette for text and backgrounds
- **Component Classes**: Custom utility classes for buttons, inputs, and cards
- **Responsive Design**: Mobile-first responsive design approach

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Structure

The application follows a feature-based structure with clear separation of concerns:

- **Components**: Reusable UI components
- **Pages**: Route-specific page components
- **Store**: Redux state management
- **Utils**: Utility functions and API configuration

## Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. The built files will be in the `dist` directory

3. Deploy the `dist` directory to your hosting service

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.