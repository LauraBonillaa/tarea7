import { useState } from 'react'
import './App.css'
import CardList from './components/cardlist/cardlist.jsx'
import SavedBookCard from './components/Savedbookcard/Savedbookcard.jsx'

function App() {

  const [search, setSearch] = useState("")
  const [books, setBooks] = useState([])
  const [savedbooks, setSavedbooks] = useState([])
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);


  const searchButton = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`);
      if (!res.ok) throw new Error("Error en la búsqueda");
      const datos = await res.json();
      setBooks(datos.docs);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = key => {
    setSavedbooks(prev => prev.filter(book => book.key !== key));
  };

  const handleEdit = (key, newTitle, toggleEdit = false) => {
    setSavedbooks(prev =>
      prev.map(book =>
        book.key === key
          ? {
            ...book,
            title: newTitle !== null ? newTitle : book.title,
            isEditing: toggleEdit ? !book.isEditing : false,
          }
          : book
      )
    );
  };

  const handleStatusChange = (key, status) => {
    setSavedbooks(prev =>
      prev.map(book =>
        book.key === key ? { ...book, readingStatus: status } : book
      )
    );
  };

  const handleNotesChange = (key, notes) => {
    setSavedbooks(prev =>
      prev.map(book =>
        book.key === key ? { ...book, notes } : book
      )
    );
  };



  console.log(savedbooks)

  if(error) return <p>Hay un error: {error}</p>
  if(loading) return <p>Cargando.....</p>

  return (
    <>

      <input type='text' placeholder='Busca un libro' value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={searchButton}>Buscar</button>

      <CardList
        books={books}
        onSave={book =>
          setSavedbooks(prev => [
            ...prev,
            {
              ...book,
              readingStatus: "Por leer",
              notes: "",
              isEditing: false,
            },
          ])
        }
      />

      <h1>Libros guardados:</h1>
      <div>
        {savedbooks.map(book => (
          <SavedBookCard
            key={book.key}
            book={book}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onStatusChange={handleStatusChange}
            onNotesChange={handleNotesChange}
          />
        ))}
      </div>

    </>
  )
}

export default App
