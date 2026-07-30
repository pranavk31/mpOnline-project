import { createContext, useContext, useMemo, useState } from 'react'

const AdminContext = createContext(null)

const initialStudents = [
  {
    fullName: 'Tanay',
    studentId: 'STU-1001',
    email: 'ava.johnson@library.edu',
    department: 'Computer Science',
  },
]

const initialLibrarians = [
  {
    fullName: 'Maya Patel',
    employeeId: 'LIB-2001',
    email: 'maya.patel@library.edu',
    branch: 'Main Campus',
  },
]

export function AdminProvider({ children }) {
  const [students, setStudents] = useState(initialStudents)
  const [librarians, setLibrarians] = useState(initialLibrarians)

  const addStudent = (student) => {
    setStudents((currentStudents) => [student, ...currentStudents])
  }

  const addLibrarian = (librarian) => {
    setLibrarians((currentLibrarians) => [librarian, ...currentLibrarians])
  }

  const value = useMemo(
    () => ({
      students,
      librarians,
      addStudent,
      addLibrarian,
    }),
    [students, librarians],
  )

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)

  if (!context) {
    throw new Error('useAdmin must be used inside AdminProvider')
  }

  return context
}