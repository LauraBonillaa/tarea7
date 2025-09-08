const Card = ({book, onSave}) =>{

return(<>

<h1>{book.title}</h1>
<p>{book.author_name}</p>
<p>{book.first_publish_year}</p>
<button onClick={() =>onSave(book)}>Agregar a Lista</button>

</>)

}

export default Card