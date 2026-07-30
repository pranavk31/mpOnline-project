import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BooksPage from './pages/BooksPage'
import AddBookPage from './pages/AddBookPage'
import EditBookPage from './pages/EditBookPage'
import { BooksProvider } from './context/BooksContext'
import { AdminProvider } from './context/AdminContext'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AddStudentPage from './pages/AddStudentPage'
import AddLibrarianPage from './pages/AddLibrarianPage'
import AboutUsPage from './pages/AboutUsPage'
import ContactUsPage from './pages/ContactUsPage'
import './App.css'

function App() {
  return (
    <AdminProvider>
      <BooksProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/students/create" element={<AddStudentPage />} />
          <Route path="/admin/librarians/create" element={<AddLibrarianPage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/create" element={<AddBookPage />} />
          <Route path="/books/edit/:isbn" element={<EditBookPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BooksProvider>
    </AdminProvider>
  )
}

export default App
