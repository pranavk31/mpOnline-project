import { createContext, useContext, useMemo, useState } from 'react'
import { initialBooks } from '../data/initialBooks'

const BooksContext = createContext(null)

export function BooksProvider({ children }) {
  const [books, setBooks] = useState(initialBooks)

  const addBook = (newBook) => {
    setBooks((currentBooks) => [newBook, ...currentBooks])
  }

  const value = useMemo(
    () => ({
      books,
      addBook,
    }),
    [books],
  )

  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>
}

export function useBooks() {
  const context = useContext(BooksContext)
  if (!context) {
    throw new Error('useBooks must be used inside BooksProvider')
  }

  return context
}
