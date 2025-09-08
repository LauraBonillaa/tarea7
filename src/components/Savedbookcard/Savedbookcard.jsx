import { useState } from "react";

const readingOptions = ["Por leer", "Leyendo", "Leído"];

const SavedBookCard = ({ book, onDelete, onEdit, onStatusChange, onNotesChange }) => {
  const [editTitle, setEditTitle] = useState(book.title);

  return (
    <div>
      {book.isEditing ? (<><input value={editTitle} onChange={e => setEditTitle(e.target.value)}/>
          <button onClick={() => onEdit(book.key, editTitle)}>Guardar</button></>) : (<h2>{book.title}</h2>)}
      <p>{book.author_name}</p>
      <p>{book.first_publish_year}</p>
      <select value={book.readingStatus} onChange={e => onStatusChange(book.key, e.target.value)}>
        {readingOptions.map(opt => (<option key={opt} value={opt}>{opt}</option>))}</select>

      <textarea
        placeholder="Notas..."
        value={book.notes}
        onChange={e => onNotesChange(book.key, e.target.value)}
    
      />
      
      <button onClick={() => onDelete(book.key)}>Eliminar</button>
      <button onClick={() => onEdit(book.key, null, true)}>Editar título</button>
    </div>
  );
};

export default SavedBookCard;