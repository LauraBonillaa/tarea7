import Card from "../card/const.jsx"


const CardList = ({books,onSave}) => {

    return (<>

        {books.map((book) => (<Card book={book} key={book.key} onSave={onSave}/>))}

    </>)

}

export default CardList