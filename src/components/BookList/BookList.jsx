import BookItem from '../BookItem/BookItem.jsx';
import './BookList.css';

export default function BookList({ books, selectedBook, onSelect }) {
  return <div className="book-list">{books.map((book, index) => <BookItem key={book.number ?? book.title ?? index} book={book} selected={selectedBook?.number === book.number} onSelect={() => onSelect(book)} />)}</div>;
}
