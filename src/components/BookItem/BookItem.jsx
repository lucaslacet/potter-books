import { getPublicationYear } from '../../catalogUtils.js';
import './BookItem.css';

export default function BookItem({ book, selected, onSelect }) {
  return <button className={`book-row ${selected ? 'selected' : ''}`} onClick={onSelect} aria-pressed={selected}><span className="book-row-copy"><span className="book-title">{book.title || 'Título não informado'}</span><span className="book-year">{getPublicationYear(book.releaseDate)}</span></span></button>;
}
